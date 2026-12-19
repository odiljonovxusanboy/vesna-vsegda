// Bitta sovg'a kartasi
function GiftCard({ number, price, big }) {
  return (
    <div className={big ? 'gift-card gift-card--big' : 'gift-card'}>
      <div className="gift-card__face">
        <span className="gift-card__number">{number}</span>
        <div className="gift-card__name">
          <small>❀</small>
          Весна всегда
        </div>
        <span className="gift-card__price">{price}</span>
      </div>

      <div className="gift-card__body">
        <p>Порадуйте своих близких подарочной картой на {price} рублей</p>
        <a href="#" className="btn btn--small">Получить</a>
      </div>
    </div>
  )
}

export default GiftCard
