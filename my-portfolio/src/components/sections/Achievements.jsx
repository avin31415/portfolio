import { RevealOnScroll } from "../RevealOnScroll";

export const Achievements = () => {
  const achievements = [
    {
      title: "University Innovation Fellow (UIF) Cohort",
      role: "Cohort Member",
      duration: "May 2025 - Present",
      description: "Selected for the Stanford d.school initiative for student innovators. Developed design thinking methods, attended the UIF Summit 2026 at the University of Twente, and organized a design hackathon at Tohoku University.",
      tags: ["Design Thinking", "Leadership", "Innovation"],
    },
    {
      title: "TUFSA President",
      role: "President",
      duration: "2025 - 2026",
      description: "Presided over one of Japan's oldest foreign students associations (Tohoku University Foreign Students Association). Supervised administrative, cultural, and social integration activities.",
      tags: ["Management", "Leadership", "Operations"],
    },
    {
      title: "TUIF President",
      role: "President",
      duration: "June 2025 - October 2025",
      description: "Led organization of Tohoku region's largest international festival, bringing together hundreds of global students to showcase international foods, music, and performances.",
      tags: ["Event Management", "Public Relations", "Team Leadership"],
    },
    {
      title: "GBD x Tohoku Beer Project",
      role: "Co-creator & Designer",
      duration: "May 2024 - September 2024",
      description: "Co-created a commemorative craft beer with Great Dane Brewery. Designed the bottle labels and the background story inspired by Akiu culture.",
      tags: ["Product Design", "Storytelling", "Co-Branding"],
    },
    {
      title: "Akiu Cultural Tour",
      role: "Organizer & Guide",
      duration: "March 2025 - September 2025",
      description: "Coordinated and led cultural heritage tours of Akiu, Miyagi for international students, collaborating with local tourism partners.",
      tags: ["Community Outreach", "Cultural Exchange", "Planning"],
    },
    {
      title: "Tohoku University Ambassador",
      role: "Ambassador",
      duration: "2023 - Present",
      description: "Drafted newsletter articles, coordinated FGL community events, and supported global outreach initiatives for Future Global Leadership.",
      tags: ["Communications", "Public Relations", "Community Building"],
    },
    {
      title: "STEM Association Leader",
      role: "Leader",
      duration: "2022 - Present",
      description: "Organized science and engineering networking events, technical workshops, and collaboration platforms for Tohoku University students.",
      tags: ["STEM Outreach", "Event Coordination", "Networking"],
    },
    {
      title: "Student Teacher",
      role: "Exchange Teacher",
      duration: "2023 - Present",
      description: "Taught English language and shared Indian cultural workshops with Japanese high school classes through SenTIA and MIA associations.",
      tags: ["Cultural Exchange", "Education", "Public Speaking"],
    },
    {
      title: "Hitotsubashi GGR Seminar",
      role: "Participant",
      duration: "September 2024",
      description: "Selected participant for hitotsubashi seminar focusing on digital media literacy, misinformation, and political discourse.",
      tags: ["Media Literacy", "Political Discourse", "Analysis"],
    },
  ];

  return (
    <section
      id="achievements"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Achievements & Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach, index) => (
              <div
                key={index}
                className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_4px_20px_rgba(59,130,246,0.1)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {ach.title}
                    </h3>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs text-blue-400 font-medium">{ach.role}</span>
                    <span className="text-xs text-gray-500">{ach.duration}</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {ach.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="bg-blue-500/10 text-blue-500 py-0.5 px-2 rounded-full text-xs hover:bg-blue-500/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
