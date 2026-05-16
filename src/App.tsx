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
      <div className="absolute inset-0 z-10 mx-auto h-full w-full max-w-[1920px] px-[8%] flex flex-col justify-start pt-[12%] items-start pointer-events-none">
        <div className="flex flex-col items-start gap-6 max-w-[700px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col gap-2"
          >
            <span className="text-[20px] font-normal tracking-tight text-white/60">
              Lets Create Something
            </span>
            <h1 className="text-[96px] font-extrabold italic tracking-[-4px] leading-[0.85] text-white">
              That Matters
            </h1>
          </motion.div>
 
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="max-w-[500px]"
          >
            <p className="text-[22px] font-normal leading-tight text-white/50">
              We've built AI for good, for growth, and for the greater impact. 
              What will we build with you?
            </p>
          </motion.div>
        </div>
      </div>

      {/* LAYER 2: VIDEO MASK (VISUAL DEPTH) */}
      <div className="absolute inset-0 z-20 pointer-events-none mix-blend-screen h-full w-full overflow-hidden flex items-center justify-end">
        <div className="relative w-[80%] h-full flex items-center justify-center">
          
          {/* Forward Playing Video */}
          <video
            ref={forwardVideoRef}
            autoPlay
            muted
            playsInline
            onEnded={handleForwardEnd}
            className={`absolute h-[80%] w-full object-contain transition-opacity duration-300 ${isReversing ? 'opacity-0' : 'opacity-100'}`}
          >
            <source src={forwardUrl} type="video/mp4" />
          </video>

          {/* Reverse Playing Video (Cloudinary e_reverse) */}
          <video
            ref={reverseVideoRef}
            muted
            playsInline
            onEnded={handleReverseEnd}
            className={`absolute h-[80%] w-full object-contain transition-opacity duration-300 ${isReversing ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src={reverseUrl} type="video/mp4" />
          </video>
          
        </div>
      </div>

      {/* LAYER 3: INTERACTIVE CONTROLS */}
      <div className="relative z-30 mx-auto h-full w-full max-w-[1920px] px-[8%] flex flex-col justify-start pt-[12%] items-start pointer-events-none">
        <div className="mt-[240px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-[40px] pointer-events-auto"
          >
            <button 
              id="start-project-btn"
              className="px-8 h-[60px] rounded-full bg-gradient-to-r from-[#4F46FF] to-[#6D28FF] text-[22px] font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(79,70,255,0.4)] cursor-pointer"
            >
              Start a Project
            </button>

            <button 
              id="explore-work-btn"
              className="text-[28px] font-normal text-white border-b-2 border-white/30 hover:border-white transition-all cursor-pointer pb-1"
            >
              Explore Our Work
            </button>
          </motion.div>
        </div>
      </div>

      {/* Edge Softening */}
      <div className="absolute bottom-0 left-0 w-full h-[20vh] bg-gradient-to-t from-black to-transparent z-40 pointer-events-none" />
    </main>
  );
}


