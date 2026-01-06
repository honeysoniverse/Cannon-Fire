import { useEffect, useRef, useState } from "react";
import { gameConfig } from "./config/gameConfig";
import { GameController } from "./controllers/gameController";
import GameHeader from "./components/GameHeader";
import { GameCanvas } from "./components/GameCanvasComponents";
import GameControls from "./components/GameControls";

export default function CannonFire() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [targetsRemaining, setTargetsRemaining] = useState(gameConfig.targets.length);
  
  const gameControllerRef = useRef<GameController | null>(null);
  const stageRef = useRef<any>(null);
  const createjsRef = useRef<any>(null);
  const gameCompleteTriggeredRef = useRef(false);

  useEffect(() => {
    const loadCreateJS = async () => {
      const script = document.createElement('script');
      script.src = 'https://code.createjs.com/1.0.0/createjs.min.js';
      script.async = true;
      
      script.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const createjs = (window as any).createjs;
        createjsRef.current = createjs;
        
        const stage = new createjs.Stage(canvas);
        stageRef.current = stage;
        
        const bg = new createjs.Shape();
        bg.graphics.beginLinearGradientFill(['#0f0f23', '#1a1a2e'], [0, 1], 0, 0, 0, 500)
          .drawRect(0, 0, 800, 500);
        stage.addChild(bg);

        gameControllerRef.current = new GameController(gameConfig, stage, createjs);

        const gameLoop = () => {
          const controller = gameControllerRef.current;
          if (!controller) return;

          controller.update(canvas.width, canvas.height, createjs);
          
          const remaining = controller.getTargets().filter(t => !t.isHit).length;
          setTargetsRemaining(remaining);

          if (controller.isGameComplete() && !gameCompleteTriggeredRef.current) {
            setGameComplete(true);
            gameCompleteTriggeredRef.current = true;
            controller.playCompleteSound();
          }
          
          stage.update();

          requestAnimationFrame(gameLoop);
        };

        gameLoop();
      };
      
      document.body.appendChild(script);
      
      return () => {
        if (script.parentNode) {
          document.body.removeChild(script);
        }
      };
    };

    loadCreateJS();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const controller = gameControllerRef.current;
    if (!canvas || !controller) return;

    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    
    controller.updateCannonAngle(mouseY);
  };

  const handleClick = () => {
    const controller = gameControllerRef.current;
    const createjs = createjsRef.current;
    if (!controller || !createjs) return;

    controller.fireProjectile(createjs);
  };

  const handleReset = () => {
    const controller = gameControllerRef.current;
    const createjs = createjsRef.current;
    if (controller && createjs) {
      controller.reset(createjs);
      setGameComplete(false);
      gameCompleteTriggeredRef.current = false;
      setTargetsRemaining(gameConfig.targets.length);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      padding: '30px',
      background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%)',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <GameHeader />
        
        <GameCanvas 
          canvasRef={canvasRef}
          onMouseMove={handleMouseMove}
          onClick={handleClick}
        />
        
        <GameControls 
          onReset={handleReset}
          targetsRemaining={targetsRemaining}
          totalTargets={gameConfig.targets.length}
          gameComplete={gameComplete}
        />
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}