import { useState } from 'react'
import Dashboard from './components/Dashboard'
import LogPoseMap from './components/LogPoseMap'
import SatelliteBroadcasts from './components/DenDenMushi'
import ResourceWorkshop from './components/FrankysWorkshop'
import BiomeSelector from './components/BiomeSelector'
import SurvivalIntel from './components/SurvivalAI'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard onNavigate={setActiveTab} />
      case 'biomes': return <BiomeSelector onNavigate={setActiveTab} />
      case 'map': return <LogPoseMap onNavigate={setActiveTab} />
      case 'alerts': return <SatelliteBroadcasts onNavigate={setActiveTab} />
      case 'workshop': return <ResourceWorkshop onNavigate={setActiveTab} />
      case 'ai': return <SurvivalIntel onNavigate={setActiveTab} />
      default: return <Dashboard onNavigate={setActiveTab} />
    }
  }

  return (
    <div className="app-container">
      <div className="water-background"></div>
      <header className="app-header">
        <h1>SURVIVAL OS</h1>
        <div className="bounty-scroll">SATELLITE LINK ACTIVE</div>
      </header>
      
      <main className="content-area">
        {renderContent()}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <span className="icon">🏠</span>
          <span>Core</span>
        </button>
        <button className={`nav-btn ${activeTab === 'biomes' ? 'active' : ''}`} onClick={() => setActiveTab('biomes')}>
          <span className="icon">🌍</span>
          <span>Biomes</span>
        </button>
        <button className={`nav-btn ${activeTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveTab('ai')}>
          <span className="icon">🤖</span>
          <span>Intel</span>
        </button>
        <button className={`nav-btn ${activeTab === 'map' ? 'active' : ''}`} onClick={() => setActiveTab('map')}>
          <span className="icon">📡</span>
          <span>Uplink</span>
        </button>
        <button className={`nav-btn ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setActiveTab('alerts')}>
          <span className="icon">📢</span>
          <span>Signals</span>
        </button>
        <button className={`nav-btn ${activeTab === 'workshop' ? 'active' : ''}`} onClick={() => setActiveTab('workshop')}>
          <span className="icon">🛠️</span>
          <span>Workshop</span>
        </button>
      </nav>
    </div>
  )
}

export default App
