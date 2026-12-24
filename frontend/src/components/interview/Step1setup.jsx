import { useState } from "react";
import { motion } from "motion/react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiCheckCircle,
  FiUploadCloud,
  FiFileText,
  FiX,
  FiZap,
  FiLoader,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { setResume } from "../../redux/resumeSlice.js";
import { startInterview } from "../../apis/interview.api.js";

import api from "../../utils/axios.js";
import { deductCoins } from "../../apis/user.api.js";

function Step1setup({ user, setUser }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [targetRole, setTargetRole] = useState("Backend Developer");
  const [interviewType, setInterviewType] = useState("Technical");

  const { resume } = useSelector((state) => state.resume);

  const [useResume, setUseResume] = useState(!!resume);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [interviewStart, setInterviewStart] = useState(false);

  // Resume upload
  const uploadResume = async () => {
    if (!file) {
      alert("Please select a PDF resume.");
      return;
    }

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Only PDF files are supported.");
      return;
    }

    try {
      setUploading(true);
      // Deduct coins for resume processing.
      const coinResponse = await deductCoins({
        coins: 10,
        action: "resume-scorer",
      });

      setUser((prev) => ({
        ...prev,
        interviewCoin: coinResponse?.interviewCoin,
      }));
      const formData = new FormData();
      formData.append("resume", file);

      const response = await api.post("/api/resume/upload", formData);

      // Save parsed resume in Redux.
      dispatch(setResume(response?.data?.data));

      alert("Resume uploaded successfully!");
    } catch (error) {
      if (error.response?.status === 403) {
        alert("Not enough Interview Coins.");
      } else {
        alert(
          error.response?.data?.message ||
            error.message ||
            "Resume upload failed.",
        );
      }
    } finally {
      setUploading(false);
    }
  };

  // File selection
  const handleResumeUpload = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      alert("Please upload a PDF file only.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  // Remove selected/uploaded resume
  const removeResume = () => {
    setFile(null);
    dispatch(setResume(null));
    const input = document.getElementById("resumeUpload");
    if (input) input.value = "";
  };

  // Interview validation
  const canStartInterview =
    targetRole.trim().length > 0 &&
    (!useResume || !!resume) &&
    !uploading &&
    !interviewStart;

  // Start interview
  const start = async () => {
    setInterviewStart(true);
    try {
      const response = await startInterview({
        role: targetRole.trim(),
        type: interviewType,
        useResume,
        resume: useResume ? resume : null,
      });

      if (!response?.interviewId) {
        alert(response?.message || "Failed to start the interview.");
        return;
      }

      const coinResponse = await deductCoins({
        coins: 50,
        action: "start-interview",
      });

      setUser((prev) => ({
        ...prev,
        interviewCoin: coinResponse?.interviewCoin,
      }));

      navigate(`/interview/${response.interviewId}`);
    } catch (error) {
      if (error.response?.status === 403) {
        alert("Not enough Interview Coins.");
      } else {
        alert(
          error.response?.data?.message ||
            error.message ||
            "Failed to start the interview.",
        );
      }
    } finally {
      setInterviewStart(false);
    }
  }

  const benefits = [
    "Personalized AI Questions",
    "Resume Based Interview",
    "Detailed Performance Report",
    "Real Interview Experience",
  ];

  return (
    <div className="min-h-screen bg-[#EBD5B3] flex items-center justify-center text-[#1B2A4A] p-3 sm:p-5">
      {/* Background Decorations */}
      <div className="pointer-events-none fixed -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-white/30 blur-[100px]" />

      <div className="pointer-events-none fixed -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#F28C28]/15 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-[#1B2A4A]/10 bg-[#FFF9EF] shadow-[0_25px_80px_rgba(27,42,74,0.15)] sm:rounded-[24px] lg:grid-cols-[40%_60%]"
      >
        {/* LEFT SECTION */}
        <div className="flex flex-col border-b border-[#1B2A4A]/10 bg-[#1B2A4A] p-5 text-white sm:p-7 lg:border-b-0 lg:border-r lg:border-white/10">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80 transition-all hover:border-[#F28C28]/50 hover:bg-[#F28C28]/15 hover:text-white"
          >
            <FiArrowLeft size={12} />
            Back
          </button>

          {/* Welcome */}
          <div className="mt-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1 w-7 rounded-full bg-[#F28C28]" />

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#F28C28]">
                Interview Setup
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              Welcome back,
              <br />
              <span className="text-[#F28C28]">{user?.name || "Student"}!</span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">
              Practice realistic AI interviews, receive instant feedback, and
              improve before your next job interview.
            </p>
          </div>

          {/* Benefits */}
          <div className="mt-9 space-y-2 sm:space-y-3 mb-3">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.05] px-3 py-3.5 transition-colors hover:bg-white/10"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EBD5B3] text-[#1B2A4A]">
                  <FiCheck size={14} strokeWidth={3} />
                </div>

                <span className="text-xs font-medium text-white/85 sm:text-sm">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Bottom Info */}
          <div className="mt-3 rounded-xl border border-[#F28C28]/20 bg-[#F28C28]/10 p-4 lg:mt-auto">
            <div className="flex items-center gap-2">
              <FiZap className="text-[#F28C28]" />

              <span className="text-xs font-bold text-[#F28C28]">
                Your AI Interview Partner
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-white/50">
              Every practice session brings you one step closer to your dream
              job.
            </p>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex min-w-0 flex-col p-5 sm:p-7">
          {/* Header */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F28C28]" />

              <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#F28C28]">
                Step 01 / Interview Preferences
              </span>
            </div>

            <h2 className="text-lg font-extrabold text-[#1B2A4A] sm:text-xl">
              Start Interview
            </h2>

            <p className="mt-1 text-xs text-[#1B2A4A]/50 sm:text-sm">
              Configure your interview preferences.
            </p>
          </div>

          {/* Form Fields */}
          <div className="mt-5 flex-1 space-y-4">
            {/* Target Role */}
            <div>
              <label className="text-xs font-bold text-[#1B2A4A]">
                Target Role
              </label>

              <div className="relative mt-1.5">
                <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1B2A4A]/45" />

                <input
                  type="text"
                  placeholder="e.g. Backend Developer"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#1B2A4A]/10 bg-[#F5EBDD] py-3.5 pl-10 pr-4 text-sm font-medium text-[#41495c] outline-none transition-all focus:border-[#F28C28] focus:ring-2 focus:ring-[#F28C28]/10 placeholder:text-[#1B2A4A]/35"
                />
              </div>
            </div>

            {/* Interview Type */}
            <div>
              <label className="text-xs font-bold text-[#1B2A4A]">
                Interview Type
              </label>

              <div className="mt-1.5 flex rounded-xl border border-[#1B2A4A]/10 bg-[#F5EBDD] p-1">
                {["Technical", "HR"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInterviewType(type)}
                    className={`h-9 flex-1 rounded-lg text-xs font-medium transition-all sm:text-sm ${
                      interviewType === type
                        ? "bg-[#1B2A4A] text-white shadow-md"
                        : "text-[#1B2A4A]/55 hover:bg-[#EBD5B3]"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Resume Toggle */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#1B2A4A]/10 bg-[#F5EBDD] p-4">
              <div>
                <h2 className="text-sm font-medium text-[#1B2A4A]">
                  Use Resume
                </h2>

                <p className="mt-0.5 text-xs text-[#1B2A4A]/50">
                  AI will personalize questions using your resume.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={useResume}
                onClick={() => setUseResume((prev) => !prev)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  useResume ? "bg-[#F28C28]" : "bg-[#1B2A4A]/20"
                }`}
              >
                <motion.div
                  animate={{ x: useResume ? 22 : 2 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                  }}
                  className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-md"
                />
              </button>
            </div>

            {/* Resume Status */}
            {resume && useResume && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#F28C28]/30 bg-[#F28C28]/10 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F28C28] text-white">
                    <FiFileText size={15} />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-[#1B2A4A]">
                      Resume Selected
                    </h4>

                    <p className="mt-1 max-w-[200px] truncate text-[10px] text-[#1B2A4A]/55">
                      {file?.name || resume?.name || "Resume uploaded"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <FiCheckCircle className="shrink-0 text-lg text-[#F28C28]" />
                  <button
                    type="button"
                    onClick={removeResume}
                    className="rounded-full p-1.5 text-[#1B2A4A]/60 hover:bg-[#F28C28]/20 hover:text-[#1B2A4A]"
                    aria-label="Remove uploaded resume"
                  >
                    <FiX size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Upload Resume */}
            {useResume && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative"
              >
                <input
                  id="resumeUpload"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleResumeUpload}
                  className="hidden"
                />

                <label
                  htmlFor="resumeUpload"
                  className={`flex min-h-[125px] flex-col items-center justify-center rounded-xl border border-dashed border-[#1B2A4A]/20 bg-[#F5EBDD]/60 px-4 py-5 text-center transition-all ${
                    uploading
                      ? "cursor-not-allowed opacity-60"
                      : "cursor-pointer hover:border-[#F28C28] hover:bg-[#F28C28]/5"
                  }`}
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B2A4A] text-xl text-[#F28C28] shadow-lg">
                    <FiUploadCloud />
                  </div>

                  <h3 className="text-xs font-bold text-[#1B2A4A]">
                    {file
                      ? "Change Resume"
                      : resume
                        ? "Upload New Resume"
                        : "Upload Resume"}
                  </h3>

                  <p className="mt-1 max-w-full truncate text-[10px] text-[#1B2A4A]/45">
                    {file
                      ? file.name
                      : "Upload your resume to generate personalized interview questions"}
                  </p>
                </label>

                {/* Upload Selected PDF */}
                {file && (
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#F28C28]/10 p-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <FiFileText className="shrink-0 text-[#F28C28]" />

                      <span className="truncate text-[10px] font-medium text-[#1B2A4A]">
                        {file.name}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        const input = document.getElementById("resumeUpload");
                        if (input) input.value = "";
                      }}
                      className="shrink-0 rounded-full p-1.5 text-[#1B2A4A]/60 hover:bg-[#F28C28]/20 hover:text-[#1B2A4A]"
                      aria-label="Remove selected file"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                {file && (
                  <button
                    type="button"
                    onClick={uploadResume}
                    disabled={uploading}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2A4A] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#F28C28] hover:text-[#1B2A4A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {uploading ? (
                      <>
                        <FiLoader className="animate-spin" />
                        Uploading Resume...
                      </>
                    ) : (
                      <>
                        <FiUploadCloud />
                        Upload Resume
                      </>
                    )}
                  </button>
                )}
              </motion.div>
            )}
          </div>

          {/* Start Interview Button */}
          <motion.button
            type="button"
            onClick={start}
            disabled={!canStartInterview}
            whileHover={canStartInterview ? { scale: 1.015 } : {}}
            whileTap={canStartInterview ? { scale: 0.98 } : {}}
            className={`mt-5 flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-extrabold transition-all ${
              canStartInterview
                ? "cursor-pointer bg-[#F28C28] text-[#1B2A4A] shadow-lg shadow-[#F28C28]/20 hover:bg-[#1B2A4A] hover:text-white"
                : "cursor-not-allowed bg-[#1B2A4A]/20 text-[#1B2A4A]/40 shadow-none"
            }`}
          >
            {interviewStart ? (
              <>
                <FiLoader className="animate-spin" />
                Starting Interview...
              </>
            ) : (
              <>
                Start Interview
                <FiArrowRight size={17} />
              </>
            )}
          </motion.button>

          <p className="mt-3 text-center text-[10px] text-[#1B2A4A]/40">
            Powered by Intervexa AI Agents
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Step1setup;
