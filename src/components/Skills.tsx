const GROUPS = [
  { name: 'Back end', items: ['C#', 'ASP.NET Core', 'EF Core', 'Dapper', 'JWT and roles', 'xUnit'] },
  { name: 'Data', items: ['PostgreSQL', 'SQL Server', 'Transactions', 'Concurrency control', 'Indexing'] },
  { name: 'Front end', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Redux'] },
  { name: 'Tools', items: ['Git and GitHub', 'Docker', 'Swagger', 'Postman', 'Render and Vercel'] },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>What I work with</h2>
      <div className="skill-grid">
        {GROUPS.map((group) => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
