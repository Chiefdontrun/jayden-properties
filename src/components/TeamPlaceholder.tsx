type TeamMember = {
  initials: string;
  name: string;
  role: string;
};

const team: TeamMember[] = [
  { initials: "J", name: "Jayden", role: "Founder" },
  { initials: "A1", name: "Agent Photo Coming Soon", role: "Sales Agent" },
  { initials: "A2", name: "Agent Photo Coming Soon", role: "Rentals Agent" },
];

// PLACEHOLDER team block until real photos and bios are ready.
export default function TeamPlaceholder() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {team.map((member) => (
        <div
          key={member.name}
          className="flex flex-col items-center gap-3 rounded-2xl border border-hairline bg-surface p-6 text-center"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 font-display text-2xl font-semibold text-accent">
            {member.initials}
          </span>
          <p className="font-display text-base font-semibold text-text">{member.name}</p>
          <p className="font-data text-xs uppercase tracking-widest text-muted">{member.role}</p>
        </div>
      ))}
    </div>
  );
}
