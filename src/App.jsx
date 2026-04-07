import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'

function App() {
  const projects = [
    {
      title: 'Motion Design PSA',
      description: 'A motion project focused on visual storytelling and clear communication.',
    },
    {
      title: 'Portfolio Website',
      description: 'A personal portfolio concept with a clean layout and interactive structure.',
    },
    {
      title: 'UX Case Study',
      description: 'A simple case study card showing how reusable components can present content.',
    },
  ]

  return (
    <div className="page">
      <Hero />

      <section className="projects">
        <h2 className="section-title">My Projects</h2>
        <p className="section-text">
          This simple React interface uses reusable components and hover interaction.
        </p>

        <div className="card-container">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App