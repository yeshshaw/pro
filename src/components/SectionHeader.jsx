function SectionHeader({ title, subtitle }) {
  return (
    <header className="section-header">
      <h2 className="heading">{title}</h2>
      <div className="line" />
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </header>
  );
}

export default SectionHeader;
