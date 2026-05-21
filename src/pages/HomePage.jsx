import { Link } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import profileData from '../data/profileData';

function HomePage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Hero"
        subtitle="A quick overview of my profile, focus areas, and current availability."
      />

      <section className="hero-block glass-panel">
        <h3>Hello, I am {profileData.name}</h3>
        <p>{profileData.about}</p>
        <div className="hero-actions">
          <Link to="/projects" className="cta-link">
            View Projects
          </Link>
          <Link to="/contact" className="cta-link secondary">
            Contact Me
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}

export default HomePage;
