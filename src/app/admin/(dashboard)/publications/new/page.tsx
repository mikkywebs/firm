import PublicationForm from "../PublicationForm";

export default function NewPublicationPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Publication</h1>
      <div className="mt-6">
        <PublicationForm />
      </div>
    </div>
  );
}
