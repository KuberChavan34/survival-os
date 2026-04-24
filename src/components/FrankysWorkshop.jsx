import { useState } from 'react';
import { matchResourcesToActions, SURVIVAL_GUIDES } from '../survivalLogic';

const ResourceWorkshop = () => {
  const [resourceInput, setResourceInput] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [selectedGuide, setSelectedGuide] = useState(null);

  const handleSearch = () => {
    const items = resourceInput.split(',').map(i => i.trim()).filter(i => i.length > 0);
    const results = matchResourcesToActions(items);
    setRecommendations(results);
    setSelectedGuide(null);
  };

  return (
    <div className="workshop-view animate-fade-in">
      <div className="glass-panel">
        <h2 className="pirate-title">🛠️ RESOURCE ANALYSIS LAB</h2>
        <p className="bounty-subtext">INPUT AVAILABLE ASSETS FOR EXTRACTION</p>
        
        <div className="input-group">
          <label htmlFor="resources">Resources (comma separated):</label>
          <textarea 
            id="resources"
            placeholder="e.g. stick, cloth, bottle, lighter..."
            value={resourceInput}
            onChange={(e) => setResourceInput(e.target.value)}
          />
          <button className="action-btn gold" onClick={handleSearch}>
            GENERATE SURVIVAL PLAN
          </button>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="results-section">
          <h3>POSSIBLE CRAFTING & STEPS:</h3>
          <div className="recommendation-list">
            {recommendations.map((rec) => (
              <div 
                key={rec.id} 
                className="glass-panel recommendation-card"
                onClick={() => setSelectedGuide(SURVIVAL_GUIDES[rec.id])}
              >
                <div className="rec-header">
                  <h4>{rec.title}</h4>
                  <span className="match-percent">{Math.round(rec.confidence * 100)}% Match</span>
                </div>
                <p className="matched-tags">
                  Matches: {rec.matchedItems.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedGuide && (
        <div className="guide-overlay animate-slide-up" onClick={() => setSelectedGuide(null)}>
          <div className="guide-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-guide" onClick={() => setSelectedGuide(null)}>×</button>
            <h2>{selectedGuide.title}</h2>
            <div className="steps-list">
              {selectedGuide.steps.map((step, i) => (
                <div key={i} className="step-item">
                  <span className="step-number">{i + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            <div className="items-list">
              <strong>Required:</strong> {selectedGuide.items_needed.join(', ')}
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .workshop-view { padding-bottom: 2rem; }
        .input-group { margin-top: 1rem; }
        .input-group label { display: block; margin-bottom: 0.5rem; font-size: 0.9rem; opacity: 0.8; }
        .results-section h3 {
          font-family: 'Bebas Neue', cursive;
          color: var(--color-pirate-gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }
        .recommendation-card {
          padding: 1rem;
          margin-bottom: 1rem;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .recommendation-card:hover { transform: scale(1.02); }
        .rec-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .rec-header h4 { font-family: 'Bebas Neue', cursive; font-size: 1.4rem; }
        .match-percent { font-size: 0.8rem; background: #4caf50; padding: 2px 6px; border-radius: 4px; }
        .matched-tags { font-size: 0.8rem; opacity: 0.7; font-style: italic; }

        /* Guide Overlay */
        .guide-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(5px);
          z-index: 100;
          display: flex;
          align-items: flex-end;
        }
        .guide-content {
          background: var(--color-ocean-dark);
          width: 100%;
          border-top: 3px solid var(--color-pirate-gold);
          border-radius: 24px 24px 0 0;
          padding: 2rem;
          max-height: 85vh;
          overflow-y: auto;
          position: relative;
        }
        .close-guide {
          position: absolute;
          top: 1rem;
          right: 1.5rem;
          background: none;
          border: none;
          color: white;
          font-size: 2rem;
          cursor: pointer;
        }
        .guide-content h2 { font-family: 'Bebas Neue', cursive; font-size: 2rem; color: var(--color-pirate-gold); margin-bottom: 1.5rem; }
        .step-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.2rem;
          background: rgba(255,255,255,0.05);
          padding: 1rem;
          border-radius: 8px;
        }
        .step-number {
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
        }
        .items-list {
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.9rem;
          opacity: 0.8;
        }
      `}} />
    </div>
  );
};

export default ResourceWorkshop;
