import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import maleVideo from "../../assets/male-ai.mp4";
import femaleVideo from "../../assets/female-ai.mp4";
import { FiArrowRight, FiCamera, FiCameraOff, FiClock, FiCode, FiMessageSquare, FiMic, FiMicOff } from "react-icons/fi";
import CodeEditor from "./CodeEditor.jsx";
import Timer from "./Timer.jsx";
import { submitAnswer } from "../../apis/interview.api.js";
import { useNavigate } from "react-router-dom";

function Step2interview({ interviewData, user }) {
  const navigate = useNavigate();
  // state
  const [question, setQuestion] = useState(interviewData?.question || {});
  const [currentIndex, setCurrentIndex] = useState(
    interviewData?.currentQuestion || 0,
  );
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(interviewData?.question?.timer || 60);
  const [timerActive, setTimerActive] = useState(true); //paused once the answer is submitted

  // UI toggles
  const [micOn, setMicOn] = useState(true); //user's manual preference - only changed by the mic button
  const [cameraOn, setCameraOn] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);

  // Speech
  const [isAIPlaying, seIsAIPlaying] = useState(false);
  const [subtitle, setSubtitle] = useState("");
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [voiceGender, setVoiceGender] = useState("female");
  const [introSpoken, setIntroSpoken] = useState(false);

  // Refs
  const aiVideoRef = useRef(null);
  const userVideoRef = useRef(null);
  const recognitionRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    },
    [],
  );

  const videoSource = voiceGender === "female" ? femaleVideo : maleVideo;
  const progress = interviewData?.totalQuestions
    ? ((currentIndex + 1) / interviewData.totalQuestions) * 100
    : 0;
  const showMicon = micOn && !isAIPlaying;

  // Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return undefined;

    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (e) => {
      const t = e.results[e.results.length - 1][0].transcript;

      setAnswer((prev) => `${prev}${prev.trim() ? " " : ""}${t}`);
    };
    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        alert("Microphone access is required for speech answers.");
      }
    };
    recognitionRef.current = rec;
    try {
      rec.start();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        alert("Could not start speech recognition.");
      }
    }
    return () => {
      try {
        rec.stop();
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          alert("Could not stop speech recognition.");
        }
      }
      recognitionRef.current = null;
    };
  }, []);

  const startMic = useCallback(() => {
    try {
      recognitionRef.current?.start();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        alert("Could not start speech recognition.");
      }
    }
  }, []);

  const stopMic = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch (error) {
      if (error.name !== "InvalidStateError") {
        alert("Could not stop speech recognition.");
      }
    }
  }, []);

  const toggleMic = () => {
    if (micOn) {
      stopMic();
    } else {
      startMic();
    }
    setMicOn(!micOn);
  };

  const toggleCamera = async () => {
    if (cameraOn) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      setCameraOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        streamRef.current = stream;
        setCameraOn(true);
        setTimeout(() => {
          if (userVideoRef.current) userVideoRef.current.srcObject = stream;
        }, 100);
      } catch (error) {
        setCameraOn(false);
        alert(error.message || "Could not access your camera.");
      }
    }
  };

  const handleSubmitCode = (code) => {
    setAnswer((prev) => {
      const separator = prev.trim() ? "\n\n--- Code ---\n" : "--- Code ---\n";
      return prev + separator + code;
    });
    setCodeOpen(false);
  };

  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return undefined;
    const timerId = setInterval(() => setTimeLeft((remaining) => remaining - 1), 1000);
    return () => clearInterval(timerId);
  }, [timeLeft, timerActive]);

  useEffect(() => {
    const loadVoices = () => {
      if (!window.speechSynthesis) return;
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const female = voices.find((voice) => /zira|samantha|female/i.test(voice.name));
      const male = voices.find((voice) => /david|mark|male/i.test(voice.name));
      if (female) {
        setSelectedVoice(female);
        setVoiceGender("female");
      } else if (male) {
        setSelectedVoice(male);
        setVoiceGender("male");
      } else {
        setSelectedVoice(voices[0]);
        setVoiceGender("female");
      }
    };
    if (!window.speechSynthesis) return undefined;
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakText = useCallback(
    (text) =>
      new Promise((resolve) => {
        if (!window.speechSynthesis || !selectedVoice || !text?.trim()) {
          resolve();
          return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(
          text.replace(/,/g, ", ... ").replace(/\./g, ". ..."),
        );
        utterance.voice = selectedVoice;
        utterance.rate = 1.05;
        utterance.pitch = 1;
        utterance.onstart = () => {
          seIsAIPlaying(true);
          stopMic();
          aiVideoRef.current?.play().catch(() => {});
        };
        utterance.onend = () => {
          aiVideoRef.current?.pause();
          seIsAIPlaying(false);
          if (micOn) startMic();
          setSubtitle("");
          resolve();
        };
        utterance.onerror = () => {
          aiVideoRef.current?.pause();
          seIsAIPlaying(false);
          if (micOn) startMic();
          setSubtitle("");
          resolve();
        };
        setSubtitle(text);
        window.speechSynthesis.speak(utterance);
      }),
    [micOn, selectedVoice, startMic, stopMic],
  );

  useEffect(() => {
    if (!selectedVoice || introSpoken) return undefined;
    let cancelled = false;
    const introTimer = setTimeout(async () => {
      await speakText(
        `Welcome ${user?.name?.split(" ")[0] || "there"}! Let's begin your interview.`,
      );
      if (!cancelled) setIntroSpoken(true);
    }, 1200);
    return () => {
      cancelled = true;
      clearTimeout(introTimer);
    };
  }, [introSpoken, selectedVoice, speakText, user?.name]);

  useEffect(() => {
    if (!selectedVoice || !introSpoken || !question.question) return undefined;
    let cancelled = false;
    const questionTimer = setTimeout(() => {
      if (!cancelled) speakText(question.question);
    }, 900);
    return () => {
      cancelled = true;
      clearTimeout(questionTimer);
    };
  }, [introSpoken, question, selectedVoice, speakText]);

  const processAnswer = useCallback(
    async (answerText, timedOut = false) => {
      setLoading(true);
      setTimerActive(false);
      try {
        if (timedOut) {
          await speakText("Time is up. Submitting your answer now.");
        }
        const response = await submitAnswer({
          interviewId: interviewData.interviewId,
          answer: answerText,
        });
        if (!response?.success) {
          alert(response?.message || "Could not submit your answer. Please try again.");
          if (timedOut) setTimeLeft(question.timer || 60);
          setTimerActive(true);
          return;
        }

        if (response.completed) {
          setFeedback(response.feedback || null);
          await speakText(
            response.feedback?.feedback ||
              "Great job! Your interview is complete. Preparing your report now.",
          );
          navigate(`/interview/${interviewData.interviewId}/report`);
          return;
        }

        if (!response.question) {
          throw new Error("The next interview question was not returned.");
        }

        setFeedback(response.feedback || null);
        await speakText(
          response.feedback?.feedback ||
            "Noted your answer. Let's move to the next question.",
        );
        setQuestion(response.question);
        setCurrentIndex(response.currentQuestion);
        setTimeLeft(response.question.timer || 60);
        setAnswer("");
        setFeedback(null);
        setTimerActive(true);
      } catch (error) {
        alert(
          error.response?.data?.message ||
            error.message ||
            "Could not submit your answer.",
        );
        if (timedOut) setTimeLeft(question.timer || 60);
        setTimerActive(true);
      } finally {
        setLoading(false);
      }
    },
    [interviewData.interviewId, navigate, question.timer, speakText],
  );

  useEffect(() => {
    if (timeLeft > 0 || !timerActive || loading) return;
    const autoSubmitTimer = setTimeout(() => {
      processAnswer(answer.trim() || "No answer provided. Time over.", true);
    }, 0);
    return () => clearTimeout(autoSubmitTimer);
  }, [answer, loading, processAnswer, timeLeft, timerActive]);

  const submit = () => {
    if (!answer.trim() || loading) return;
    processAnswer(answer);
  };

  return (
    <div className="min-h-screen bg-[#EBD5B3] flex items-center justify-center p-3 sm:p-5">

      {codeOpen && (
        <CodeEditor
          onClose={() => setCodeOpen(false)}
          onSubmit={handleSubmitCode}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl bg-[#0E1016] border border-white/10 rounded-2xl sm:rounded-[24px] overflow-hidden shadow-[0_0_60px_rgba(255,355,255,.03)] grid lg:grid-cols-[36%_64%]"
      >
        {/* LEFT SECTION */}
        <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-white/8 p-4 sm:p-5 gap-3">
          {/* AI Video */}
          <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
            <video
              src={videoSource}
              ref={aiVideoRef}
              muted
              playsInline
              preload="auto"
              loop
              className="w-full h-full object-cover"
            />
            {isAIPlaying && (
              <div className="absolute bottom-2 left-2 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1">
                <div className="flex gap-0.5 items-end h-3">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="w-0.5 bg-white rounded-full"
                      animate={{ height: ["4px", "12px", "4px"] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-white/80">AI Speaking</span>
              </div>
            )}
          </div>

          <div className="min-h-[52px] flex items-center">
            <AnimatePresence>
              {subtitle && 
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full rounded-xl bg-white/5 border border-white/8 px-3 py-2"
                >
                  <p className="text-xs text-white/65 leading-relaxed text-center">
                    {subtitle}
                  </p>
                </motion.div>
              }
            </AnimatePresence>
          </div>

          <div className="relative rounded-xl overflow-hidden bg-[#17181E] border border-white/8 aspect-video flex items-center justify-center">
            {cameraOn ? (
              <>
                <video
                  ref={userVideoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-x-[-1]"
                />
                <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5">
                  <span className="text-[10px] text-white/70">You</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase() || "Y"}
                  </span>
                </div>
                <span className="text-xs text-white/35">
                  {user?.name?.split(" ")[0] || "You"}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-1.5 pt-1">
            <div className="flex items-center justify-center gap-1">
              <motion.button
                onClick={toggleMic}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                  showMicon
                    ? "bg-white/10 border-white/15 text-white"
                    : "bg-red-500/20 border-red-500/30 text-red-400"
                }`}
              >
                {showMicon ? <FiMic size={15} /> : <FiMicOff size={15} />}
              </motion.button>

              <motion.button
                onClick={toggleCamera}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${cameraOn ? "bg-white border-white/15 text-white" : "bg-white/5 border-white/10 text-white/45 hover:text-white/70"}`}
              >
                {cameraOn ? <FiCamera size={15} /> : <FiCameraOff size={15} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                onClick={() => setCodeOpen(true)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${cameraOn ? "bg-white border-white/15 text-white" : "bg-white/5 border-white/10 text-white/45 hover:text-white/70"}`}
              >
                <FiCode size={15} />
              </motion.button>
            </div>
            <div className="min-h-[14px] flex items-center justify-center">
              {micOn && isAIPlaying && (
                <span className="text-[10px] text-red-400/80">
                  Mic paused - AI is speaking
                </span>
              )}
            </div>

            <span className="text-[10px] text-white/35 text-center">
              Coding questions? Use{" "}
              <FiCode size={9} className="inline -mt-0.5" />
              to write &amp; add code
            </span>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className='flex flex-col p-4 sm:p-6'>
          <div className='flex items-start justify-between mb-4'>
            <div>
              <h2 className='text-base sm:text-lg font-semibold text-white'>
                AI Interview
              </h2>
              <div className='flex items-center gap-2 text-zinc-500 text-xs mt-0.5'>
                <FiClock size={11} />
                <span>{question.difficulty}</span>
              </div>
            </div>
            
            <div className='flex flex-col items-end gap-1.5 min-w-[110px]'>
              <Timer timeLeft={timeLeft} totalTime={question.timer || 60} />
            </div>
          </div>

          {/* Question card */}
          <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='relative overflow-hidden rounded-xl bg-[#17181E] border border-white/8 p-4 sm:p-5 mb-4'>
            <div className='absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent pointer-events-none' />
            <div className='relative flex items-center gap-2.5 mb-3'>
              <div className='w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center shrink-0'>
                <FiMessageSquare size={14} />
              </div>
              <p className='text-xs text-zinc-500'>Question {currentIndex+1}</p>
            </div>
            <p className='relative text-white text-sm sm:text-base leading-7'>{question.question}</p>
          </motion.div>
          <div className="mb-3">
            <div className='flex justify-between text-[10px] text-white/35 mb-1'>
              <span>Progress</span>
              <span>{currentIndex+1}/{interviewData.totalQuestions}</span>
            </div>
            <div className='w-full h-1 rounded-full bg-white/10 overflow-hidden'>
              <div className='h-full bg-white rounded-full transition-all duration-500' style={{width: `${progress}`}}/>
            </div>
          </div>

          <div className='flex-1 flex flex-col min-h-0'>
            <label className='text-xs font-medium text-zinc-400 mb-1.5'>
              Your Answer
            </label>
            <textarea 
            onChange={(e)=>setAnswer(e.target.value)}
            value={answer}
            rows={5}
            onKeyDown={(e)=>{if(e.ctrlKey && e.key === "Enter") submit()}}
            placeholder='Write your answer here... or speak if mic is on'
            className='flex-1 w-full rounded-xl bg-[#17181E] border border-white/8 p-4 text-sm text-white outline-none resize-none focus:border-white/25 transition placeholder-white/20'/>
          </div>

          <div className='mt-3 min-h-[0px]'>
            <AnimatePresence>
              {feedback && (
                <motion.div 
                initial={{ opacity: 0, y:6 }}
                animate={{ opacity: 1, y: 0}}
                exit={{ opacity: 0, y: 6}}
                className='rounded-xl border border-green-500/20 bg-green-500/5 p-4 max-h-40 overflow-y-auto'>
                  <p className='text-xs uppercase tracking-widest text-green-400 mb-2'>AI Feedback</p>
                  <p className='text-sm text-zinc-300 leading-6'>{feedback.feedback}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className='flex items-center justify-between mt-4 pt-3 border-t border-white/8'>
            <span className='text-xs text-zinc-600 hidden sm:block'>
              Press{" "}
              <span className='mx-1 rounded bg-white/10 px-1.5 py-0.5 text-white text-[10px]'>Ctrl+Enter</span>to Submit
            </span>
            <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={submit}
            disabled={loading || !answer.trim()}
            className='ml-auto h-10 min-w-[150px] justify-center px-5 rounded-xl bg-white text-black text-sm font-semibold flex items-center gap-2 disabled:opacity-40 transition'
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                  Submiting...
                </>
                ) :(
                  <>submit Answer <FiArrowRight size={15} /> </>
                )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Step2interview;
