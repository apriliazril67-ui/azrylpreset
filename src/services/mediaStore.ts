/**
 * Media Store & Video Processing Service for Alight Motion Presets
 * Handles video file reading, frame capturing, thumbnail extraction, and validation.
 */

export interface VideoUploadResult {
  dataUrl: string;
  fileName: string;
  fileSizeFormatted: string;
  duration?: number;
  extractedThumbnail?: string;
}

/**
 * Reads a video File object from user device and converts to Data URL
 * with automatic frame extraction for cover thumbnail.
 */
export async function processUploadedVideo(file: File): Promise<VideoUploadResult> {
  const bytes = file.size;
  const fileSizeFormatted = bytes < 1024 * 1024 
    ? `${(bytes / 1024).toFixed(1)} KB` 
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  // Read data URL
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Gagal membaca file video'));
    reader.readAsDataURL(file);
  });

  // Try extracting thumbnail frame
  let extractedThumbnail: string | undefined = undefined;
  try {
    extractedThumbnail = await extractVideoFrame(dataUrl);
  } catch (err) {
    console.warn('Could not extract frame automatically:', err);
  }

  return {
    dataUrl,
    fileName: file.name,
    fileSizeFormatted,
    extractedThumbnail
  };
}

/**
 * Extract snapshot frame at 1s or midpoint from video Data URL or Blob
 */
export function extractVideoFrame(videoSrc: string): Promise<string> {
  return new Promise((resolve) => {
    try {
      const video = document.createElement('video');
      video.crossOrigin = 'anonymous';
      video.muted = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = videoSrc;

      const timeout = setTimeout(() => {
        resolve('');
      }, 5000);

      video.onloadeddata = () => {
        video.currentTime = Math.min(1.0, (video.duration || 2) / 2);
      };

      video.onseeked = () => {
        clearTimeout(timeout);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth || 640;
          canvas.height = video.videoHeight || 360;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const thumbUrl = canvas.toDataURL('image/jpeg', 0.82);
            resolve(thumbUrl);
          } else {
            resolve('');
          }
        } catch {
          resolve('');
        }
      };

      video.onerror = () => {
        clearTimeout(timeout);
        resolve('');
      };
    } catch {
      resolve('');
    }
  });
}
