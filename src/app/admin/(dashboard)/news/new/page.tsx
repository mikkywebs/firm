import ArticleForm from "../ArticleForm";

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Post</h1>
      <div className="mt-6">
        <ArticleForm />
      </div>
    </div>
  );
}
