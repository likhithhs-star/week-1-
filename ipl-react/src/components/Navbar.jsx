function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-content" aria-label="Main navigation">
        <a className="brand" href="#home">IPL TICKETS</a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#matches">Upcoming matches</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
