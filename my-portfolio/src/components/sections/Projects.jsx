import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Research & Projects
          </h2>
          <div className="max-w-md mx-auto p-8 rounded-xl border border-white/10 glass hover:border-blue-500/30 transition-all">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-500 text-xl">🔬</span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Under Construction</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Research publications, engineering projects, and experimental data will be published here soon.
            </p>
            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden relative">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full w-2/3 rounded-full animate-pulse"></div>
            </div>
            <span className="text-xs text-gray-500 block mt-3">In progress: Synchrotron-based nanoscale tomography data</span>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};