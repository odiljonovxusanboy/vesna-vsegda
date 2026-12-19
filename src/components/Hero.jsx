function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: 'url(/images/hero.jpg)' }}>
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <h1>Флористика<br />с душой</h1>
        <a href="#catalog" className="btn">Смотреть работы</a>
      </div>

      {/* Chap tomondagi ijtimoiy tarmoqlar */}
      <div className="hero__socials">
        <a href="#">IG</a>
        <a href="#">FB</a>
        <a href="#">WA</a>
        <a href="#">VK</a>
      </div>

      <a href="#catalog" className="hero__scroll">Смотреть каталог ↓</a>
    </section>
  )
}

export default Hero
