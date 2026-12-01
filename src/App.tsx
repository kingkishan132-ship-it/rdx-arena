
import { useState } from 'react'
import {
  Trophy,
  Gamepad2,
  Coins,
  Users,
  Home,
  User,
  Target,
  Zap
} from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  const tabs = [
    { name: 'Home', icon: Home },
    { name: 'Games', icon: Gamepad2 },
    { name: 'Leaderboard', icon: Trophy },
    { name: 'Profile', icon: User }
  ]

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <div>
            <h1>RDX <span>ARENA</span></h1>
            <p>PLAY. IMPROVE. COMPETE. RISE.</p>
          </div>
        </div>
        <button className="avatar">K</button>
      </header>

      <main className="container">
        <section className="welcome">
          <p className="eyebrow">WELCOME TO THE ARENA</p>
          <h2>Ready to <span>Rise?</span></h2>
          <p>Challenge yourself. Improve your skills. Climb the ranks.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <Coins />
            <p>Stage 1 Coins</p>
            <h3>0</h3>
          </div>
          <div className="stat-card">
            <Zap />
            <p>Experience</p>
            <h3>0 XP</h3>
          </div>
          <div className="stat-card">
            <Target />
            <p>Current Stage</p>
            <h3>Stage 1</h3>
          </div>
        </section>

        <section className="section-heading">
          <div>
            <p className="eyebrow">YOUR JOURNEY</p>
            <h2>Choose Your Arena</h2>
          </div>
        </section>

        <section className="stages">
          <div className="stage-card beginner">
            <span className="stage-label">STAGE 01</span>
            <Gamepad2 size={32} />
            <h3>Beginner Arena</h3>
            <p>Start playing, learn the basics and earn experience.</p>
            <button onClick={() => setActiveTab('Games')}>
              Explore Games
            </button>
          </div>

          <div className="stage-card intermediate">
            <span className="stage-label">STAGE 02</span>
            <Zap size={32} />
            <h3>Intermediate Arena</h3>
            <p>Improve your skills and take on tougher challenges.</p>
            <button disabled>Coming Soon</button>
          </div>

          <div className="stage-card elite">
            <span className="stage-label">STAGE 03</span>
            <Trophy size={32} />
            <h3>Elite Arena</h3>
            <p>Compete at the highest level and prove your skills.</p>
            <button disabled>Coming Soon</button>
          </div>
        </section>

        <section className="community">
          <Users size={25} />
          <div>
            <h3>Compete. Learn. Grow.</h3>
            <p>Your journey to becoming a top player starts here.</p>
          </div>
        </section>
      </main>

      <nav className="bottom-nav">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.name}
              className={activeTab === tab.name ? 'active' : ''}
              onClick={() => setActiveTab(tab.name)}
            >
              <Icon size={21} />
              <span>{tab.name}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default App
