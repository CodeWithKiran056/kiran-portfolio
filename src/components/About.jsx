function About() {
  return (
    <section id="about" className="bg-light-bg section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-navy mb-10">About Me</h2>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="text-gray-700 leading-relaxed">
            <p className="mb-6">
              I am currently pursuing a B.Sc. in Computer Science with a strong interest
              in business analysis, operations, and problem-solving. My academic journey
              has given me foundational programming and computer knowledge, and I enjoy
              learning how systems work.
            </p>
            <p className="mb-6">
              I have basic problem-solving skills and a genuine interest in business
              analysis and operations. I am adaptable, eager to learn, and excited to
              begin my professional journey in a collaborative work environment.
            </p>
            <p className="mb-6">
              I am looking for opportunities where I can apply my technical foundation
              and analytical thinking to contribute to real-world business challenges.
            </p>
          </div>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-navy mb-2">Education</h3>
              <p className="text-sm text-gray-600">B.Sc. Computer Science</p>
              <p className="text-sm text-gray-600">Pune Vidyarthi Griha's College of Science & Technology</p>
              <p className="text-sm text-gray-600">Expected: March–April 2027</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-navy mb-2">Location</h3>
              <p className="text-sm text-gray-600">Mumbai, Maharashtra, India</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-navy mb-2">Contact</h3>
              <p className="text-sm text-gray-600">kiran.naikn56@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;