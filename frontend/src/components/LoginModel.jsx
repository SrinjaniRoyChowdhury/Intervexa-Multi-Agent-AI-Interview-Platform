import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import api from "../utils/axios";

function LoginModel({ onClose, setUser }) {

    const handleGoogleAuth = async () => {
        try {
            const result = await signInWithPopup(auth, provider)
            const token = await result.user.getIdToken()

            const response = await api.post("/api/auth/login", {token})
            setUser(response?.data?.user)

            onClose()
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4">
      <div className="relative w-full max-w-sm bg-[#F28C28] border border-[#1B2A4A]/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(27,42,74,0.3)]">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F28C28]/20 via-transparent to-transparent pointer-events-none" />

        {/* Modal content */}
        <div className="relative p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
          >
            <FiX size={16} />
          </button>

          <h2 className="text-lg font-bold text-center mb-2 text-white">
            Sign In to{" "}
            <span className="font-extrabold text-lg tracking-tight text-[#1B2A4A]">
              Intervexa
            </span>
          </h2>
          <p className="text-white/45 text-center text-xs">
            Continue your AI interview journey
          </p>

          <div className="mt-7">
            <motion.button
            onClick={handleGoogleAuth}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/15 bg-white/70 backdrop-blur-md hover:bg-white/[0.50] shadow-inner transition-all"
            >
              <FcGoogle size={18} />
              <span className="text-black font-medium text-sm">
                Continue with Google
              </span>
            </motion.button>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-black/30 p-4 text-center">
          <p className="text-white/30 text-xs">
            Secure authentication by Firebase
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginModel;
