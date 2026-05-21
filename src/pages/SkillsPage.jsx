import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import SkillGrid from '../components/SkillGrid';
import skillsData from '../data/skillsData';

function SkillsPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Skills"
        subtitle="Core web development strengths and current AI/ML interests."
      />
      <SkillGrid groups={skillsData} />
    </PageContainer>
  );
}

export default SkillsPage;
