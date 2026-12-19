const links = [
  { text: 'Услуги', href: '#catalog' },
  { text: 'Акции', href: '#promo' },
  { text: 'Композиции', href: '#compositions' },
  { text: 'Подарочные карты', href: '#gift-cards' },
  { text: 'Наши партнеры', href: '#suppliers' },
]

function Header() {
  return (
    <header className="header">
      <a href="#" className="header__logo">Весна всегда</a>

      <nav className="header__nav">
        {links.map((link) => (
          <a key={link.text} href={link.href}>{link.text}</a>
        ))}
      </nav>

      <a href="tel:+79163921777" className="header__phone">+7 (916) 392 17 77</a>
    </header>
  )
}

export default Header
