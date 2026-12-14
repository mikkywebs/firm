import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/describe-error";

type Faq = {
  id: string;
  question: string;
  published: boolean;
};

async function getFaqs(): Promise<{
  items: Faq[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("faqs")
      .select("id, question, published")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return { items: data ?? [], configured: true };
  } catch (err) {
    return { items: [], configured: false, errorMessage: describeError(err) };
  }
}

export default async function AdminFaqPage() {
  const { items, configured, errorMessage } = await getFaqs();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">FAQ</h1>
        <Link
          href="/admin/faq/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Question
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>Couldn&rsquo;t load FAQs from Supabase.</p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">Details: {errorMessage}</p>
          )}
        </div>
      )}

      {configured && items.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No questions yet. Add the first one above.</p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {items.map((f) => (
          <Link
            key={f.id}
            href={`/admin/faq/${f.id}`}
            className="flex items-center justify-between py-3 hover:bg-white"
          >
            <p className="text-sm text-ink">{f.question}</p>
            <span className={`text-xs ${f.published ? "text-burgundy" : "text-ink/40"}`}>
              {f.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
