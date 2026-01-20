import Sidebar from "@/components/Sidebar";
import MotionWrapper from "@/components/MotionWrapper";
import { getProjects } from "@/lib/github";
import ProjectSearch from "@/components/ProjectSearch";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-black text-white relative">
      <Sidebar />

      <main className="px-6 py-10 md:ml-64 relative">
        {/* AMBIENCE */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>

        {/* HEADER */}
        <MotionWrapper>
          <div className="max-w-xl mx-auto md:mx-0 mb-12">
            <h1 className="text-3xl font-bold mb-2">Selected Projects</h1>
            <p className="text-gray-400 leading-relaxed">
              Experiments, tools, and real-world projects I’ve built
              and maintained.
            </p>
          </div>
        </MotionWrapper>

        {/* SEARCH + PROJECTS */}
        <section className="max-w-6xl mx-auto">
          <ProjectSearch projects={projects} />
        </section>
      </main>
    </div>
  );
}