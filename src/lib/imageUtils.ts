/**
 * Resize and compress an uploaded image file client-side via <canvas>
 * to a lightweight WebP (or JPEG fallback) data URL so it stores cleanly in Turso.
 */
export async function compressImageFile(
  file: File,
  maxWidth = 900,
  quality = 0.8
): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file.");
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not load selected image."));
      el.src = objectUrl;
    });

    let { width, height } = img;
    if (width > maxWidth || height > maxWidth) {
      if (width >= height) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      } else {
        width = Math.round((width * maxWidth) / height);
        height = maxWidth;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Canvas 2D context is unavailable.");
    }

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const webpUrl = canvas.toDataURL("image/webp", quality);
    if (webpUrl.startsWith("data:image/webp")) {
      return webpUrl;
    }

    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Read an audio file as a data URL with a size limit so it remains safe for DB storage.
 */
export async function readAudioFileAsDataUrl(
  file: File,
  maxSizeMb = 3
): Promise<string> {
  if (!file.type.startsWith("audio/")) {
    throw new Error("Please select a valid audio file (MP3, M4A, WAV, OGG).");
  }

  const maxBytes = maxSizeMb * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(
      `Audio file is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Max ${maxSizeMb} MB for direct upload, or paste an external MP3 URL instead.`
    );
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read audio file."));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read audio file."));
    reader.readAsDataURL(file);
  });
}
