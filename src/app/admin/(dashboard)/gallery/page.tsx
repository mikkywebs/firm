import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/describe-error";

type Album = {
  id: string;
  title: string;
  published: boolean;
  imageCount: number;
};

async function getAlbums(): Promise<{
  items: Album[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_albums")
      .select("id, title, published, gallery_images(count)")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const items = (data ?? []).map((a) => ({
      id: a.id as string,
      title: a.title as string,
      published: a.published as boolean,
      imageCount:
        (a.gallery_images as { count: number }[] | null)?.[0]?.count ?? 0,
    }));
    return { items, configured: true };
  } catch (err) {
    return { items: [], configured: false, errorMessage: describeError(err) };
  }
}

export default async function AdminGalleryPage() {
  const { items, configured, errorMessage } = await getAlbums();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">Gallery</h1>
        <Link
          href="/admin/gallery/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Album
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>Couldn&rsquo;t load the gallery from Supabase.</p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">Details: {errorMessage}</p>
          )}
        </div>
      )}

      {configured && items.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No albums yet. Add the first one above.</p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {items.map((a) => (
          <Link
            key={a.id}
            href={`/admin/gallery/${a.id}`}
            className="flex items-center justify-between py-3 hover:bg-white"
          >
            <div>
              <p className="text-sm text-ink">{a.title}</p>
              <p className="text-xs text-ink/50">
                {a.imageCount} photo{a.imageCount === 1 ? "" : "s"}
              </p>
            </div>
            <span className={`text-xs ${a.published ? "text-burgundy" : "text-ink/40"}`}>
              {a.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
