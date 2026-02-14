import { useState, useCallback, useRef, useEffect } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import Confetti from "@/components/Confetti";
import valentineImage from "/public/WhatsApp Image 2026-02-14 at 7.52.35 PM.jpeg";

const LOVE_SONG_URL = "/public/love-song-telugu-koshalworldcom_RNXlN0X0.mp3";

const ValentinePage = () => {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [hasMovedNo, setHasMovedNo] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const moveCountRef = useRef(0);

  const moveNoButton = useCallback(() => {
    const buttonWidth = 159;
    const buttonHeight = 56;
    const padding = 20;
    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    const newX = padding + Math.random() * (maxX - padding);
    const newY = padding + Math.random() * (maxY - padding);

    setNoPosition({ x: newX, y: newY });
    setHasMovedNo(true);
    
    moveCountRef.current += 1;
    setYesScale(1 + moveCountRef.current * 0.08);
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
    setShowConfetti(true);

    // Play love song
    const audio = new Audio(LOVE_SONG_URL);
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Autoplay might be blocked
    });
    audioRef.current = audio;

    setTimeout(() => setShowConfetti(false), 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  if (accepted) {
    return (
      <div className="h-screen valentine-gradient flex flex-col items-center justify-center relative overflow-hidden px-4">
        {showConfetti && <Confetti />}
        <FloatingHearts />

        <div className="z-10 text-center animate-[scale-in_0.5s_ease-out]">
          <h1 className="text-4xl sm:text-6xl font-display text-primary mb-2 animate-pulse-heart">
            Yaaay! 🎉
          </h1>
          <p className="text-lg sm:text-xl font-body text-foreground mb-4 font-medium">
            I knew you'd say yes! ❤️
          </p>

          <div className="relative mx-auto mb-4 max-w-[280px] sm:max-w-xs">
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-valentine-rose via-valentine-pink to-valentine-gold opacity-60 blur-lg" />
            <img
              src={valentineImage}
              alt="Valentine couple"
              className="relative rounded-xl shadow-2xl w-full object-cover max-h-[40vh]"
            />
          </div>

          <p className="text-xl sm:text-2xl font-display text-primary mt-3">
            Happy Valentine's Day, My Love! 💕
          </p>
          <p className="text-sm sm:text-base font-body text-muted-foreground mt-1">
            You make every day feel like Valentine's Day 🌹
          </p>

          <div className="mt-3 flex items-center justify-center gap-2 text-muted-foreground">
            <span className="inline-block w-2 h-2 rounded-full bg-valentine-rose animate-pulse" />
            <span className="text-sm font-body">Playing our song...</span>
            <span className="text-lg">🎵</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen valentine-gradient flex flex-col items-center justify-center relative overflow-hidden px-4">
      <FloatingHearts />

      <div className="z-10 text-center" ref={containerRef}>
        {/* Big heart */}
        <div className="text-7xl sm:text-8xl mb-4 animate-pulse-heart select-none">
          💝
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display text-primary mb-2 leading-tight">
          Will You Be
        </h1>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display text-valentine-deep mb-6 leading-tight">
          My Valentine?
        </h1>

        <p className="text-sm sm:text-base font-body text-muted-foreground mb-8 max-w-md mx-auto">
          Every moment with you is a gift. I can't imagine spending this day with anyone else... 💕
        </p>

        {/* Buttons */}
        <div className="relative flex items-center justify-center gap-6 min-h-[120px]">
          <button
            onClick={handleYes}
            className="valentine-btn-yes z-10"
            style={{
              transform: `scale(${yesScale})`,
              transition: "transform 0.3s ease",
            }}
          >
            Yes! 💖
          </button>

          <button
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            className="valentine-btn-no"
            style={{
              position: hasMovedNo ? "fixed" : "relative",
              left: hasMovedNo ? `${noPosition.x}px` : undefined,
              top: hasMovedNo ? `${noPosition.y}px` : undefined,
              zIndex: 50,
              transition: "left 0.3s ease-out, top 0.3s ease-out",
            }}
          >
            No 😢
          </button>
        </div>

        {hasMovedNo && (
          <p className="text-sm font-body text-muted-foreground mt-8 animate-[fade-in_0.3s_ease-out]">
            Hehe... there's only one right answer! 😏
          </p>
        )}
      </div>
    </div>
  );
};

export default ValentinePage;
