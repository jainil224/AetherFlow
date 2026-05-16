import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function App() {
  const [isReversing, setIsReversing] = useState(false);
  const forwardVideoRef = useRef<HTMLVideoElement>(null);
  const reverseVideoRef = useRef<HTMLVideoElement>(null);

  // Video URLs
  const forwardUrl = "https://res.cloudinary.com/dsn0ks2hl/video/upload/f_auto,q_auto/upscaled-video_nfwuek";
  const reverseUrl = "https://res.cloudinary.com/dsn0ks2hl/video/upload/e_reverse,f_auto,q_auto/upscaled-video_nfwuek";

  const handleForwardEnd = () => {
    setIsReversing(true);
    if (reverseVideoRef.current) {
      reverseVideoRef.current.currentTime = 0;
      reverseVideoRef.current.play().catch(() => {});
    }
  };

  const handleReverseEnd = () => {
    setIsReversing(false);
    if (forwardVideoRef.current) {
      forwardVideoRef.current.currentTime = 0;
      forwardVideoRef.current.play().catch(() => {});
    }
  };

  return (
    <main className="relative h-screen w-full overflow-hidden bg-black text-white font-sans">
      
      {/* LAYER 1: CONTENT (Typography) */}
      <div className="absolute inset-0 z-10 mx-auto h-full w-full max-w-[1920px] px-6 md:px-[8%] flex flex-col justify-start pt-[25%] md:pt-[12%] items-center md:items-start pointer-events-none">
        <div className="flex flex-col items-center md:items-start gap-4 md:gap-6 max-w-[700px] text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col gap-2"
          >
            <span className="text-base md:text-[20px] font-normal tracking-tight text-white/60">
              Lets Create Something
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[96px] font-extrabold italic tracking-[-2px] md:tracking-[-4px] leading-[0.9] md:leading-[0.85] text-white">
              That Matters
            </h1>
          </motion.div>
 
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="max-w-[320px] md:max-w-[500px]"
          >
            <p className="text-lg md:text-[22px] font-normal leading-tight text-white/50">
              We've built AI for good, for growth, and for the greater impact. 
              What will we build with you?
            </p>
          </motion.div>
        </div>
      </div>

      {/* LAYER 2: VIDEO MASK (VISUAL DEPTH) */}
      <div className="absolute inset-0 z-20 pointer-events-none mix-blend-screen h-full w-full overflow-hidden flex items-center justify-center md:justify-end">
        <div className="relative w-full md:w-[80%] h-[50%] md:h-full flex items-center justify-center">
          
          {/* Forward Playing Video */}
          <video
            ref={forwardVideoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleForwardEnd}
            className={`absolute h-full md:h-[80%] w-full object-contain ${isReversing ? 'invisible' : 'visible'}`}
          >
            <source src={forwardUrl} type="video/mp4" />
          </video>

          {/* Reverse Playing Video (Cloudinary e_reverse) */}
          <video
            ref={reverseVideoRef}
            muted
            playsInline
            preload="auto"
            onEnded={handleReverseEnd}
            className={`absolute h-full md:h-[80%] w-full object-contain ${isReversing ? 'visible' : 'invisible'}`}
          >
            <source src={reverseUrl} type="video/mp4" />
          </video>
          
        </div>
      </div>

      {/* LAYER 3: INTERACTIVE CONTROLS */}
      <div className="relative z-30 mx-auto h-full w-full max-w-[1920px] px-6 md:px-[8%] flex flex-col justify-start pt-[25%] md:pt-[12%] items-center md:items-start pointer-events-none">
        <div className="mt-[320px] md:mt-[240px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-[40px] pointer-events-auto"
          >
            <button 
              id="start-project-btn"
              className="w-full md:w-auto px-10 h-[60px] rounded-full bg-gradient-to-r from-[#4F46FF] to-[#6D28FF] text-xl md:text-[22px] font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(79,70,255,0.4)] cursor-pointer"
            >
              Start a Project
            </button>

            <button 
              id="explore-work-btn"
              className="text-2xl md:text-[28px] font-normal text-white border-b-2 border-white/30 hover:border-white transition-all cursor-pointer pb-1"
            >
              Explore Our Work
            </button>
          </motion.div>
        </div>
      </div>

      {/* Edge Softening */}
      <div className="absolute bottom-0 left-0 w-full h-[15vh] md:h-[20vh] bg-gradient-to-t from-black to-transparent z-40 pointer-events-none" />
    </main>
  );
}


