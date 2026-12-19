import SectionTitle from './SectionTitle'
import GiftCard from './GiftCard'

const cards = [
  { number: '328572915', price: '3 000' },
  { number: '368236061', price: '10 000', big: true },
  { number: '374678982', price: '6 000' },
]

function GiftCards() {
  return (
    <section className="gift-cards" id="gift-cards">
      <SectionTitle>Подарочные карты</SectionTitle>

      <div className="gift-cards__list">
        {cards.map((card) => (
          <GiftCard key={card.number} {...card} />
        ))}
      </div>
    </section>
  )
}

export default GiftCards
