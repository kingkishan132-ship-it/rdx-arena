import MemoryMatrix from './MemoryMatrix'
import { useMemo, useState } from 'react'
import {
  Home,
  Gamepad2,
  Trophy,
  History,
  UserRound,
  Coins,
  Zap,
  Target,
  Search,
  Sun,
  Moon,
  Bell,
  ChevronRight,
  ArrowUpRight,
  Flame,
  Star,
  Lock,
  Menu,
  X,
  Sparkles,
} from 'lucide-react'

type Page = 'Overview' | 'Games' | 'Leaderboard' | 'History' | 'Profile'

const games = [
  { name: 'Memory Matrix', category: 'Puzzle', icon: '🧠', level: 'Beginner', description: 'Test your memory and remember the changing tile patterns.', color: 'purple' },
  { name: 'Quick Maths', category: 'Brain', icon: '🔢', level: 'Beginner', description: 'Solve quick mathematical challenges against the clock.', color: 'blue' },
  { name: 'Target Rush', category: 'Reflex', icon: '🎯', level: 'Beginner', description: 'Improve your reaction speed by hitting moving targets.', color: 'pink' },
  { name: 'Word Sprint', category: 'Puzzle', icon: '⌨️', level: 'Beginner', description: 'Test your typing speed and accuracy.', color: 'green' },
  { name: 'Pattern Master', category: 'Brain', icon: '🔷', level: 'Intermediate', description: 'Identify patterns and predict what comes next.', color: 'orange' },
  { name: 'Sequence Challenge', category: 'Reflex', icon: '⚡', level: 'Intermediate', description: 'Follow sequences and improve your concentration.', color: 'indigo' },
]

const navigation: { name: Page; icon: typeof Home }[] = [
  { name: 'Overview', icon: Home },
  { name: 'Games', icon: Gamepad2 },
  { name: 'Leaderboard', icon: Trophy },
  { name: 'History', icon: History },
  { name: 'Profile', icon: UserRound },
]

