import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import profileData from '../data/profileData';

function ContactPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Contact"
        subtitle="Open communication details with preferred channel and expected response window."
      />

      <section className="contact-page-grid">
        <article className="contact-highlight glass-panel">
          <h3>Preferred Channel</h3>
          <p>{profileData.preferredChannel}</p>
        </article>
        <article className="contact-highlight glass-panel">
          <h3>Response Time</h3>
          <p>{profileData.responseTime}</p>
        </article>
      </section>

      <div className="contact-cta-wrap">
        <a href={`mailto:${profileData.email}`} className="cta-link">
          Email Me
        </a>
      </div>
    </PageContainer>
  );
}

export default ContactPage;
