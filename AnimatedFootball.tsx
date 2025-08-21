import { useEffect, useState } from 'react';

export function AnimatedFootball() {
  const [footballs, setFootballs] = useState<{ id: number; x: number; y: number; rotation: number; speed: number }[]>([]);
  
  useEffect(() => {
    // Generate random footballs
    const newFootballs = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      speed: 15 + Math.random() * 25 // 15-40s animation duration
    }));
    setFootballs(newFootballs);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {footballs.map((football) => (
        <div
          key={football.id}
          className="absolute animate-float"
          style={{
            left: `${football.x}%`,
            top: `${football.y}%`,
            animation: `float ${football.speed}s ease-in-out infinite`,
            animationDelay: `${football.id * 0.5}s`
          }}
        >
          <div 
            className="text-4xl animate-spin-slow"
            style={{
              transform: `rotate(${football.rotation}deg)`,
              animation: `spin ${football.speed * 2}s linear infinite`
            }}
          >
            🏈
          </div>
        </div>
      ))}
      
      {/* Animated NFL Players */}
      <div className="absolute bottom-10 left-10 animate-bounce">
        <div className="text-6xl filter drop-shadow-lg">🏃‍♂️</div>
      </div>
      
      <div className="absolute top-20 right-20 animate-pulse">
        <div className="text-6xl filter drop-shadow-lg transform scale-x-[-1]">🤾‍♂️</div>
      </div>
      
      <div className="absolute bottom-20 right-10 animate-bounce" style={{ animationDelay: '0.5s' }}>
        <div className="text-6xl filter drop-shadow-lg">💪</div>
      </div>
      
      <div className="absolute top-1/2 left-5 animate-pulse" style={{ animationDelay: '1s' }}>
        <div className="text-5xl filter drop-shadow-lg">🏆</div>
      </div>
      
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(10px) translateX(-10px);
          }
          75% {
            transform: translateY(-10px) translateX(5px);
          }
        }
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}