function Education() {
  const education = [
    {
      degree: 'B.Sc. Computer Science',
      institution: "Pune Vidyarthi Griha's College of Science & Technology",
      date: 'Expected Completion: March–April 2027',
    },
    {
      degree: 'Higher Secondary Certificate (HSC), 12th',
      institution: 'Mumbai University',
      date: '2024',
    },
  ];

  const certifications = [
    {
      title: 'Artificial Intelligence – Virtual Internship',
      organization: 'CODSOFT',
      duration: 'Duration: 4 weeks',
      date: '10 September – 10 October 2024',
    },
  ];

  const languages = ['Hindi', 'English', 'Marathi', 'Telugu'];

  return (
    <section id="education" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-6">Education</h2>
            </div>
            {education.map((edu) => (
              <div key={edu.degree} className="border-l-4 border-blue-accent pl-6 py-4">
                <h3 className="text-lg font-bold text-navy">{edu.degree}</h3>
                <p className="text-gray-600">{edu.institution}</p>
                <p className="text-sm text-gray-500">{edu.date}</p>
              </div>
            ))}
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-navy mb-4">Certification</h3>
              {certifications.map((cert) => (
                <div key={cert.title} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                  <h4 className="font-bold text-navy">{cert.title}</h4>
                  <p className="text-sm text-gray-600">{cert.organization}</p>
                  <p className="text-sm text-gray-600">{cert.duration}</p>
                  <p className="text-sm text-gray-600">{cert.date}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-bold text-navy mb-4">Languages</h3>
              <ul className="space-y-2">
                {languages.map((lang) => (
                  <li key={lang} className="text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-accent"></span>
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;