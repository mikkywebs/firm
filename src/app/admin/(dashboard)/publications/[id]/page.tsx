import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PublicationForm from "../PublicationForm";

export default async function EditPublicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: publication } = await supabase
    .from("publications")
    .select("id, title, author, year, url, summary, published, sort_order")
    .eq("id", id)
    .single();

  if (!publication) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit Publication</h1>
      <div className="mt-6">
        <PublicationForm publication={publication} />
      </div>
    </div>
  );
}
