import MemberForm from "../MemberForm";

export default function NewMemberPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Add Leadership Member</h1>
      <div className="mt-6">
        <MemberForm />
      </div>
    </div>
  );
}
