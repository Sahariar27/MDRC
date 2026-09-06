import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';

/**
 * Compresses an image file in the browser using an HTML5 Canvas.
 * Keeps aspect ratio, caps dimensions at max 1280px, and outputs an optimized JPEG.
 * Reduces 5MB-10MB photos down to ~60KB - 150KB for ultra-fast storage and Firestore compatibility.
 */
export async function compressImage(file: File, maxWidth = 1280, maxHeight = 1280, quality = 0.8): Promise<{ dataUrl: string; blob: Blob; sizeString: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Failed to load image for compression.'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context unavailable.'));
          return;
        }

        // Draw image on canvas
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to dataUrl (JPEG)
        const dataUrl = canvas.toDataURL('image/jpeg', quality);

        // Convert to blob
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Canvas to Blob failed.'));
            return;
          }
          const k = 1024;
          const bytes = blob.size;
          const sizeString = bytes < k ? `${bytes} B` : bytes < k * k ? `${(bytes / k).toFixed(1)} KB` : `${(bytes / (k * k)).toFixed(1)} MB`;

          resolve({ dataUrl, blob, sizeString });
        }, 'image/jpeg', quality);
      };

      if (typeof reader.result === 'string') {
        img.src = reader.result;
      } else {
        reject(new Error('FileReader did not return a string result.'));
      }
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads a file to Firebase Storage with an automatic 3.5s timeout.
 * Automatically compresses images first.
 * If Firebase Storage is available, returns the storage public URL.
 * If Firebase Storage is unreachable or times out, immediately falls back to the compressed data URL.
 */
export async function uploadFileToStorage(
  fileOrBlob: File | Blob,
  folder: string = 'uploads',
  customFileName?: string
): Promise<{ url: string; fileName: string; fileSize: string }> {
  const isImage = fileOrBlob.type.startsWith('image/');
  const rawFileName = customFileName || (fileOrBlob instanceof File ? fileOrBlob.name : `file_${Date.now()}`);
  const sanitizedName = rawFileName.replace(/[^a-zA-Z0-9._-]/g, '_');

  let uploadPayload: Blob = fileOrBlob;
  let fallbackDataUrl = '';
  let calculatedSize = '100 KB';

  // 1. If it's an image, optimize and compress it first
  if (isImage && fileOrBlob instanceof File) {
    try {
      const compressed = await compressImage(fileOrBlob);
      uploadPayload = compressed.blob;
      fallbackDataUrl = compressed.dataUrl;
      calculatedSize = compressed.sizeString;
    } catch (err) {
      console.warn('Image compression fallback:', err);
    }
  }

  // Helper to format file size if not computed
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  if (!calculatedSize && fileOrBlob.size) {
    calculatedSize = formatFileSize(fileOrBlob.size);
  }

  // 2. Attempt Firebase Storage upload with a strict 3.5-second timeout
  const path = `${folder}/${Date.now()}_${sanitizedName}`;
  const storageRef = ref(storage, path);

  const storageUploadPromise = (async () => {
    const snapshot = await uploadBytes(storageRef, uploadPayload);
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return {
      url: downloadUrl,
      fileName: rawFileName,
      fileSize: calculatedSize
    };
  })();

  const timeoutPromise = new Promise<{ url: string; fileName: string; fileSize: string }>((_, reject) => {
    setTimeout(() => reject(new Error('Firebase Storage upload timed out (3.5s limit). Using optimized local data URI.')), 3500);
  });

  try {
    // Race between actual upload and timeout
    const result = await Promise.race([storageUploadPromise, timeoutPromise]);
    return result;
  } catch (error) {
    console.warn('Firebase Storage direct upload skipped/timed out, using optimized fallback URI:', error);

    if (fallbackDataUrl) {
      return {
        url: fallbackDataUrl,
        fileName: rawFileName,
        fileSize: calculatedSize
      };
    }

    // For non-images or if fallbackDataUrl wasn't generated yet:
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve({
            url: reader.result,
            fileName: rawFileName,
            fileSize: calculatedSize
          });
        } else {
          reject(new Error('Failed to read file as data URL.'));
        }
      };
      reader.onerror = () => reject(new Error('FileReader error during file conversion.'));
      reader.readAsDataURL(fileOrBlob);
    });
  }
}
