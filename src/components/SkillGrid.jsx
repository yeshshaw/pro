function SkillGrid({ groups }) {
  return (
    <div className="skills-wrapper">
      {groups.map((group) => (
        <section key={group.category} className="skill-group">
          <h3>{group.category}</h3>
          <div className="grid-container">
            {group.items.map((item) => (
              <article key={item} className="items glass-panel">
                <h4>{item}</h4>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default SkillGrid;
