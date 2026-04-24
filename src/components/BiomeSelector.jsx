import { useState } from 'react';
import { BIOMES } from '../survivalLogic';

const BiomeSelector = ({ onNavigate }) => {
  const [selectedBiome, setSelectedBiome] = useState(null);

  const handleSelectBiome = (biome) => {
    setSelectedBiome(biome);
  };

  return (
    <div className="biome-view animate-fade-in">
      {!selectedBiome ? (
        <>
          <div className="glass-panel">
            <h2 className="pirate-title">🌍 TERRITORY SCAN</h2>
            <p className="bounty-subtext">SELECT ACTIVE BIOME — CALIBRATING SURVIVAL PROTOCOLS</p>
          </div>

          <div className="biome-grid">
            {BIOMES.map((biome) => (
              <div 
                key={biome.id} 
                className="biome-card"
                style={{ background: biome.gradient }}
                onClick={() => handleSelectBiome(biome)}
              >
                <span className="biome-emoji">{biome.emoji}</span>
                <h3 className="biome-name">{biome.name}</h3>
                <p className="biome-desc">{biome.description}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="biome-detail animate-fade-in">
          <button className="back-btn" onClick={() => setSelectedBiome(null)}>
            ← BACK TO BIOMES
          </button>

          <div className="glass-panel biome-header-card" style={{ borderLeft: `6px solid ${selectedBiome.color}` }}>
            <div className="biome-header-row">
              <span className="biome-emoji-large">{selectedBiome.emoji}</span>
              <div>
                <h2>{selectedBiome.name}</h2>
                <p className="bounty-subtext">{selectedBiome.description}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel danger-panel">
            <h3 className="section-title">⚠️ PRIMARY DANGERS</h3>
            <div className="danger-tags">
              {selectedBiome.dangers.map((d, i) => (
                <span key={i} className="danger-tag">{d}</span>
              ))}
            </div>
          </div>

          <div className="glass-panel priority-panel">
            <h3 className="section-title">🎯 SURVIVAL PRIORITIES</h3>
            <div className="priority-list">
              {selectedBiome.priorities.map((p, i) => (
                <div key={i} className="priority-item">
                  <span className="priority-number">{i + 1}</span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel tips-panel">
            <h3 className="section-title">📜 SURVIVAL INTEL</h3>
            <div className="tips-list">
              {selectedBiome.tips.map((tip, i) => (
                <div key={i} className="tip-item">
                  <span className="tip-bullet">⚓</span>
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="biome-actions">
            <button className="action-btn gold" onClick={() => onNavigate('workshop')}>
              🔨 OPEN WORKSHOP FOR THIS BIOME
            </button>
            <button className="action-btn" onClick={() => onNavigate('alerts')}>
              🐌 CHECK EMERGENCY BROADCASTS
            </button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .biome-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .biome-card {
          border-radius: 16px;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid rgba(255,255,255,0.15);
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          min-height: 140px;
          justify-content: center;
        }
        .biome-card:active {
          transform: scale(0.96);
        }
        .biome-emoji {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }
        .biome-name {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.3rem;
          margin-bottom: 0.3rem;
          letter-spacing: 1px;
        }
        .biome-desc {
          font-size: 0.7rem;
          opacity: 0.8;
          line-height: 1.3;
        }
        .back-btn {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(244, 194, 66, 0.4);
          color: var(--color-pirate-gold);
          padding: 0.6rem 1.2rem;
          border-radius: 8px;
          font-family: 'Bebas Neue', cursive;
          font-size: 1.1rem;
          cursor: pointer;
          margin-bottom: 1rem;
          letter-spacing: 1px;
          width: 100%;
        }
        .biome-header-card h2 {
          border: none;
          padding: 0;
          margin: 0;
          font-size: 1.8rem;
        }
        .biome-header-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .biome-emoji-large {
          font-size: 3rem;
        }
        .section-title {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.4rem;
          color: var(--color-pirate-gold);
          margin-bottom: 1rem;
        }
        .danger-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .danger-tag {
          background: rgba(211, 47, 47, 0.3);
          border: 1px solid rgba(211, 47, 47, 0.5);
          color: #ffcdd2;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        .priority-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .priority-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          background: rgba(0,0,0,0.2);
          padding: 0.8rem;
          border-radius: 8px;
        }
        .priority-number {
          background: var(--color-pirate-gold);
          color: #000;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          flex-shrink: 0;
          font-size: 0.9rem;
        }
        .tips-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .tip-item {
          display: flex;
          gap: 0.8rem;
          align-items: flex-start;
        }
        .tip-bullet {
          flex-shrink: 0;
          margin-top: 2px;
        }
        .tip-item p {
          font-size: 0.9rem;
          line-height: 1.5;
        }
        .biome-actions {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          margin-top: 0.5rem;
        }
      `}} />
    </div>
  );
};

export default BiomeSelector;
