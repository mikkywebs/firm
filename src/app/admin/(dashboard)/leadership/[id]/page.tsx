import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MemberForm from "../MemberForm";

export default async function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: member } = await supabase
    .from("leadership")
    .select("id, slug, name, position, bio, photo_url, published, sort_order")
    .eq("id", id)
    .single();

  if (!member) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit {member.name}</h1>
      <div className="mt-6">
        <MemberForm member={member} />
      </div>
    </div>
  );
}
