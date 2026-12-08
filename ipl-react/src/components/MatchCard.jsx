function MatchCard({ match, isSelected, onSelect }) {
  return (
    <article className={`match-card${isSelected ? ' is-selected' : ''}`}>
      <p className="match-date">{match.matchLabel}</p>
      <h3>{match.homeTeam}</h3>
      <p className="versus">VS</p>
      <h3>{match.awayTeam}</h3>
      <p className="venue">{match.venue}</p>
      <button
        className="select-button"
        type="button"
        aria-pressed={isSelected}
        onClick={onSelect}
      >
        {isSelected ? 'Match selected' : `Select ${match.shortName}`}
      </button>
    </article>
  )
}

export default MatchCard
