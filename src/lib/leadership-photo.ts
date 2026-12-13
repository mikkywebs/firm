/**
 * Every leadership photo is stored at the same pixel size, so admins
 * never have to pre-crop or resize anything themselves — any photo
 * they upload is automatically centre-cropped to a square and scaled
 * to this size before it reaches Supabase Storage.
 */
export const LEADERSHIP_PHOTO_SIZE = 640;

export type PreparedPhoto = {
  blob: Blob;
  /** True if the source photo was smaller than LEADERSHIP_PHOTO_SIZE and had to be enlarged. */
  upscaled: boolean;
};

/**
 * Centre-crops `file` to a square and resizes it to
 * LEADERSHIP_PHOTO_SIZE x LEADERSHIP_PHOTO_SIZE, returned as a JPEG
 * blob ready to upload.
 */
export async function prepareLeadershipPhoto(file: File): Promise<PreparedPhoto> {
  const img = await loadImage(file);
  const sourceSide = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - sourceSide) / 2;
  const sy = (img.naturalHeight - sourceSide) / 2;

  const canvas = document.createElement("canvas");
  canvas.width = LEADERSHIP_PHOTO_SIZE;
  canvas.height = LEADERSHIP_PHOTO_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser couldn't prepare that image. Try a different photo.");

  ctx.drawImage(
    img,
    sx,
    sy,
    sourceSide,
    sourceSide,
    0,
    0,
    LEADERSHIP_PHOTO_SIZE,
    LEADERSHIP_PHOTO_SIZE,
  );

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Couldn't process that image. Try a JPG or PNG."))),
      "image/jpeg",
      0.9,
    );
  });

  return { blob, upscaled: sourceSide < LEADERSHIP_PHOTO_SIZE };
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file couldn't be read as an image. Try a JPG or PNG (not HEIC)."));
    };
    img.src = url;
  });
}
