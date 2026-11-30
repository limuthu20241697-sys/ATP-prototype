// PART 5 (Ravini Nethra) · TEAM. One card per team member.

// The team list. To add a person, add one line here.
const team = [
  { initials: 'LL', name: 'Limuthu Liyanage', role: 'Product Owner' },
  { initials: 'RN', name: 'Ravini Nethra', role: 'Scrum Master' },
  { initials: 'RF', name: 'Ranuga Fernando', role: 'Lead Developer' },
  { initials: 'MD', name: 'Menula De Pinto', role: 'Developer' },
  { initials: 'HK', name: 'Hansadi Kumananayaka', role: 'QA & Testing / Developer' },
];

export default function Team() {
  return (
    <section className="team" id="team" aria-labelledby="teamTitle">
      <p className="giant giant-bg" aria-hidden="true">TEAM</p>
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow"><b>05</b> / Who's building it</p>
            <h2 id="teamTitle">The team behind <em>Void</em></h2>
          </div>
        </div>
        <div className="team-grid">
          {/* .map() makes one card for each person in the list */}
          {team.map((person) => (
            <article className="team-card" key={person.name}>
              <span className="team-avatar">{person.initials}</span>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
