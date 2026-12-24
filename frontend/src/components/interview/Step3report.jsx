
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiAward,
  FiCheck,
  FiTarget,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import DownloadBtn from "../resume/DownloadBtn";
import { useRef } from "react";

function Step3report({ report, user, setUser }) {
  const navigate = useNavigate();
  const reportRef = useRef(null);

  return (
    <div className="min-h-screen bg-[#EBD5B3] flex items-center justify-center md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl rounded-[24px] bg-[#FFF9EF] border border-[#1B2A4A]/10 overflow-hidden shadow-[0_20px_60px_rgba(27,42,74,0.12)]"
      >
        {/* Header */}
        <div className="border-b border-[#1B2A4A]/10 px-8 py-6 flex items-center justify-between">
          <div>
            <div
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center gap-2 text-white rounded-full border border-white/10 bg-[#1B2A4A] px-3 py-1.5 cursor-pointer hover:bg-[#F28C28] hover:text-[#1B2A4A] transition-all"
            >
              <FiArrowLeft size={14} />
              <span className="text-xs">Back</span>
            </div>

            <h1 className="text-2xl font-bold text-[#1B2A4A] mt-2">
              Interview Report
            </h1>

            <p className="text-xs text-[#1B2A4A]/55 mt-1.5">
              AI Generated Performance Analysis
            </p>

            <DownloadBtn
              docRef={reportRef}
              user={user}
              setUser={setUser}
            />
          </div>

          <div className="hidden md:flex items-center gap-2.5 rounded-2xl border border-[#F28C28]/30 bg-[#F28C28]/10 px-4 py-2.5">
            <FiAward className="text-[#F28C28]" size={16} />
            <span className="text-sm font-medium text-[#1B2A4A]">
              Completed
            </span>
          </div>
        </div>

        {/* Report Content */}
        <div className="p-5 sm:p-8" ref={reportRef}>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-5">

            <div className="rounded-2xl bg-[#1B2A4A] border border-white/10 p-6">
              <div className="w-10 h-10 rounded-xl bg-[#F28C28] text-[#1B2A4A] flex items-center justify-center">
                <FiTarget size={18} />
              </div>

              <p className="mt-5 text-[#EBD5B3]/65 text-xs">
                Overall Score
              </p>

              <h2 className="mt-2 text-4xl font-bold text-white">
                {report.overallScore}
                <span className="text-lg text-[#EBD5B3]/60">/100</span>
              </h2>
            </div>

            <div className="rounded-2xl bg-[#1B2A4A] border border-white/10 p-6">
              <div className="w-10 h-10 rounded-xl bg-[#F28C28] text-[#1B2A4A] flex items-center justify-center">
                <FiTrendingUp size={18} />
              </div>

              <p className="mt-5 text-[#EBD5B3]/65 text-xs">
                Questions
              </p>

              <h2 className="mt-2 text-4xl font-bold text-white">
                {report.questions.length}
              </h2>
            </div>

            <div className="rounded-2xl bg-[#1B2A4A] border border-white/10 p-6">
              <div className="w-10 h-10 rounded-xl bg-[#F28C28] text-[#1B2A4A] flex items-center justify-center">
                <FiAward size={18} />
              </div>

              <p className="mt-5 text-[#EBD5B3]/65 text-xs">
                Status
              </p>

              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                Completed
              </h2>
            </div>
          </div>

          {/* Interview Summary */}
          <div className="mt-6 rounded-2xl bg-[#1B2A4A] border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white">
              Interview Summary
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#EBD5B3]/75">
              {report.summary}
            </p>
          </div>

          {/* Strengths and Weaknesses */}
          <div className="grid lg:grid-cols-2 gap-5 mt-6">

            {/* Strengths */}
            <div className="rounded-2xl bg-[#1B2A4A] border border-[#F28C28]/25 p-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#F28C28] flex items-center justify-center">
                  <FiTrendingUp className="text-[#1B2A4A]" size={16} />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  Strengths
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                {report.strengths?.length > 0 ? (
                  report.strengths.map((s, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl bg-[#F28C28]/10 border border-[#F28C28]/15 p-3.5"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#F28C28] flex items-center justify-center flex-shrink-0 text-xs text-[#1B2A4A]">
                        <FiCheck size={16} />
                      </div>

                      <p className="text-sm text-[#EBD5B3] leading-6">
                        {s}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#EBD5B3]/60">
                    No strengths available.
                  </p>
                )}
              </div>
            </div>

            {/* Areas to Improve */}
            <div className="rounded-2xl bg-[#1B2A4A] border border-[#EBD5B3]/20 p-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBD5B3] flex items-center justify-center">
                  <FiX className="text-[#1B2A4A]" size={16} />
                </div>

                <h2 className="text-lg font-semibold text-white">
                  Areas to Improve
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                {report.weaknesses?.length > 0 ? (
                  report.weaknesses.map((s, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.05] border border-white/10 p-3.5"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#EBD5B3] flex items-center justify-center flex-shrink-0 text-xs text-[#1B2A4A] font-bold">
                        !
                      </div>

                      <p className="text-sm text-[#EBD5B3] leading-6">
                        {s}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#EBD5B3]/60">
                    No weaknesses found.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-6 rounded-2xl bg-[#1B2A4A] border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white">
              Recommendations
            </h3>

            <div className="mt-5 space-y-3">
              {report.recommendations?.length > 0 ? (
                report.recommendations.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#F28C28] text-[#1B2A4A] flex items-center justify-center font-semibold flex-shrink-0 text-sm">
                      {i + 1}
                    </div>

                    <p className="text-sm text-[#EBD5B3] leading-6">
                      {r}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-[#EBD5B3]/60 text-sm">
                  No recommendations available.
                </p>
              )}
            </div>
          </div>

          {/* Question Wise Analysis */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-[#1B2A4A] mb-5">
              Question Wise Analysis
            </h3>

            <div className="space-y-5">
              {report.questions?.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#1B2A4A] border border-white/10 p-5 sm:p-6"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#F28C28]">
                      Question {index + 1}
                    </span>

                    <h4 className="mt-2.5 text-base font-semibold text-white leading-7">
                      {item.questions}
                    </h4>
                  </div>

                  {/* User Answer */}
                  <div className="mt-6">
                    <p className="text-[11px] uppercase tracking-widest text-[#EBD5B3]/55">
                      Your Answer
                    </p>

                    <p className="mt-2.5 text-sm leading-6 text-[#EBD5B3]/80">
                      {item.userAnswer || "No answer submitted"}
                    </p>
                  </div>

                  {/* Scores */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6">
                    <div className="rounded-xl bg-white/[0.05] p-3.5">
                      <p className="text-xs text-[#EBD5B3]/55">
                        Score
                      </p>

                      <h5 className="mt-2 text-xl font-bold text-[#F28C28]">
                        {item.feedback?.score ?? 0}
                      </h5>
                    </div>

                    <div className="rounded-xl bg-white/[0.05] p-3.5">
                      <p className="text-xs text-[#EBD5B3]/55">
                        Clarity
                      </p>

                      <h5 className="mt-2 text-xl font-bold text-[#F28C28]">
                        {item.feedback?.clarity ?? 0}
                      </h5>
                    </div>

                    <div className="rounded-xl bg-white/[0.05] p-3.5">
                      <p className="text-xs text-[#EBD5B3]/55">
                        Relevance
                      </p>

                      <h5 className="mt-2 text-xl font-bold text-[#F28C28]">
                        {item.feedback?.relevance ?? 0}
                      </h5>
                    </div>

                    <div className="rounded-xl bg-white/[0.05] p-3.5">
                      <p className="text-xs text-[#EBD5B3]/55">
                        Communication
                      </p>

                      <h5 className="mt-2 text-xl font-bold text-[#F28C28]">
                        {item.feedback?.communication ?? 0}
                      </h5>
                    </div>
                  </div>

                  {/* AI Feedback */}
                  <div className="mt-6 rounded-xl border border-[#F28C28]/20 bg-[#F28C28]/10 p-4">
                    <p className="text-[11px] uppercase tracking-widest text-[#F28C28]">
                      AI Feedback
                    </p>

                    <p className="mt-2.5 text-sm leading-6 text-[#EBD5B3]">
                      {item.feedback?.feedback || "No feedback available."}
                    </p>
                  </div>

                  {/* Suggested Improvements */}
                  {item.feedback?.improvements?.length > 0 && (
                    <div className="mt-6">
                      <h5 className="text-sm font-semibold text-white">
                        Suggested Improvements
                      </h5>

                      <div className="mt-3.5 space-y-2.5">
                        {item.feedback.improvements.map((improvement, i) => (
                          <div
                            key={i}
                            className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5"
                          >
                            <p className="text-sm text-[#EBD5B3]">
                              — {improvement}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

export default Step3report;