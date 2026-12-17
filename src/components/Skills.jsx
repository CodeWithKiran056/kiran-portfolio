function Skills() {
  const skillCategories = [
    {
      title: 'Technical Skills',
      items: ['Python Fundamentals', 'C++ Fundamentals', 'Basic Computer Knowledge'],
    },
    {
      title: 'Tools',
      items: ['MS Word', 'Internet and Email'],
    },
    {
      title: 'Core Strengths',
      items: ['Problem-Solving', 'Adaptability', 'Willingness to Learn'],
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-navy mb-10">Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-navy mb-6">{category.title}</h3>
              <ul className="space-y-3">
                {category.items.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-blue-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;