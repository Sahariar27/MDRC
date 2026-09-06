import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from './firebase';

/**
 * Uploads a file (or base64 / blob) to Firebase Storage and returns its download URL.
 * Falls back gracefully to base64 data URL if storage upload is temporarily unavailable.
 */
export async function uploadFileToStorage(
  fileOrBlob: File | Blob,
  folder: string = 'uploads',
  customFileName?: string
): Promise<{ url: string; fileName: string; fileSize: string }> {
  const fileName = customFileName || (fileOrBlob instanceof File ? fileOrBlob.name : `file_${Date.now()}`);
  const sanitizedName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${folder}/${Date.now()}_${sanitizedName}`;
  const storageRef = ref(storage, path);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const fileSize = formatFileSize(fileOrBlob.size);

  try {
    const snapshot = await uploadBytes(storageRef, fileOrBlob);
    const url = await getDownloadURL(snapshot.ref);
    return { url, fileName, fileSize };
  } catch (error) {
    console.warn('Firebase Storage upload failed, converting to local data URI fallback:', error);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve({
            url: reader.result,
            fileName,
            fileSize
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
