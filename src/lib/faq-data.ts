import { createClient } from "@/lib/supabase/server";

export type Faq = {
  id: string;
  question: string;
  answer: string;
  link_label: string | null;
  link_url: string | null;
};

export async function getPublishedFaqs(): Promise<Faq[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("faqs")
      .select("id, question, answer, link_label, link_url")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data ?? [];
  } catch {
    return [];
  }
}
