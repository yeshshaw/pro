function TimelineItem({ item }) {
  return (
    <article className="timeline-item">
      <span className="goal" aria-hidden="true" />
      <p className="year">{item.year}</p>
      <h3 className="degree">{item.degree}</h3>
      <p className="college">{item.institute}</p>
      <p className="work">{item.note}</p>
    </article>
  );
}

export default TimelineItem;
