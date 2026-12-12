import { createClient } from "@/lib/supabase/server";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  created_at: string;
};

async function getMessages(): Promise<{ messages: Message[]; configured: boolean }> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .select("id, name, email, subject, message, created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return { messages: data ?? [], configured: true };
  } catch {
    return { messages: [], configured: false };
  }
}

export default async function ContactMessagesPage() {
  const { messages, configured } = await getMessages();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Contact Messages</h1>

      {!configured && (
        <p className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          Supabase isn&rsquo;t connected yet, so submitted messages will
          appear here once it is.
        </p>
      )}

      {configured && messages.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No messages yet.</p>
      )}

      <div className="mt-6 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className="rounded-sm border border-gold/30 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink">
                {m.name} &lt;{m.email}&gt;
              </p>
              <p className="text-xs text-ink/40">
                {new Date(m.created_at).toLocaleString()}
              </p>
            </div>
            {m.subject && <p className="mt-1 text-sm text-burgundy">{m.subject}</p>}
            <p className="mt-2 whitespace-pre-wrap text-sm text-ink/80">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
