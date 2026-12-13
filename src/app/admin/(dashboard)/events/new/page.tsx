import EventForm from "../EventForm";

export default function NewEventPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Event</h1>
      <div className="mt-6">
        <EventForm />
      </div>
    </div>
  );
}
