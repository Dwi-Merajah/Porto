import Sidebar from "@/components/Sidebar";
import ProfileHeader from "@/components/ProfileHeader";
import SkillBar from "@/components/SkillBar";
import StatsCard from "@/components/StatsCard";
import MotionWrapper from "@/components/MotionWrapper";
import TechStack from "@/components/TechStack";
import {
  getGithubProfile,
  calculateExperience,
} from "@/lib/github";
import Link from "next/link";

export default async function DashboardPage() {
  const profile = await getGithubProfile();

  const experience = profile?.created_at
    ? calculateExperience(profile.created_at)
    : "1+ yrs";

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* FLOATING MENU */}
      <Sidebar />

      {/* MAIN */}
      <main className="relative px-6 py-12 max-w-7xl mx-auto">
        {/* AMBIENCE */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-white/5 blur-[160px] rounded-full" />
          <div className="absolute top-[65%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-white/5 blur-[160px] rounded-full" />
        </div>

        {/* PROFILE */}
        <MotionWrapper>
          <div className="flex justify-center">
            <ProfileHeader profile={profile} />
          </div>
        </MotionWrapper>

        {/* PRIMARY STATS */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <StatsCard label="Experience" value={experience} />
          <StatsCard label="Focus" value="Backend" />
          <StatsCard label="Status" value="Active" />
          <StatsCard label="Stack" value="JS / Node" />
        </div>

        {/* SECONDARY STATS */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <StatsCard label="Bots Built" value="15+" />
          <StatsCard label="APIs Created" value="10+" />
          <StatsCard label="Years Learning" value="6+" />
          <StatsCard label="Main Platform" value="WhatsApp" />
        </div>

        {/* OVERVIEW */}
        <div className="mt-16 max-w-2xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-3">Overview</h2>
          <p className="text-gray-400 leading-relaxed">
            I build web applications, APIs, bots, and automation tools with a
            strong emphasis on scalability, performance, and clean system
            design.
            <br />
            <br />
            My main focus is creating maintainable systems with well-structured
            architecture, real-time data handling, and practical user
            experiences. I enjoy turning complex problems into simple, efficient
            solutions that are easy to understand, extend, and maintain over
            time.
            <br />
            <br />
            Through continuous learning and experimentation, I strive to improve
            both technical quality and usability in every project I work on.
          </p>
        </div>

        {/* CURRENT FOCUS */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-3">Current Focus</h2>
          <p className="text-gray-400 leading-relaxed">
            Currently rebuilding a clean and modular WhatsApp bot base, refining
            backend architecture, and developing modern web applications using
            Next.js and Node.js with a focus on maintainability and performance.
          </p>
        </div>

        {/* DIVIDER */}
        <div className="my-16 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* TECH STACK */}
        <section className="text-center">
          <TechStack />
        </section>

        {/* DIVIDER */}
        <div className="my-16 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* SKILLS */}
        <section className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* FRONTEND */}
          <div>
            <h3 className="font-semibold mb-2 text-center md:text-left">
              Frontend
            </h3>
            <p className="text-sm text-gray-500 mb-4 text-center md:text-left">
              Building responsive and maintainable user interfaces
            </p>
            <div className="space-y-4">
              <SkillBar name="JavaScript" percent={75} icon="javascript" color="#f7df1e" />
              <SkillBar name="TypeScript" percent={60} icon="typescript" color="#3178c6" />
              <SkillBar name="HTML" percent={40} icon="html" color="#e34f26" />
              <SkillBar name="CSS" percent={30} icon="css" color="#1572b6" />
            </div>
          </div>

          {/* BACKEND */}
          <div>
            <h3 className="font-semibold mb-2 text-center md:text-left">
              Backend
            </h3>
            <p className="text-sm text-gray-500 mb-4 text-center md:text-left">
              Designing APIs, automation systems, and backend logic
            </p>
            <div className="space-y-4">
              <SkillBar name="Node.js" percent={86} icon="node" color="#3c873a" />
              <SkillBar name="Python" percent={36} icon="python" color="#3776ab" />
              <SkillBar name="MongoDB" percent={56} icon="mongodb" color="#47a248" />
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-24 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Want to see how these skills translate into real projects?
          </p>
          <Link
            href="/projects"
            className="
              inline-flex px-10 py-4
              rounded-xl
              bg-white text-black
              font-semibold
              hover:bg-gray-200
              transition
            "
          >
            View Projects →
          </Link>
        </div>
      </main>
    </div>
  );
}