import { useState } from 'react'

const links = [
  { text: 'Услуги', href: '#catalog' },
  { text: 'Акции', href: '#promo' },
  { text: 'Композиции', href: '#compositions' },
  { text: 'Подарочные карты', href: '#gift-cards' },
  { text: 'Наши партнеры', href: '#suppliers' },
]

function Header() {
  // Telefonda menyu ochiqmi yoki yopiqmi
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <a href="#" className="header__logo">Весна всегда</a>

      <nav className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}>
        {links.map((link) => (
          <a key={link.text} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.text}
          </a>
        ))}
      </nav>

      <a href="tel:+79163921777" className="header__phone">+7 (916) 392 17 77</a>

      {/* Burger tugma: faqat telefonda ko'rinadi */}
      <button
        className="header__burger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Меню"
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </header>
  )
}

export default Header
