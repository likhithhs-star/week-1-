import { useState } from 'react'
import Hero from './components/Hero.jsx'
import MatchCard from './components/MatchCard.jsx'
import Navbar from './components/Navbar.jsx'
import './App.css'

const matches = [
  {
    id: 'csk-mi',
    homeTeam: 'Chennai Super Kings',
    awayTeam: 'Mumbai Indians',
    shortName: 'CSK vs MI',
    venue: 'M. A. Chidambaram Stadium, Chennai',
    matchLabel: 'Match 1',
  },
  {
    id: 'rcb-kkr',
    homeTeam: 'Royal Challengers Bengaluru',
    awayTeam: 'Kolkata Knight Riders',
    shortName: 'RCB vs KKR',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    matchLabel: 'Match 2',
  },
  {
    id: 'mi-rcb',
    homeTeam: 'Mumbai Indians',
    awayTeam: 'Royal Challengers Bengaluru',
    shortName: 'MI vs RCB',
    venue: 'Wankhede Stadium, Mumbai',
    matchLabel: 'Match 3',
  },
]

function App() {
  const [selectedMatch, setSelectedMatch] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="matches-section" id="matches" aria-labelledby="matches-title">
          <div className="section-heading">
            <p className="eyebrow">The season starts here</p>
            <h2 id="matches-title">Upcoming matches</h2>
            <p>Pick a fixture and get ready for the big game.</p>
          </div>

          <div className="match-grid">
            {matches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                isSelected={selectedMatch?.id === match.id}
                onSelect={() => setSelectedMatch(match)}
              />
            ))}
          </div>

          <aside className="selection-summary" aria-live="polite">
            {selectedMatch ? (
              <>
                <span className="summary-label">Your selected match</span>
                <strong>{selectedMatch.shortName}</strong>
                <span>{selectedMatch.matchLabel} · {selectedMatch.venue}</span>
              </>
            ) : (
              <span>Select a match to see your selection here.</span>
            )}
          </aside>
        </section>
      </main>
      <footer className="site-footer">
        <p>IPL Tickets · Your matchday starts here.</p>
      </footer>
    </>
  )
}

export default App
