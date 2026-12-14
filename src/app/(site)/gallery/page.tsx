import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { org } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";

export const metadata: Metadata = {
  title: `Gallery — ${org.shortName}`,
};

type Album = {
  id: string;
  title: string;
  images: { id: string; url: string; caption: string | null }[];
};

async function getAlbums(): Promise<Album[]> {
  try {
    const supabase = await createClient();
    const { data: albums } = await supabase
      .from("gallery_albums")
      .select("id, title, gallery_images(id, url, caption)")
      .eq("published", true)
      .order("created_at", { ascending: false });
    return (albums ?? []).map((a) => ({
      id: a.id,
      title: a.title,
      images: a.gallery_images ?? [],
    }));
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const albums = await getAlbums();
  const isAdmin = await isAdminAuthenticated();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">Gallery</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {albums.length === 0 ? (
          <p className="text-center text-sm text-ink/60">
            Photographs from FIRM activities will appear here once the
            administrator uploads them.
          </p>
        ) : (
          <div className="space-y-16">
            {albums.map((album, i) => (
              <Reveal key={album.id} delay={Math.min(i * 0.1, 0.3)}>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-ink">{album.title}</h2>
                  {isAdmin && <EditLink href={`/admin/gallery/${album.id}`} />}
                </div>
                <div className="gold-rule mt-4" />
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {album.images.map((img) => (
                    <figure key={img.id} className="group relative overflow-hidden rounded-sm">
                      <Image
                        src={img.url}
                        alt={img.caption ?? album.title}
                        width={400}
                        height={400}
                        className="aspect-square w-full object-cover transition group-hover:scale-105"
                      />
                      {img.caption && (
                        <figcaption className="mt-1 text-xs text-ink/60">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
