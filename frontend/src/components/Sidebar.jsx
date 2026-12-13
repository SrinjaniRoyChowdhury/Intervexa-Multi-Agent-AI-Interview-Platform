import { AnimatePresence, motion } from "motion/react";
import {
  FiFileText,
  FiLogOut,
  FiMap,
  FiPlus,
  FiSidebar,
  FiStar,
} from "react-icons/fi";
import { SiRobotframework } from "react-icons/si";
import { GiTwoCoins } from "react-icons/gi";
import { BsFillPlusCircleFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  {
    icon: <FiFileText size={15} />,
    label: "Resume Builder",
    path: "/resume",
  },
  {
    icon: <FiStar size={15} />,
    label: "Resume Scorer",
    path: "/scorer",
  },
  {
    icon: <FiMap size={15} />,
    label: "Roadmap Builder",
    path: "/roadmap",
  },
];

function Sidebar({
  user,
  onNewInterview,
  onLogout,
  sidebarOpen,
  setSidebarOpen,
  mobileSidebarOpen,
  setMobileSidebarOpen,
}) {
  const navigate = useNavigate();

  const avatar = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const handleNavigation = (path) => {
    navigate(path);
    setMobileSidebarOpen(false);
  };

  const inner = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className={`px-3 h-[52px] border-b border-[#1B2A4A]/10 shrink-0 flex items-center ${
          sidebarOpen ? "justify-between" : "justify-center"
        }`}
      >
        {sidebarOpen && (
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1B2A4A] shadow-[0_4px_14px_rgba(0,0,0,0.25)] shrink-0">
              <SiRobotframework className="text-[#F28C28]" size={19} />
            </div>

            <motion.span
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className="text-sm font-extrabold tracking-tight text-[#1B2A4A] whitespace-nowrap"
            >
              Intervexa
            </motion.span>
          </div>
        )}

        <div className="flex items-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex text-black/30 hover:text-[#1B2A4A] transition-colors shrink-0 cursor-pointer"
          >
            <FiSidebar size={15} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden text-[#1B2A4A]/50 hover:text-[#F28C28] transition-colors shrink-0 cursor-pointer"
          >
            <FiSidebar size={15} />
          </motion.button>
        </div>
      </div>

      {/* Create Interview */}
      <div className="px-2.5 pt-3 pb-1.5 shrink-0">
        <motion.button
          onClick={onNewInterview}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full flex items-center gap-2 bg-[#F28C28] text-white font-semibold rounded-lg py-2 transition-all shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:bg-[#e67e1c] cursor-pointer ${
            sidebarOpen ? "px-2.5" : "justify-center px-0"
          }`}
        >
          <FiPlus size={14} className="shrink-0" />

          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.13 }}
                className="text-xs whitespace-nowrap"
              >
                Create Interview
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Agents */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.13 }}
            className="px-3 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-widest text-black/30"
          >
            Agents
          </motion.p>
        )}
      </AnimatePresence>

      <nav className="flex flex-col gap-0.5 px-2.5 flex-1">
        {NAV_ITEMS.map((nav) => (
          <motion.button
            key={nav.path}
            onClick={() => handleNavigation(nav.path)}
            whileHover={{ x: sidebarOpen ? 3 : 0 }}
            transition={{ duration: 0.13 }}
            className={`flex items-center gap-2.5 rounded-lg py-2 transition-all text-xs font-medium text-black/45 hover:text-[#1B2A4A] hover:bg-black/5 cursor-pointer ${
              sidebarOpen ? "px-2.5" : "justify-center px-0"
            }`}
          >
            <span className="shrink-0">{nav.icon}</span>

            {sidebarOpen && (
              <span className="whitespace-nowrap">{nav.label}</span>
            )}
          </motion.button>
        ))}
      </nav>

      {/* Coins and Profile */}
      <div className="border-t border-black/8 p-2.5 shrink-0">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.33 }}
              onClick={() => navigate("/pricing")}
              className="group flex cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-white/10 bg-[#1B2A4A] backdrop-blur-2xl px-2.5 py-1.5 mb-2.5 transition-all hover:border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-1.5">
                <GiTwoCoins size={18} className="text-yellow-500 shrink-0" />

                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-wider text-white/40 font-medium">
                    Interview Coins
                  </span>

                  <span className="text-xs font-bold text-white">
                    {user?.interviewCoin ?? 0}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <BsFillPlusCircleFill
                  size={16}
                  className="text-white/70 transition-transform duration-200 group-hover:scale-110"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* User Avatar */}
        <div
          className={`flex items-center gap-2 ${
            sidebarOpen ? "" : "justify-center"
          }`}
        >
          <div className="w-7 h-7 rounded-full bg-[#1B2A4A] flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-[10px]">{avatar}</span>
          </div>

          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[#0A0A0A] text-[14px] font-semibold truncate">
                  {user?.name ?? "User"}
                </p>
                <p className="text-black/35 text-[11px] truncate">
                  {user?.email ?? "user@email.com"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                onClick={onLogout}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.5 }}
                className="text-black/30 hover:text-[#1B2A4A] transition-colors ml-auto"
              >
                <FiLogOut size={13} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 72 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex fixed top-0 left-0 h-screen bg-[#EBD5B3] border-r border-[#1B2A4A]/10 flex-col z-40 overflow-hidden"
      >
        {inner}
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div 
          initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
          onClick={()=>setMobileSidebarOpen(false)}
          className='fixed inset-0 bg-black/30 z-40 md:hidden backdrop-blur-sm'/>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden fixed top-0 left-0 h-screen w-[260px] bg-[#EBD5B3] border-r border-[#1B2A4A]/10 flex flex-col z-50 overflow-hidden"
            >
              {inner}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
