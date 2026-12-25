"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { prepareLeadershipPhoto, LEADERSHIP_PHOTO_SIZE } from "@/lib/leadership-photo";

type Member = {
  id: string;
  slug: string;
  name: string;
  position: string;
  bio: string | null;
  photo_url: string | null;
  published: boolean;
  sort_order: number;
};

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const PHOTO_BUCKET = "leadership-photos";

/** Extracts the storage path (e.g. "1735100000000.jpg") from a leadership
 * photo's public URL, so a previous photo can be removed from the bucket
 * by its own path rather than just dropped from the record. */
function leadershipPhotoPath(url: string): string | null {
  if (!url) return null;
  const marker = `/${PHOTO_BUCKET}/`;
  const i = url.indexOf(marker);
  if (i === -1) return null;
  return url.slice(i + marker.length);
}

export default function MemberForm({ member }: { member?: Member }) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState(member?.photo_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [removingPhoto, setRemovingPhoto] = useState(false);
  const [photoNotice, setPhotoNotice] = useState<string | null>(null);

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const previousUrl = photoUrl;
    setUploading(true);
    setError(null);
    setPhotoNotice(null);

    try {
      const { blob, upscaled } = await prepareLeadershipPhoto(file);
      const path = `${Date.now()}.jpg`;
      const { error: uploadError } = await supabase.storage
        .from(PHOTO_BUCKET)
        .upload(path, blob, { upsert: true, contentType: "image/jpeg" });
      if (uploadError) {
        setError(`Photo upload failed: ${uploadError.message}`);
        return;
      }
      const { data } = supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path);
      setPhotoUrl(data.publicUrl);
      if (upscaled) {
        setPhotoNotice(
          `That photo was smaller than ${LEADERSHIP_PHOTO_SIZE}×${LEADERSHIP_PHOTO_SIZE}px, so it was enlarged slightly and may look a little soft. It was still saved — a higher-resolution photo will look sharper.`,
        );
      }
      // The old photo is being replaced, so permanently remove it from
      // storage instead of leaving it as an orphaned file.
      const previousPath = leadershipPhotoPath(previousUrl);
      if (previousPath) {
        await supabase.storage.from(PHOTO_BUCKET).remove([previousPath]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Photo upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemovePhoto() {
    if (!photoUrl) return;
    if (!confirm("Permanently delete this photo? This can't be undone.")) return;
    setRemovingPhoto(true);
    setError(null);
    setPhotoNotice(null);

    try {
      const path = leadershipPhotoPath(photoUrl);
      if (path) {
        const { error: removeError } = await supabase.storage
          .from(PHOTO_BUCKET)
          .remove([path]);
        if (removeError) {
          setError(`Couldn't delete photo: ${removeError.message}`);
          return;
        }
      }
      // If this member already exists on the site, clear the record right
      // away so the deletion is permanent and doesn't depend on Save being
      // clicked afterwards. A brand-new, not-yet-saved member has no row
      // to update yet.
      if (member) {
        const { error: updateError } = await supabase
          .from("leadership")
          .update({ photo_url: null })
          .eq("id", member.id);
        if (updateError) {
          setError(
            `The photo was deleted, but the record couldn't be updated: ${updateError.message}`,
          );
          return;
        }
        router.refresh();
      }
      setPhotoUrl("");
    } finally {
      setRemovingPhoto(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name"));

    const payload = {
      slug: member?.slug || slugify(name),
      name,
      position: String(form.get("position")),
      bio: String(form.get("bio") || "") || null,
      photo_url: photoUrl || null,
      published: form.get("published") === "on",
      sort_order: Number(form.get("sort_order") || 0),
    };

    const { error } = member
      ? await supabase.from("leadership").update(payload).eq("id", member.id)
      : await supabase.from("leadership").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin/leadership");
    router.refresh();
  }

  async function handleDelete() {
    if (!member || !confirm(`Remove ${member.name}?`)) return;
    await supabase.from("leadership").delete().eq("id", member.id);
    router.push("/admin/leadership");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div className="flex items-center gap-4">
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt=""
            width={80}
            height={80}
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <div className="h-20 w-20 rounded-full bg-ivory-deep border border-gold/30" />
        )}
        <div>
          <label className="block text-sm text-ink/70">Photograph</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            disabled={uploading || removingPhoto}
            className="mt-1 text-sm"
          />
          <p className="mt-1 max-w-xs text-xs text-ink/50">
            Any size works — it&rsquo;s automatically centre-cropped to a
            square and resized to {LEADERSHIP_PHOTO_SIZE}×{LEADERSHIP_PHOTO_SIZE}px,
            so every member photo comes out the same size. Uploading a new
            photo permanently deletes the one it replaces.
          </p>
          {photoUrl && (
            <button
              type="button"
              onClick={handleRemovePhoto}
              disabled={uploading || removingPhoto}
              className="mt-1 text-xs text-red-700 hover:underline disabled:opacity-60"
            >
              {removingPhoto ? "Deleting…" : "Remove photo"}
            </button>
          )}
          {uploading && <p className="text-xs text-ink/50">Preparing and uploading…</p>}
          {photoNotice && (
            <p className="mt-1 max-w-xs text-xs italic text-burgundy">{photoNotice}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="name">
          Full name
        </label>
        <input
          id="name"
          name="name"
          defaultValue={member?.name}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="position">
          Official FIRM position
        </label>
        <input
          id="position"
          name="position"
          defaultValue={member?.position}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="bio">
          Biography
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={8}
          defaultValue={member?.bio ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-6">
        <div>
          <label className="text-sm text-ink/70" htmlFor="sort_order">
            Display order
          </label>
          <input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={member?.sort_order ?? 0}
            className="mt-1 w-24 rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input
            type="checkbox"
            name="published"
            defaultChecked={member?.published ?? true}
          />
          Published on public site
        </label>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        {member && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete member
          </button>
        )}
      </div>
    </form>
  );
}
