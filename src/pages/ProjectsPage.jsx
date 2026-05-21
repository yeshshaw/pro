import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import projectsData from '../data/projectsData';

function ProjectsPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Projects"
        subtitle="Each project includes clear stack, role, status, and access links for transparency."
      />

      <div className="project-container">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageContainer>
  );
}

export default ProjectsPage;
