import ffmpeg from "fluent-ffmpeg";
import path from "path";
import fs from "fs/promises";
import crypto from "crypto";

// Uploaded media lives here; server/index.ts serves it at /uploads.
export const UPLOAD_DIR = path.join(process.cwd(), "client", "public", "uploads");
const COMPRESSED_DIR = path.join(UPLOAD_DIR, "compressed");
const THUMBNAILS_DIR = path.join(UPLOAD_DIR, "thumbnails");

// Create directories if they don't exist
async function ensureDirectories() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.mkdir(COMPRESSED_DIR, { recursive: true });
  await fs.mkdir(THUMBNAILS_DIR, { recursive: true });
}

interface ProcessedMedia {
  compressedPath: string;
  thumbnailPath?: string;
  duration?: string;
  fileSize: string;
  metadata?: {
    width?: number;
    height?: number;
    codec?: string;
    bitrate?: string;
  };
}

export class MediaProcessor {
  constructor() {
    ensureDirectories();
  }

  // Generate unique filename
  private generateFilename(originalName: string): string {
    const timestamp = Date.now();
    const hash = crypto.randomBytes(4).toString("hex");
    const ext = path.extname(originalName);
    const name = path.basename(originalName, ext);
    return `${name}-${timestamp}-${hash}${ext}`;
  }

  // Process video file
  async processVideo(inputPath: string, originalName: string): Promise<ProcessedMedia> {
    const outputFilename = this.generateFilename(originalName).replace(/\.[^.]+$/, ".mp4");
    const outputPath = path.join(COMPRESSED_DIR, outputFilename);
    const thumbnailFilename = outputFilename.replace(".mp4", ".jpg");
    const thumbnailPath = path.join(THUMBNAILS_DIR, thumbnailFilename);

    return new Promise((resolve, reject) => {
      // Get video metadata first
      ffmpeg.ffprobe(inputPath, (err, metadata) => {
        if (err) {
          console.error("Error getting video metadata:", err);
        }

        const videoStream = metadata?.streams?.find(s => s.codec_type === "video");
        const duration = metadata?.format?.duration;

        // Compress video
        ffmpeg(inputPath)
          .outputOptions([
            "-c:v libx264",        // H.264 codec
            "-preset medium",       // Compression preset
            "-crf 28",             // Quality (lower = better, 23 is default)
            "-c:a aac",            // AAC audio codec
            "-b:a 128k",           // Audio bitrate
            "-movflags +faststart", // Web optimization
            "-vf scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease" // Max 720p
          ])
          .on("end", async () => {
            console.log("Video compression completed");
            
            // Generate thumbnail
            ffmpeg(outputPath)
              .screenshots({
                timestamps: ["10%"],
                filename: thumbnailFilename,
                folder: THUMBNAILS_DIR,
                size: "320x240"
              })
              .on("end", async () => {
                const stats = await fs.stat(outputPath);
                
                resolve({
                  compressedPath: `/uploads/compressed/${outputFilename}`,
                  thumbnailPath: `/uploads/thumbnails/${thumbnailFilename}`,
                  duration: duration ? Math.round(duration).toString() : undefined,
                  fileSize: stats.size.toString(),
                  metadata: {
                    width: videoStream?.width,
                    height: videoStream?.height,
                    codec: videoStream?.codec_name,
                    bitrate: metadata?.format?.bit_rate?.toString()
                  }
                });
              })
              .on("error", (err) => {
                console.error("Error generating thumbnail:", err);
                // Continue without thumbnail
                fs.stat(outputPath).then(stats => {
                  resolve({
                    compressedPath: `/uploads/compressed/${outputFilename}`,
                    duration: duration ? Math.round(duration).toString() : undefined,
                    fileSize: stats.size.toString(),
                    metadata: {
                      width: videoStream?.width,
                      height: videoStream?.height,
                      codec: videoStream?.codec_name,
                      bitrate: metadata?.format?.bit_rate?.toString()
                    }
                  });
                }).catch((statErr) => {
                  // If we can't even stat the compressed output, fail the
                  // promise instead of leaving it unsettled (which would hang
                  // the upload request indefinitely).
                  console.error("Error reading compressed video after thumbnail failure:", statErr);
                  reject(statErr);
                });
              });
          })
          .on("error", (err) => {
            console.error("Error compressing video:", err);
            reject(err);
          })
          .save(outputPath);
      });
    });
  }

  // Process audio file
  async processAudio(inputPath: string, originalName: string): Promise<ProcessedMedia> {
    const outputFilename = this.generateFilename(originalName).replace(/\.[^.]+$/, ".mp3");
    const outputPath = path.join(COMPRESSED_DIR, outputFilename);

    return new Promise((resolve, reject) => {
      // Get audio metadata first
      ffmpeg.ffprobe(inputPath, (err, metadata) => {
        if (err) {
          console.error("Error getting audio metadata:", err);
        }

        const duration = metadata?.format?.duration;

        // Compress audio
        ffmpeg(inputPath)
          .outputOptions([
            "-c:a libmp3lame",     // MP3 codec
            "-b:a 128k",           // Bitrate 128kbps
            "-ar 44100"            // Sample rate
          ])
          .on("end", async () => {
            console.log("Audio compression completed");
            const stats = await fs.stat(outputPath);
            
            resolve({
              compressedPath: `/uploads/compressed/${outputFilename}`,
              duration: duration ? Math.round(duration).toString() : undefined,
              fileSize: stats.size.toString(),
              metadata: {
                codec: "mp3",
                bitrate: "128k"
              }
            });
          })
          .on("error", (err) => {
            console.error("Error compressing audio:", err);
            reject(err);
          })
          .save(outputPath);
      });
    });
  }

  // Main processing method
  async processMedia(
    inputPath: string, 
    originalName: string, 
    fileType: "video" | "audio"
  ): Promise<ProcessedMedia> {
    if (fileType === "video") {
      return this.processVideo(inputPath, originalName);
    } else {
      return this.processAudio(inputPath, originalName);
    }
  }

  // Delete media files
  async deleteMediaFiles(compressedPath: string, thumbnailPath?: string): Promise<void> {
    try {
      // Skip deletion for external links or static assets (not in /uploads/)
      if (!compressedPath.startsWith("/uploads/")) {
        console.log("Skipping file deletion for external/static asset:", compressedPath);
        return;
      }

      // Resolve inside UPLOAD_DIR only, so a crafted path can't escape it
      const resolveUpload = (p: string) => {
        const full = path.resolve(UPLOAD_DIR, "." + p.replace(/^\/uploads/, ""));
        return full.startsWith(UPLOAD_DIR + path.sep) ? full : null;
      };

      const compressedFullPath = resolveUpload(compressedPath);
      if (!compressedFullPath) {
        console.warn("Refusing to delete file outside uploads directory:", compressedPath);
        return;
      }
      await fs.unlink(compressedFullPath).catch((err) => {
        console.error("Error deleting compressed file:", err);
        // Don't throw - allow deletion to continue even if file doesn't exist
      });
      
      const thumbnailFullPath = thumbnailPath?.startsWith("/uploads/") ? resolveUpload(thumbnailPath) : null;
      if (thumbnailFullPath) {
        await fs.unlink(thumbnailFullPath).catch(() => {
          // Ignore error if thumbnail doesn't exist
        });
      }
    } catch (error) {
      console.error("Error deleting media files:", error);
      // Don't throw - allow database deletion to proceed
    }
  }
}

export const mediaProcessor = new MediaProcessor();