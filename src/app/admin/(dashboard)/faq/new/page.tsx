import FaqForm from "../FaqForm";

export default function NewFaqPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Question</h1>
      <div className="mt-6">
        <FaqForm />
      </div>
    </div>
  );
}
