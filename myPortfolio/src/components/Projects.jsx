import portfolio from "../assets/images/portfolio.jpg";
import cafe from "../assets/images/cafe.jpg";
import student from "../assets/images/student.jpg";
import todo from "../assets/images/todo.jpg";
function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Modern responsive portfolio using React.</p>
          <img src={portfolio} alt="" />
        </div>

        <div className="project-card">
          <h3>Cafe Website</h3>
          <p>Multi-page responsive website with modern UI.</p>
          <img src={cafe} alt="" />

        </div>

        <div className="project-card">
          <h3>Student Management</h3>
          <p>Student database management project.</p>
          <img src={student} alt="" />
        </div>

        <div className="project-card">
          <h3>ToDo-List</h3>
          <p>Creative and functional ToDO list application.</p>
          <img src={todo} alt="" />
        </div>

      </div>

    </section>
  );
}

export default Projects;