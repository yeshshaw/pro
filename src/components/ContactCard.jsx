function ContactCard({ profile }) {
  return (
    <section className="contact-block" aria-label="contact details">
      <div className="contact-item">
        <h3>Email</h3>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <div className="contact-item">
        <h3>Phone</h3>
        <a href={`tel:${profile.phone}`}>{profile.phone}</a>
      </div>
      <div className="contact-item">
        <h3>Address</h3>
        <p>{profile.location}</p>
      </div>
    </section>
  );
}

export default ContactCard;
