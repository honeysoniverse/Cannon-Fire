import type { GameCanvasProps } from "../types";

export const GameCanvas: React.FC<GameCanvasProps> = ({ onMouseMove, onClick, canvasRef }) => {
  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      onMouseMove={onMouseMove}
      onClick={onClick}
      style={{
        border: '2px solid rgba(74, 85, 104, 0.5)',
        borderRadius: '12px',
        cursor: 'crosshair',
        backgroundColor: '#1a1a2e',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
      }}
    />
  );
};