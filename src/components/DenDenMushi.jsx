import { SURVIVAL_TIPS, SATELLITE_BROADCASTS, INDIA_DISASTER_ZONES } from '../survivalLogic';

const SatelliteBroadcasts = () => {
  return (
    <div className="alerts-view animate-fade-in">
      <div className="glass-panel alert-header">
        <h2 className="pirate-title">📡 BROADCAST CENTER</h2>
        <p className="broadcast-status">RECEIVING SATELLITE SIGNALS...</p>
      </div>

      <section className="broadcast-section">
        <h3 className="section-label">🛰️ ISRO / NavIC SATELLITE FEEDS</h3>
        <div className="satellite-list">
          {SATELLITE_BROADCASTS.map((broadcast) => (
            <div key={broadcast.id} className={`satellite-card ${broadcast.priority}`}>
              <div className="sat-header">
                <span className="sat-source">{broadcast.source}</span>
                <span className="sat-time">CONNECTED</span>
              </div>
              <h4>{broadcast.title}</h4>
              <p>{broadcast.message}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="broadcast-section mt-2">
        <h3 className="section-label">🇮🇳 INDIA DISASTER ZONES</h3>
        <div className="glass-panel zones-panel">
          {INDIA_DISASTER_ZONES.regions.map((region, i) => (
            <div key={i} className="zone-item">
              <div className="zone-meta">
                <span className={`risk-badge ${region.risk}`}>{region.risk.toUpperCase()} RISK</span>
                <strong>{region.name}</strong>
              </div>
              <p className="zone-areas">{region.areas}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="broadcast-section mt-2">
        <h3 className="section-label">🐌 EMERGENCY PROTOCOLS</h3>
        <div className="broadcast-list">
          {SURVIVAL_TIPS.map((protocol, index) => (
            <div key={index} className={`glass-panel protocol-card ${protocol.condition}`}>
              <div className="protocol-header">
                <span className="protocol-icon">{protocol.icon}</span>
                <h3>{protocol.title}</h3>
              </div>
              <ul>
                {protocol.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .mt-2 { margin-top: 2rem; }
        .section-label {
          font-family: 'Bebas Neue', cursive;
          color: var(--color-pirate-gold);
          font-size: 1.5rem;
          margin-bottom: 1rem;
          letter-spacing: 1px;
        }
        .broadcast-status {
          color: #4caf50;
          font-weight: 800;
          font-family: 'Bebas Neue', cursive;
          letter-spacing: 2px;
          animation: blink 1.5s infinite;
        }
        @keyframes blink {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }
        
        .satellite-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .satellite-card {
          background: rgba(0,0,0,0.4);
          border: 1px solid rgba(255,255,255,0.1);
          border-left: 4px solid #4fc3f7;
          border-radius: 8px;
          padding: 1rem;
        }
        .satellite-card.warning { border-left-color: #ff9800; }
        .satellite-card.advisory { border-left-color: #f4c242; }
        
        .sat-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
          opacity: 0.7;
        }
        .sat-time { color: #4caf50; }
        .satellite-card h4 {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.2rem;
          margin-bottom: 0.3rem;
          color: var(--color-alabaster);
        }
        .satellite-card p {
          font-size: 0.85rem;
          line-height: 1.4;
          opacity: 0.9;
        }

        .zones-panel {
          padding: 1rem;
        }
        .zone-item {
          padding: 0.8rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .zone-item:last-child { border-bottom: none; }
        .zone-meta {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 0.3rem;
        }
        .risk-badge {
          font-size: 0.6rem;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 800;
        }
        .risk-badge.extreme { background: #d32f2f; color: white; }
        .risk-badge.high { background: #f57c00; color: white; }
        .risk-badge.moderate { background: #fbc02d; color: black; }
        .zone-areas {
          font-size: 0.8rem;
          opacity: 0.7;
          font-style: italic;
        }

        .protocol-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1rem;
        }
        .protocol-icon { font-size: 1.8rem; }
        .protocol-card {
          margin-bottom: 1.5rem;
          border-left: 6px solid var(--color-pirate-gold);
        }
        .protocol-card h3 {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.6rem;
          color: var(--color-pirate-gold);
        }
        .protocol-card ul {
          list-style: none;
          padding-left: 0;
        }
        .protocol-card li {
          margin-bottom: 0.6rem;
          padding-left: 1.5rem;
          position: relative;
          font-size: 0.9rem;
        }
        .protocol-card li::before {
          content: '⚓';
          position: absolute;
          left: 0;
        }
        .protocol-card.flood { border-left-color: #4fc3f7; }
        .protocol-card.attack { border-left-color: #ff8a65; }
        .protocol-card.war { border-left-color: #d32f2f; }
        .protocol-card.earthquake { border-left-color: #8d6e63; }
        .protocol-card.tsunami { border-left-color: #0288d1; }
      `}} />
    </div>
  );
};

export default SatelliteBroadcasts;
