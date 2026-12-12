import { motion } from "motion/react";
import { SiRobotframework } from "react-icons/si";
import {
  FiArrowRight,
  FiVideo,
  FiMap,
  FiTrendingUp,
  FiClock,
  FiTarget,
  FiHome,
  FiCalendar,
  FiBarChart2,
  FiSettings,
  FiZap,
  FiCheckCircle,
  FiAward,
} from "react-icons/fi";

const stats = [
  {
    label: "Total Interviews",
    value: "12",
    icon: FiCalendar,
    color: "navy",
  },
  {
    label: "Avg. Performance",
    value: "8.5",
    icon: FiTrendingUp,
    color: "sand",
  },
  {
    label: "Hours Practiced",
    value: "15",
    icon: FiClock,
    color: "navy",
  },
  {
    label: "Success Rate",
    value: "92%",
    icon: FiAward,
    color: "orange",
  },
];

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
      className="relative mx-auto mt-16 max-w-6xl"
    >
      {/* Dashboard glow */}
      <div className="absolute inset-10 rounded-full bg-[#F28C28]/20 blur-[100px]" />

      <div className="relative overflow-hidden rounded-2xl border border-[#1B2A4A]/10 bg-[#FFF9EF] shadow-[0_30px_90px_rgba(27,42,74,0.16)] md:rounded-3xl">
        <div className="flex min-h-[490px]">
          {/* Sidebar */}
          <aside className="hidden w-[190px] shrink-0 flex-col border-r border-[#1B2A4A]/10 bg-[#F8F0E2] p-5 sm:flex">
            <div className="mb-9 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B2A4A]">
                <SiRobotframework className="text-lg text-[#F28C28]" />
              </div>
              <span className="font-extrabold tracking-tight text-[#1B2A4A]">
                Intervexa
              </span>
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[2px] text-[#1B2A4A]/40">
              Workspace
            </p>

            <div className="space-y-2">
              {[
                { icon: FiHome, name: "Dashboard", active: true },
                { icon: FiVideo, name: "My Interviews" },
                { icon: FiBarChart2, name: "Feedback" },
                { icon: FiMap, name: "My Roadmap" },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium ${
                    item.active
                      ? "bg-[#F28C28] text-white shadow-md shadow-[#F28C28]/20"
                      : "text-[#1B2A4A]/60"
                  }`}
                >
                  <item.icon size={15} />
                  {item.name}
                </div>
              ))}
            </div>

            <div className="mt-auto rounded-xl bg-[#1B2A4A] p-3 text-white">
              <FiZap className="mb-2 text-[#F28C28]" />
              <p className="text-xs font-bold">Ready to improve?</p>
              <p className="mt-1 text-[10px] text-white/60">
                Your next interview is waiting.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#1B2A4A]/60">
              <FiSettings />
              Settings
            </div>
          </aside>

          {/* Dashboard Content */}
          <div className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#1B2A4A]/40">
                  Your workspace
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[#1B2A4A] sm:text-xl">
                  Hello, Learner! <span>👋</span>
                </h3>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F28C28]/20 text-sm font-bold text-[#1B2A4A]">
                L
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-xl p-3 sm:p-4 ${
                    stat.color === "navy"
                      ? "bg-[#1B2A4A] text-white"
                      : stat.color === "orange"
                        ? "bg-[#F28C28] text-white"
                        : "bg-[#EBD5B3] text-[#1B2A4A]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-extrabold sm:text-2xl">
                      {stat.value}
                    </p>
                    <stat.icon className="text-lg opacity-80" />
                  </div>
                  <p className="mt-2 text-[10px] font-medium opacity-75 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Progress Section */}
            <div className="mt-7 flex items-center justify-between">
              <h4 className="font-bold text-[#1B2A4A]">Your Progress</h4>
              <span className="text-[10px] font-semibold text-[#F28C28]">
                View Details <FiArrowRight className="ml-1 inline" />
              </span>
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-2">
              {/* Performance Chart */}
              <div className="rounded-xl border border-[#1B2A4A]/10 bg-white/60 p-4">
                <div className="flex items-center justify-between">
                  <h5 className="text-xs font-bold text-[#1B2A4A]">
                    Performance Overview
                  </h5>
                  <FiTrendingUp className="text-[#F28C28]" />
                </div>

                <div className="relative mt-5 flex h-40 items-center justify-center">
                  <svg
                    viewBox="0 0 300 190"
                    className="h-full w-full max-w-[300px]"
                    fill="none"
                  >
                    <polygon
                      points="150,25 235,85 203,165 97,165 65,85"
                      fill="#F28C28"
                      fillOpacity="0.06"
                      stroke="#1B2A4A"
                      strokeOpacity="0.12"
                    />
                    <polygon
                      points="150,55 203,92 183,145 117,145 97,92"
                      fill="#F28C28"
                      fillOpacity="0.08"
                      stroke="#1B2A4A"
                      strokeOpacity="0.12"
                    />
                    <polygon
                      points="150,85 171,99 163,125 137,125 129,99"
                      stroke="#1B2A4A"
                      strokeOpacity="0.12"
                    />
                    <path
                      d="M150 42 L220 88 L190 150 L108 150 L80 88 Z"
                      fill="#F28C28"
                      fillOpacity="0.25"
                      stroke="#F28C28"
                      strokeWidth="2.5"
                    />
                    {[
                      [150, 42],
                      [220, 88],
                      [190, 150],
                      [108, 150],
                      [80, 88],
                    ].map(([x, y], i) => (
                      <circle key={i} cx={x} cy={y} r="4" fill="#F28C28" />
                    ))}
                  </svg>
                </div>

                <div className="flex justify-between text-[9px] font-medium text-[#1B2A4A]/50">
                  <span>Technical Skills</span>
                  <span>Communication</span>
                  <span>Problem Solving</span>
                </div>
              </div>

              {/* Next Step */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#F28C28]/20 bg-[#FCEBD5] p-4">
                <div className="flex items-center gap-2">
                  <FiTarget className="text-xl text-[#F28C28]" />
                  <h5 className="text-xs font-bold text-[#1B2A4A]">
                    Your Next Step
                  </h5>
                </div>

                <div className="relative z-10 mt-6">
                  <p className="max-w-[180px] text-base font-extrabold leading-snug text-[#1B2A4A]">
                    Complete a Technical Interview Practice
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#F28C28] px-4 py-2 text-[10px] font-bold text-white">
                    Start Practice <FiArrowRight />
                  </div>
                </div>

                <div className="pointer-events-none absolute -bottom-5 -right-4 rotate-[-12deg] text-[110px] text-[#1B2A4A]/10">
                  <FiVideo />
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[10px] text-[#1B2A4A]/50">
              <FiCheckCircle className="text-[#F28C28]" />
              Your interview preparation journey is on track.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default DashboardPreview;
