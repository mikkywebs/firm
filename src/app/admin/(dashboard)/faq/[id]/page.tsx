import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FaqForm from "../FaqForm";

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: faq } = await supabase
    .from("faqs")
    .select("id, question, answer, link_label, link_url, published, sort_order")
    .eq("id", id)
    .single();

  if (!faq) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit Question</h1>
      <div className="mt-6">
        <FaqForm faq={faq} />
      </div>
    </div>
  );
}
