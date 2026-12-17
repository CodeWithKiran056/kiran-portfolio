function Projects() {
  const projects = [
    {
      title: 'Skill-Up – Student Skill Exchange System',
      description:
        'A student-focused web platform concept designed to help learners share their skills and connect with other students.',
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas'],
      github: 'https://github.com/CodeWithKiran056',
    },
  ];

  return (
    <section id="projects" className="bg-light-bg section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-navy mb-10">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-navy mb-3">{project.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
              <div className="mb-6">
                <span className="text-xs font-semibold text-blue-accent uppercase tracking-wider mb-2 block">
                  Technology Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-blue-accent/10 text-blue-accent text-xs rounded border border-blue-accent/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-2 border border-blue-accent text-blue-accent text-sm font-medium rounded hover:bg-blue-accent hover:text-white transition-colors"
              >
                View on GitHub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v-2a2 2 0 00-2-2V6zM14 4a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6a2 2 0 012-2z" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;