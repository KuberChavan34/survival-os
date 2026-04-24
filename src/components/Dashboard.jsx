const Dashboard = ({ onNavigate }) => {
  return (
    <div className="dashboard-view animate-fade-in">
      <div className="glass-panel main-status">
        <h2 className="pirate-title">SURVIVAL OS CORE</h2>
        <p className="bounty-subtext">SATELLITE UPLINK: v3.0 HACKATHON BUILD</p>
        
        <div className="status-grid">
          <div className="status-item">
            <span className="status-label">Network</span>
            <span className="status-value offline">OFFLINE MODE</span>
          </div>
          <div className="status-item">
            <span className="status-label">Satellite</span>
            <span className="status-value active">NavIC LOCKED</span>
          </div>
        </div>
      </div>

      <div className="quick-nav-grid">
        <button className="nav-card primary" onClick={() => onNavigate('biomes')}>
          <span className="card-emoji">🌍</span>
          <div className="card-info">
            <h3>TERRITORY SCAN</h3>
            <p>Biome-specific protocols</p>
          </div>
        </button>

        <button className="nav-card secondary" onClick={() => onNavigate('ai')}>
          <span className="card-emoji">🤖</span>
          <div className="card-info">
            <h3>TACTICAL INTEL</h3>
            <p>Offline AI consultant</p>
          </div>
        </button>
      </div>

      <div className="quick-actions horizontal">
        <button className="action-btn half gold" onClick={() => onNavigate('alerts')}>
          🚨 SIGNALS
        </button>
        <button className="action-btn half" onClick={() => onNavigate('map')}>
          🧭 LOG POSE
        </button>
      </div>

      <div className="glass-panel mini-info">
        <h3>ISRO NavIC STATUS</h3>
        <p>7/7 Satellites providing 24/7 coverage over Indian Territories. Precision timing and positioning active.</p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .dashboard-view { display: flex; flex-direction: column; gap: 1rem; }
        .status-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem; }
        .status-item {
          background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 8px;
          display: flex; flex-direction: column; align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .status-label { font-size: 0.7rem; text-transform: uppercase; opacity: 0.7; margin-bottom: 0.3rem; letter-spacing: 1px; }
        .status-value { font-family: 'Bebas Neue', cursive; font-size: 1.2rem; }
        .status-value.offline { color: #f4c242; }
        .status-value.active { color: #4caf50; }
        
        .quick-nav-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
        .nav-card {
          background: var(--color-glass-bg); border: 1px solid var(--color-glass-border);
          padding: 1.2rem; border-radius: 12px; display: flex; align-items: center; gap: 1.2rem;
          cursor: pointer; transition: all 0.2s; text-align: left;
        }
        .nav-card:active { transform: scale(0.98); }
        .card-emoji { font-size: 2.5rem; }
        .card-info h3 { font-family: 'Bebas Neue', cursive; font-size: 1.5rem; color: var(--color-pirate-gold); margin: 0; }
        .card-info p { margin: 0; font-size: 0.8rem; opacity: 0.7; font-style: italic; }
        
        .quick-actions.horizontal { display: flex; gap: 1rem; }
        .action-btn.half { flex: 1; margin-bottom: 0; }
        
        .mini-info h3 { font-family: 'Bebas Neue', cursive; font-size: 1.2rem; color: #4fc3f7; margin-bottom: 0.5rem; }
        .mini-info p { font-size: 0.75rem; line-height: 1.4; opacity: 0.8; }
      `}} />
    </div>
  );
};

export default Dashboard;