function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedGame, setSelectedGame] = useState<(typeof games)[number] | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [name, setName] = useState('Player')
  const [coins] = useState(0)
  const [xp] = useState(0)

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.name.toLowerCase().includes(search.toLowerCase())
      const matchesFilter = filter === 'All' || game.category === filter
      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const changePage = (nextPage: Page) => {
    setPage(nextPage)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">R</div>
          <div className="brand-name">RDX<span>ARENA</span></div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">MAIN MENU</div>
        <nav className="side-nav">
          {navigation.map(({ name: item, icon: Icon }) => (
            <button
              key={item}
              className={page === item ? 'nav-item active' : 'nav-item'}
              onClick={() => changePage(item)}
            >
              <Icon size={19} />
              <span>{item}</span>
              {page === item && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-stage">
          <div className="sidebar-stage-icon"><Zap size={19} /></div>
          <span>YOUR JOURNEY</span>
          <strong>Stage 01</strong>
          <div className="mini-progress"><span /></div>
          <small>Begin your journey</small>
        </div>

        <div className="sidebar-footer">
          <div className="online-dot" />
          <span>RDX Arena Prototype</span>
        </div>
      </aside>

      {menuOpen && <button className="sidebar-overlay" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={21} />
            </button>
            <div className="breadcrumb">Arena <ChevronRight size={14} /> <strong>{page}</strong></div>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>
            <div className="wallet-pill">
              <Coins size={18} />
              <div><small>STAGE 1 COINS</small><strong>{coins.toLocaleString()}</strong></div>
            </div>
            <button className="profile-avatar" onClick={() => changePage('Profile')}>{name.charAt(0).toUpperCase()}</button>
          </div>
        </header>

        <div className="page-content">
          {page === 'Overview' && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><Sparkles size={13} /> WELCOME TO RDX ARENA</div>
                  <h1>Play. Improve.<br /><span>Compete. Rise.</span></h1>
                  <p>Your skills define your journey. Every challenge is a new opportunity.</p>
                </div>
                <div className="welcome-art" aria-hidden="true">🏆</div>
              </section>

              <section className="hero-banner">
                <div className="hero-copy">
                  <div className="hero-tag"><Flame size={14} /> YOUR JOURNEY STARTS HERE</div>
                  <h2>Every champion<br />starts somewhere.</h2>
                  <p>Build your skills, complete challenges and progress through the arenas.</p>
                  <button className="primary-button" onClick={() => changePage('Games')}>
                    Explore games <ArrowUpRight size={17} />
                  </button>
                </div>
                <div className="hero-orbit">
                  <div className="orbit-ring ring-one" />
                  <div className="orbit-ring ring-two" />
                  <div className="hero-trophy">🏆</div>
                  <div className="orbit-star star-one">✦</div>
                  <div className="orbit-star star-two">✧</div>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top"><span>Stage 1 Coins</span><Coins /></div>
                  <strong>{coins.toLocaleString()}</strong>
                  <small>Virtual progression coins</small>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Experience</span><Zap /></div>
                  <strong>{xp} XP</strong>
                  <small>Your skill journey</small>
                </div>
                <div className="stat-card">
                  <div className="stat-top"><span>Current Stage</span><Target /></div>
                  <strong>Stage 01</strong>
                  <small>Beginner Arena</small>
                </div>
              </section>

              <section className="section-heading">
                <div><div className="eyebrow">YOUR PROGRESSION</div><h2>Choose your arena</h2></div>
                <span>3 stages <ChevronRight size={15} /></span>
              </section>

              <section className="stage-grid">
                <article className="stage-card stage-one">
                  <div className="stage-card-top"><span>STAGE 01</span><Gamepad2 size={24} /></div>
                  <h3>Beginner Arena</h3>
                  <p>Learn the basics, play skill games and build your experience.</p>
                  <button onClick={() => changePage('Games')}>Enter arena <ChevronRight size={16} /></button>
                  <div className="stage-watermark">01</div>
                </article>
                <article className="stage-card stage-two">
                  <div className="stage-card-top"><span>STAGE 02</span><Zap size={24} /></div>
                  <h3>Intermediate Arena</h3>
                  <p>Take on more challenging games and improve your abilities.</p>
                  <button disabled><Lock size={14} /> Locked</button>
                  <div className="stage-watermark">02</div>
                </article>
                <article className="stage-card stage-three">
                  <div className="stage-card-top"><span>STAGE 03</span><Trophy size={24} /></div>
                  <h3>Elite Arena</h3>
                  <p>Face advanced challenges and compete at the highest level.</p>
                  <button disabled><Lock size={14} /> Locked</button>
                  <div className="stage-watermark">03</div>
                </article>
              </section>

              <section className="section-heading">
                <div><div className="eyebrow">GET STARTED</div><h2>Popular games</h2></div>
                <button className="text-button" onClick={() => changePage('Games')}>View all <ArrowUpRight size={15} /></button>
              </section>
              <GameGrid items={games.slice(0, 3)} onSelect={setSelectedGame} />
            </>
          )}

          {page === 'Games' && (
            <>
              <PageHeading eyebrow="THE ARCADE" title="Explore games" description="Choose a challenge and test your skills." />
              <div className="game-toolbar">
                <div className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search games..." /></div>
                <div className="filter-list">
                  {['All', 'Puzzle', 'Brain', 'Reflex'].map((item) => (
                    <button key={item} className={filter === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(item)}>{item}</button>
                  ))}
                </div>
              </div>
              <GameGrid items={filteredGames} onSelect={setSelectedGame} />
              {filteredGames.length === 0 && <div className="empty-state">No games found. Try another search.</div>}
            </>
          )}

          {page === 'Leaderboard' && (
            <>
              <PageHeading eyebrow="ARENA RANKINGS" title="Leaderboard" description="A preview of the ranking experience." />
              <div className="info-panel"><Trophy size={24} /><div><strong>Competition starts with skill.</strong><p>Live rankings will be connected after account and server setup.</p></div></div>
              <div className="leaderboard-list">
                {['NovaPlayer', 'PixelRunner', 'You', 'BrainStorm', 'QuickThinker'].map((player, i) => (
                  <div className="leader-row" key={player}><strong className="rank-number">#{i + 1}</strong><div className="leader-avatar">{player === 'You' ? name.charAt(0).toUpperCase() : player.charAt(0)}</div><span>{player}</span><strong>{[980, 850, 0, 620, 510][i]} XP</strong></div>
                ))}
              </div>
              <p className="disclaimer">Illustrative preview only. These are not live player rankings.</p>
            </>
          )}

          {page === 'History' && (
            <>
              <PageHeading eyebrow="YOUR ACTIVITY" title="Game history" description="Your completed game sessions will appear here." />
              <div className="empty-panel"><History size={34} /><h3>No games played yet</h3><p>Your activity will appear here when game sessions are connected.</p><button className="primary-button" onClick={() => changePage('Games')}>Find a game <ChevronRight size={16} /></button></div>
            </>
          )}

          {page === 'Profile' && (
            <>
              <PageHeading eyebrow="PLAYER ACCOUNT" title="Your profile" description="Manage your player display name." />
              <div className="profile-panel">
                <div className="large-avatar">{name.charAt(0).toUpperCase()}</div>
                <div className="profile-form"><label htmlFor="playerName">DISPLAY NAME</label><input id="playerName" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} /><p>This name is currently stored only in this page session.</p></div>
              </div>
              <div className="info-panel"><Star size={22} /><div><strong>Player progression</strong><p>Your experience, stage history and achievements will be connected in a later development step.</p></div></div>
            </>
          )}
        </div>

        <footer className="page-footer">
          <span>RDX ARENA</span>
          <span>Play fair. Improve daily. Compete with skill.</span>
        </footer>
      </main>

      <nav className="mobile-nav">
        {navigation.slice(0, 4).map(({ name: item, icon: Icon }) => (
          <button key={item} className={page === item ? 'mobile-nav-item active' : 'mobile-nav-item'} onClick={() => changePage(item)}>
            <Icon size={20} /><span>{item === 'Overview' ? 'Home' : item}</span>
          </button>
        ))}
        <button className={page === 'Profile' ? 'mobile-nav-item active' : 'mobile-nav-item'} onClick={() => changePage('Profile')}>
          <UserRound size={20} /><span>Profile</span>
        </button>
      </nav>

    
      {selectedGame && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedGame(null)}
        >
          <section
            className="game-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedGame.name === 'Memory Matrix' ? (
              <MemoryMatrix
                onClose={() => setSelectedGame(null)}
              />
            ) : (
              <>
                <button
                  className="modal-close"
                  onClick={() => setSelectedGame(null)}
                  aria-label="Close"
                >
                  <X size={20} />
                </button>

                <div className={`modal-game-art art-${selectedGame.color}`}>
                  {selectedGame.icon}
                </div>

                <div className="eyebrow">
                  {selectedGame.category} · {selectedGame.level}
                </div>

                <h2>{selectedGame.name}</h2>
                <p>{selectedGame.description}</p>

                <div className="modal-note">
                  This game is not playable yet. It will be developed in a later step.
                </div>

                <button
                  className="primary-button"
                  onClick={() => setSelectedGame(null)}
                >
                  Back to arena
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="page-heading"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></section>
}

function GameGrid({ items, onSelect }: { items: typeof games; onSelect: (game: (typeof games)[number]) => void }) {
  return (
    <section className="game-grid">
      {items.map((game, index) => (
        <button className="game-card" key={game.name} onClick={() => onSelect(game)} style={{ animationDelay: `${index * 70}ms` }}>
          <div className={`game-art art-${game.color}`}><span>{game.icon}</span><div className="game-art-glow" /></div>
          <div className="game-info">
            <div className="game-info-top"><span>{game.category}</span><ArrowUpRight size={16} /></div>
            <h3>{game.name}</h3>
            <p>{game.level} challenge</p>
          </div>
        </button>
      ))}
    </section>
  )
}

export default App
