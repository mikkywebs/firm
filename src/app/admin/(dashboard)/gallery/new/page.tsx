import AlbumForm from "../AlbumForm";

export default function NewAlbumPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Album</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/60">
        Create the album first, then you&rsquo;ll be able to upload photos into
        it.
      </p>
      <div className="mt-6">
        <AlbumForm />
      </div>
    </div>
  );
}
