import { motion } from "motion/react";
import { SiRobotframework } from "react-icons/si";
import { FaArrowRight } from "react-icons/fa";
import LoginModel from "../components/LoginModel";
import { useState } from "react";
import {
  FiArrowRight,
  FiFileText,
  FiMap,
  FiMessageSquare,
  FiVideo,
  FiZap,
} from "react-icons/fi";
import DashboardPreview from "../components/DashboardPreview";

const agents = [
  {
    title: "Resume Agent",
    description:
      "Analyze your resume, identify skill gaps, and optimize it for your target role.",
    icon: FiFileText,
    number: "01",
    tag: "Resume Intelligence",
  },
  {
    title: "Interview Agent",
    description:
      "Practice technical and HR interviews with realistic AI-powered simulations.",
    icon: FiVideo,
    number: "02",
    tag: "AI Mock Interviews",
  },
  {
    title: "Feedback Agent",
    description:
      "Get detailed performance analysis, actionable insights, and personalized feedback.",
    icon: FiMessageSquare,
    number: "03",
    tag: "Performance Analysis",
  },
  {
    title: "Roadmap Agent",
    description:
      "Follow an adaptive learning roadmap designed around your goals and weaknesses.",
    icon: FiMap,
    number: "04",
    tag: "Personalized Growth",
  },
];

function Home({ setUser }) {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <div className="bg-[#EBD5B3] text-[#1B2A4A] font-sans min-h-screen overflow-x-hidden selection:bg-[#F28C28] selection:text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed left-0 right-0 top-0 z-50 justify-between px-5 border-b border-[#1B2A4A]/10 bg-[#EBD5B3]/85 backdrop-blur-xl"
      >
        <div className=" mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <a className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B2A4A] shadow-lg">
              <SiRobotframework className="text-xl text-[#F28C28]" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Intervexa<span className="text-[#F28C28]">.</span>
            </span>
          </a>

          {/* Login */}
          <motion.button
            onClick={() => setShowLogin(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#F28C28]/80 backdrop-blur-2xl text-[#1B2A4A] font-bold border border-white/10 rounded-md px-5 py-3 text-sm cursor-pointer transition-all hover:border-white/20 shadow-lg shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2"
          >
            Login <FaArrowRight />
          </motion.button>
        </div>
      </motion.nav>

      {/* Main area */}
      <section className=" mx-auto relative max-w-screenwidth pt-20 pb-14 overflow-hidden bg-[#ebd7b9] ">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-black/[0.04] blur-[90px] pointer-events-none" />

        <div className="pointer-events-none absolute -left-48 -top-48 h-[500px] w-[500px] rounded-full border border-[#F28C28]/30" />
        <div className="pointer-events-none absolute -right-40 top-32 h-[350px] w-[350px] rounded-full bg-[#F28C28]/20 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-white/30 blur-[100px]" />

        <div className="max-w-4xl mt-5 mx-auto px-6 text-center">
          {/* badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center px-3 py-1.5 rounded-full border border-[#F28C28] bg-[#FFF9EF]/60 text-[#1B2A4A] text-xs font-medium mb-4"
          >
            <FiZap className="text-[#F28C28]" />
            Your Multi Agent Interview Partner
          </motion.div>

          {/* heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="text-4xl md:text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Job Interviews
            <br />
            Don't Have to{" "}
            <span className="relative inline-block text-[#F28C28]">
              Suck
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 15"
                fill="none"
              >
                <path
                  d="M5 10 Q100 -5 195 10"
                  stroke="#F28C28"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            Anymore!
          </motion.h1>

          {/* description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-[#1B2A4A]/65 sm:text-lg mb-6"
          >
            Prepare smarter, practice confidently, and land your dream job. Meet
            your personal AI agents that guide you through every stage of the
            interview journey.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.button
              onClick={() => setShowLogin(true)}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 12px 35px rgba(242,140,40,0.35)",
              }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-xl bg-[#1B2A4A] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-[#1B2A4A]/20 transition-colors hover:bg-[#F28C28]"
            >
              Get Started for Free <FiArrowRight />
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-[11px] font-medium text-[#1B2A4A]/45"
          >
            #Your journey to interview confidence starts here.
          </motion.p>
        </div>

        <DashboardPreview />
      </section>

      {/* agents section */}
      <section
        id="agents"
        className="relative overflow-hidden px-5 py-24 sm:px-8"
      >
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#F28C28]/20 blur-[90px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-white/40 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F28C28]/40 bg-[#FFF9EF]/50 px-5 py-2 text-xs font-bold">
              <FiZap className="text-[#F28C28]" />
              AI-Powered Agents
            </div>

            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Specialized Agents For
              <br />
              <span className="text-[#F28C28]">Every</span> Interview Stage
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#1B2A4A]/60 sm:text-base">
              From resume analysis to personalized learning roadmaps, our
              intelligent agents work together to help you prepare better and
              achieve more.
            </p>
          </motion.div>

          {/* Agent Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.25 },
                }}
                className="group relative flex min-h-[265px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1B2A4A] p-6 text-white shadow-xl shadow-[#1B2A4A]/15"
              >
                {/* Background glow */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#F28C28]/10 blur-2xl transition-all duration-500 group-hover:bg-[#F28C28]/25" />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBD5B3] text-2xl text-[#1B2A4A] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-[#F28C28]">
                    <agent.icon />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-white/30">
                    {agent.number}
                  </span>
                </div>

                <div className="relative z-10 mt-7">
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-[1.5px] text-[#F28C28]">
                    {agent.tag}
                  </p>

                  <h3 className="text-xl font-extrabold">{agent.title}</h3>

                  <p className="mt-3 text-xs leading-6 text-white/60">
                    {agent.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {showLogin && (
        <LoginModel onClose={() => setShowLogin(false)} setUser={setUser} />
      )}

      {/* FOOTER */}
      <footer className="border-t border-[#1B2A4A]/10 bg-[#EBD5B3] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 ">
          <p className="text-center text-xs text-[#1B2A4A]/50">
            © {new Date().getFullYear()} Intervexa. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
