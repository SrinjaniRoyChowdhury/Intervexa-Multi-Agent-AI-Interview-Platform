import { useState } from "react"
import ResumeForm from "../components/resume/ResumeForm.jsx"
import initialData from "../components/resume/initialData.js"
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import PreviewResume from "../components/resume/PreviewResume.jsx";

const STEPS = [
  { step: 1, title: "Personal Information", subtitle: "Your basic contact details" },
  { step: 2, title: "Professional Summary", subtitle: "A quick intro about yourself" },
  { step: 3, title: "Skills", subtitle: "Your technical skills" },
  { step: 4, title: "Work Experience", subtitle: "Your past jobs & internships" },
  { step: 5, title: "Projects", subtitle: "Projects you have built" },
  { step: 6, title: "Education", subtitle: "Your academic bckground" },
];

const TOTAL_STEPS = STEPS.length;

function ResumeBuilder({ user , setUser }) {
    const [currentStep,setCurrentStep] = useState(2)
    const [data,setData]= useState(initialData)
    const [showPreview, setShowPreview] = useState()
    const navigate = useNavigate()
    const progressPct = ((currentStep)/(TOTAL_STEPS)) * 100
    const activeStep = STEPS.find((s)=>s.step === currentStep)
    const goPrev = () => {
      if(currentStep > 1) {
        setCurrentStep(currentStep-1)
      }
    }
    const goNext = () => {
      if(currentStep < TOTAL_STEPS) {
        setCurrentStep(currentStep+1)
      }
    }
    const isLastStep = currentStep === STEPS.length

    if(showPreview) {
      return <PreviewResume data={data} user={user} setUser={setUser} onBack={()=>setShowPreview(false)} />
    }
  return (
    <div className='min-h-screen bg-[#EBD5B3] text-[#0A0A0A] flex flex-col'>
      <motion.nav
      initial={{ opacity: 0, y: -60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="sticky top-0 z-20 border-b border-black/8 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-3 sm:px-5">
        <div
          onClick={() => navigate("/dashboard")}
          className="flex cursor-pointer items-center gap-1.5"
        >
          <span className="text-sm font-extrabold sm:text-base text-[#1B2A4A]">
            Intervexa
          </span>
          <span className="hidden rounded bg-black/8 px-1.5 py-0.5 text-[10px] text-black/50 sm:block">
            Resume Builder
          </span>
        </div>

        <button 
        onClick={()=>setShowPreview(true)}
        className='flex h-8 items-center justify-center rounded-lg border border-black/15 text-black/60 transition
         px-2 hover:border-[#0A0A0A]'>
          <FiEye size={13} />
         </button>

      </div>
    </motion.nav>

    {/* main container */}

    <div className='flex-1 px-3 py-4 sm:px-6 sm:py-8'>
      <div className='mx-auto w-full max-w-2xl'>
        <div className='mb-4'>
          <div className='flex items-center justify-between mb-1.5'>
            <p className='text-[10px] text-black/40 font-medium'>
            STEP {currentStep} OF {TOTAL_STEPS}
            </p>

            <p className='hidden text-[10px] text-black/40 sm:block'>
              {Math.round(progressPct)}% complete
            </p>
          </div>

          <div className='w-full h-1 bg-black/8 rounded-full overflow-hidden'>
            <div className='h-full bg-[#0A0A0A] rounded-full transition-all duration-300' style={{width: `${progressPct}%`}} />
          </div>

          <div className='mt-3'>
            <h2 className='text-xl font-bold sm:text-2xl'>
              {activeStep.title}
            </h2>
            <p className='mt-1 text-xs text-black/45 sm:text-sm'>{activeStep.subtitle}</p>
          </div>
        </div>

        <div className='border-t border-black/8 mb-4'/>
        <ResumeForm step={currentStep} data={data} setData={setData} />

        <div className='border-t border-black/8 mb-4 mt-6' />

        {/* Navigation buttons */}
        <div className='flex items-center justify-between'>
          <button 
          onClick={goPrev}
          disabled={currentStep === 1}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-all
            ${currentStep === 1 
              ? "bg-[#1B2A4A] text-white border border-[#1B2A4A]  cursor-not-allowed"
              : "bg-[#132448] text-white hover:border-black/40 hover:bg-[#263B63]"
            }`}>
              {/* flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#1B2A4A] text-white border border-[#1B2A4A] rounded-xl text-xs font-semibold hover:bg-[#263B63] hover:shadow-md active:scale-[0.98] transition-all duration-200 */}
              <FiArrowLeft />
              <span className='hidden sm:block'>Preview</span>
            </button>

            <div className='flex items-center gap-1.5'>
              {STEPS.map((s)=>(
                <button key={s.step} 
                onClick={()=>setCurrentStep(s.step)}
                className={`rounded-full transition-all ${s.step === currentStep
                  ? "w-1.5 h-1.5 bg-black/35"
                  : "w-1.5 h-1.5 bg-black/12"
                }`} />
              ))}
            </div>
            {isLastStep ? (
              <button onClick={()=>setShowPreview(true)} className='flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#F28C28] text-white border border-[#1B2A4A] rounded-lg text-xs font-semibold hover:bg-[#da7613] hover:shadow-md active:scale-[0.98] transition-all backdrop-blur-2xl'>
                <FiEye size={13} />
                <span className='hidden sm:block'>Preview Resume</span>
              </button>
            ) : (
              <button 
              onClick={goNext} 
              className='flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#1B2A4A] text-white border border-[#1B2A4A] rounded-lg text-xs font-semibold hover:bg-[#263B63] hover:shadow-md active:scale-[0.98] transition-all backdrop-blur-2xl'>
                <span className='hidden sm:block'>Next</span>
                <FiArrowRight size={15} />
              </button>
            )}
        </div>
      </div>
    </div>
    </div>
  )
}

export default ResumeBuilder
