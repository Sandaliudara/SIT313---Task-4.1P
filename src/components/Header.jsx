export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand">DEV@Deakin</div>
        <input className="search-input" placeholder="Search..." />
        <div className="spacer" />
        <a className="nav-link" href="#">Post</a>
        <a className="nav-link" href="#">Login</a>
      </div>
    </header>
  )
}
