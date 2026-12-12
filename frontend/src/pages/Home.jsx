import { motion } from "motion/react";
import { SiRobotframework } from "react-icons/si";
import { FaArrowRight } from "react-icons/fa";
import LoginModel from "../components/LoginModel";
import { useState } from "react";

function Home({ setUser }) {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <div className="bg-[#EBD5B3] text-[#0A0A0A] font-sans min-h-screen overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 h-[52px] flex items-center justify-between px-5 bg-[#EBD5B3]/70 backdrop-blur-xl border-b border-black/5"
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#1B2A4A] flex items-center justify-center shadow-[0_4px_14px_rgba)(0,0,0,0.18)]">
            <SiRobotframework size={19} color="#F28C28" />
          </div>
          <span className="text-[#1B2A4A] font-extrabold text-base tracking-tight">
            Intervexa
          </span>
        </div>

        <motion.button
        onClick={()=>setShowLogin(true)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="bg-[#F28C28]/80 backdrop-blur-2xl text-[#1B2A4A] font-semibold border border-white/10 rounded-md px-3 py-1.5 text-xs cursor-pointer transition-all hover:border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2"
        >
          Login <FaArrowRight />
        </motion.button>
      </motion.nav>

      {/* Main area */}
      <section className="relative pt-20 pb-14 overflow-hidden bg-[#ebd7b9]"></section>

      {showLogin&& <LoginModel onClose={()=>setShowLogin(false)} setUser={setUser} />}
    </div>
  );
}

export default Home;
