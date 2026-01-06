const GameHeader: React.FC = () => {
  return (
    <>
      <h1 style={{ 
        color: '#e2e8f0', 
        marginBottom: '8px',
        fontSize: '32px',
        fontWeight: '700',
        textAlign: 'center',
        textShadow: '0 2px 10px rgba(251, 191, 36, 0.3)'
      }}>
         Projectile Motion Simulation
      </h1>
      <p style={{ 
        color: '#a0aec0', 
        marginBottom: '20px',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        Move mouse vertically to aim • Click to fire • Hit all targets to win
      </p>
    </>
  );
};

export default GameHeader;