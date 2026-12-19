const links = [
  'Сопутствая флористика',
  'Букеты на любые мероприятия',
  'Букеты невесты',
  'Композиции',
  'Оформление мероприятий',
]

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__nav">
        {links.map((text) => (
          <a key={text} href="#">{text}</a>
        ))}
      </nav>

      <div className="footer__socials">
        <a href="#">IG</a>
        <a href="#">FB</a>
        <a href="#">WA</a>
        <a href="#">VK</a>
      </div>
    </footer>
  )
}

export default Footer
