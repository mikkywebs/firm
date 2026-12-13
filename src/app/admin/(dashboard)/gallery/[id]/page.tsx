import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AlbumForm from "../AlbumForm";
import GalleryImages from "../GalleryImages";

export default async function EditAlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: album } = await supabase
    .from("gallery_albums")
    .select("id, title, published")
    .eq("id", id)
    .single();

  if (!album) notFound();

  const { data: images } = await supabase
    .from("gallery_images")
    .select("id, url, caption, sort_order")
    .eq("album_id", id)
    .order("sort_order", { ascending: true });

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit Album</h1>
      <div className="mt-6">
        <AlbumForm album={album} />
      </div>
      <GalleryImages albumId={id} images={images ?? []} />
    </div>
  );
}
