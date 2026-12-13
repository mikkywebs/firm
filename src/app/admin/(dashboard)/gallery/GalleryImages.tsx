"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import type { SupabaseClient } from "@supabase/supabase-js";

type GalleryImage = {
  id: string;
  url: string;
  caption: string | null;
  sort_order: number;
};

// Kept outside the component so the per-file upload work (which needs a
// fresh Date.now()-based path for each file) isn't analyzed as part of a
// render/component scope.
async function uploadOneImage(
  supabase: SupabaseClient,
  albumId: string,
  file: File,
  sortOrder: number,
): Promise<string | null> {
  const path = `${albumId}/${Date.now()}-${file.name}`;
  const { error: uploadError } = await supabase.storage.from("gallery-photos").upload(path, file);
  if (uploadError) return uploadError.message;

  const { data } = supabase.storage.from("gallery-photos").getPublicUrl(path);
  await supabase
    .from("gallery_images")
    .insert({ album_id: albumId, url: data.publicUrl, sort_order: sortOrder });
  return null;
}

export default function GalleryImages({
  albumId,
  images,
}: {
  albumId: string;
  images: GalleryImage[];
}) {
  const router = useRouter();
  const supabase = createClient();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    let nextOrder = images.length;
    const failures: string[] = [];
    for (const file of Array.from(files)) {
      const failure = await uploadOneImage(supabase, albumId, file, nextOrder++);
      if (failure) failures.push(`${file.name}: ${failure}`);
    }
    if (failures.length > 0) setError(`Some uploads failed — ${failures.join("; ")}`);

    setUploading(false);
    e.target.value = "";
    router.refresh();
  }

  async function handleCaptionBlur(imageId: string, caption: string) {
    await supabase.from("gallery_images").update({ caption: caption || null }).eq("id", imageId);
  }

  async function handleDelete(imageId: string) {
    if (!confirm("Remove this photo?")) return;
    await supabase.from("gallery_images").delete().eq("id", imageId);
    router.refresh();
  }

  return (
    <div className="mt-10 max-w-2xl">
      <h2 className="font-display text-lg text-ink">Photos</h2>
      <div className="mt-3">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          disabled={uploading}
          className="text-sm"
        />
        {uploading && <p className="mt-1 text-xs text-ink/50">Uploading…</p>}
        {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
      </div>

      {images.length === 0 ? (
        <p className="mt-4 text-sm text-ink/60">No photos in this album yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((img) => (
            <div key={img.id} className="space-y-2">
              <div className="aspect-square overflow-hidden rounded-sm border border-gold/30 bg-ivory-deep">
                <Image
                  src={img.url}
                  alt=""
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                />
              </div>
              <input
                type="text"
                placeholder="Caption (optional)"
                defaultValue={img.caption ?? ""}
                onBlur={(e) => handleCaptionBlur(img.id, e.target.value)}
                className="w-full rounded-sm border border-gold/40 px-2 py-1 text-xs focus:border-burgundy focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleDelete(img.id)}
                className="text-xs text-red-700 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
