import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import EventForm from "../EventForm";

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase
    .from("events")
    .select("id, title, description, location, starts_at, ends_at, published")
    .eq("id", id)
    .single();

  if (!event) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit Event</h1>
      <div className="mt-6">
        <EventForm event={event} />
      </div>
    </div>
  );
}
