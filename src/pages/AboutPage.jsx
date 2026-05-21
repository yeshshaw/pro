import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import TimelineItem from '../components/TimelineItem';
import profileData from '../data/profileData';
import educationData from '../data/educationData';

function AboutPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="About Me"
        subtitle="This section highlights my background, learning path, and work mindset."
      />

      <p className="content">{profileData.about}</p>

      <section className="education-section">
        <SectionHeader title="Education" subtitle="A short timeline of my academic journey." />
        <div className="edutech">
          {educationData.map((item) => (
            <TimelineItem key={`${item.year}-${item.degree}`} item={item} />
          ))}
          <div className="liner" aria-hidden="true" />
        </div>
      </section>
    </PageContainer>
  );
}

export default AboutPage;
