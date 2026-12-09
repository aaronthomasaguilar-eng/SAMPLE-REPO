import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <main>
      <h1>Projects</h1>

      <ProjectCard
        title="Barangay Bulletin"
        description="A community bulletin system that collects and organizes concerns raised by residents of a barangay."
        tech="Web System, Community Portal"
      />

      <ProjectCard
        title="SalesTracker"
        description="An inventory and sales tracking system that monitors available stock levels alongside daily sales."
        tech="Inventory & Sales System, Data Tracking"
      />

      <ProjectCard
        title="Kapiko"
        description="An interactive coffee ordering system where users can browse and choose the type of coffee they want."
        tech="Ordering System, UI & Logic"
      />
    </main>
  );
}

export default Projects;