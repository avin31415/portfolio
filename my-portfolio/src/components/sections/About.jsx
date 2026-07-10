import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const engineeringSkills = [
    "Synchrotron CT",
    "Material Science",
    "Quantum Mechanics",
    "Aerospace Engineering",
    "Mechanical Engineering",
    "Advanced CT Reconstruction",
  ];

  const computingSkills = [
    "Qiskit / Quantum Computing",
    "Python",
    "Workflow Automation",
    "QA Automation",
    "Hindi-Japanese Transliteration",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              Aerospace & Mechanical Engineering student and researcher at Tohoku University, Sendai, Japan. I specialize in material science, synchrotron-based X-ray imaging, 4D CT nanoscale tomography, and quantum computing. I also have experience in workflow automation and QA testing.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4"> Engineering & Physics</h3>
                <div className="flex flex-wrap gap-2">
                  {engineeringSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                     hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4"> Computing & Automation</h3>
                <div className="flex flex-wrap gap-2">
                  {computingSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                                     hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                    "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 🏫 Education </h3>
              <ul className="space-y-4 text-gray-300">
                <li className="border-l-2 border-blue-500 pl-3">
                  <strong className="text-white block text-sm">B.E. Aerospace & Mechanical Engineering</strong>
                  <span className="text-xs text-gray-400">Tohoku University (2022 - 2026)</span>
                  <p className="text-xs text-gray-400 mt-1">Specialization: Materials Science (IMAC-U FGL Program)</p>
                </li>
                <li className="border-l-2 border-blue-500 pl-3">
                  <strong className="text-white block text-sm">High School Science</strong>
                  <span className="text-xs text-gray-400">Cygnus World School - India (2019 - 2021)</span>
                </li>
              </ul>
            </div>
            
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 🔬 Research Experience </h3>
              <div className="space-y-4 text-gray-300 text-sm max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                <div>
                  <h4 className="font-semibold text-white">Student Researcher</h4>
                  <span className="text-xs text-gray-400 block">IMRAM, Tohoku University (Oct 2022 - Present)</span>
                  <p className="text-xs text-gray-400 mt-1">
                    Conducting research in synchrotron-based X-ray imaging and 4D CT nanoscale tomography at NanoTerasu, SPring-8, and KEK Photon Factory.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white">Research Assistant</h4>
                  <span className="text-xs text-gray-400 block">FRIS, Tohoku University (Sep 2024 - Apr 2025)</span>
                  <p className="text-xs text-gray-400 mt-1">
                    Investigated the Barren Plateau problem in quantum circuits using Qiskit, identifying novel correlations with sine and Gaussian functions.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 💼 Work Experience </h3>
              <div className="space-y-4 text-gray-300 text-sm max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                <div>
                  <h4 className="font-semibold text-white">Part-time Researcher</h4>
                  <span className="text-xs text-gray-400 block">NICT (Oct 2024 - Present)</span>
                  <p className="text-xs text-gray-400 mt-1">
                    Contributing to the VoiceTra multilingual voice translation platform, specializing in Hindi-Japanese transliteration systems.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white">Part-time Intern</h4>
                  <span className="text-xs text-gray-400 block">ASA DIGITAL (2023 - Present)</span>
                  <p className="text-xs text-gray-400 mt-1">
                    Conducted website QA testing, identified bugs, and automated report processes.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-white">Part-time Admin Assistant</h4>
                  <span className="text-xs text-gray-400 block">Global Learning Center, Tohoku University (2023 - Present)</span>
                  <p className="text-xs text-gray-400 mt-1">
                    Managed student support services and led office workflow automation initiatives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};