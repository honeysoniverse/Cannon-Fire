import type { GameControlsProps } from "../types";

const GameControls: React.FC<GameControlsProps> = ({ 
  onReset, 
  targetsRemaining, 
  totalTargets, 
  gameComplete 
}) => {
  return (
    <div style={{ 
      marginTop: '20px', 
      display: 'flex', 
      gap: '15px', 
      alignItems: 'center',
      justifyContent: 'center',
      flexWrap: 'wrap'
    }}>
      <button
        onClick={onReset}
        style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600',
          boxShadow: '0 4px 12px rgba(66, 153, 225, 0.4)',
          transition: 'all 0.3s ease',
          transform: 'translateY(0)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 16px rgba(66, 153, 225, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(66, 153, 225, 0.4)';
        }}
      >
        New Game
      </button>
      
      <div style={{
        padding: '12px 24px',
        background: 'rgba(160, 174, 192, 0.1)',
        borderRadius: '8px',
        border: '1px solid rgba(160, 174, 192, 0.2)',
        color: '#e2e8f0',
        fontSize: '16px',
        fontWeight: '600'
      }}>
        Targets: <span style={{ color: targetsRemaining === 0 ? '#68d391' : '#fbbf24' }}>
          {targetsRemaining}
        </span> / {totalTargets}
      </div>
      
      {gameComplete && (
        <div style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #68d391 0%, #48bb78 100%)',
          borderRadius: '8px',
          color: 'white',
          fontSize: '18px',
          fontWeight: 'bold',
          boxShadow: '0 4px 12px rgba(104, 211, 145, 0.4)',
          animation: 'pulse 1.5s ease-in-out infinite'
        }}>
         WIN!
        </div>
      )}
    </div>
  );
};
export default GameControls;