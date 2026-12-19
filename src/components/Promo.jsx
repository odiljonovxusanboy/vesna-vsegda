function Promo() {
  return (
    <section className="promo" id="promo">
      <div className="promo__text">
        <h2>Акционные предложения</h2>
        <span className="line line--left"></span>
        <p>
          При заказе свадебного предоставляется скидка на букет невесты и бутоньерку в
          размере 30%.
        </p>
        <a href="#" className="btn">Заказать оформление</a>
      </div>

      <div className="promo__img">
        <img src="/images/promo.jpg" alt="Свадебное оформление стола" />
      </div>
    </section>
  )
}

export default Promo
