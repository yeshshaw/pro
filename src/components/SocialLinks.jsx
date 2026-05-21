function SocialLinks({ items }) {
  return (
    <section className="social-block" aria-label="social links">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="social-link"
          aria-label={item.label}
        >
          <img src={item.icon} alt={item.label} loading="lazy" />
        </a>
      ))}
    </section>
  );
}

export default SocialLinks;
