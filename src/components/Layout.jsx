import '../styles/layout.css'

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">🐱 댄싱 캣</h1>
        <p className="subtitle">클릭해서 고양이를 멈춰보세요!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>made with 💜 and React</p>
      </footer>
    </div>
  )
}
