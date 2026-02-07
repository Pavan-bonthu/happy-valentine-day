import { useMemo } from "react";

const Confetti = () => {
  const pieces = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: ['valentine-rose', 'valentine-pink', 'valentine-gold', 'valentine-deep'][Math.floor(Math.random() * 4)],
      size: 6 + Math.random() * 10,
      emoji: ['💕', '❤️', '💖', '✨', '💗', '🌹'][Math.floor(Math.random() * 6)],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            fontSize: `${piece.size}px`,
          }}
        >
          {piece.emoji}
        </div>
      ))}
    </div>
  );
};

export default Confetti;
