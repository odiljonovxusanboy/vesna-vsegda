import SectionTitle from './SectionTitle'
import CatalogCard from './CatalogCard'

// 4 ta ustun, har birida kartochkalar ro'yxati
const columns = [
  [
    { number: '01', title: 'Букет невесты и свадебное оформление', image: '/images/catalog-1.jpg' },
    { number: '05', title: 'Доставка цветов', image: '/images/catalog-5.jpg' },
  ],
  [
    { number: '02', title: 'Букеты на торжества', image: '/images/catalog-2.jpg', tall: true },
  ],
  [
    { number: '03', title: 'Композиции', image: '/images/catalog-3.jpg' },
    { number: '06', title: 'Фотосессии в нашей оранжерее', image: '/images/catalog-6.jpg' },
  ],
  [
    { number: '04', title: 'Оформление мероприятий', image: '/images/catalog-4.jpg' },
    { number: '07', title: 'Курсы по флористике', image: '/images/catalog-7.jpg' },
  ],
]

function Catalog() {
  return (
    <section className="catalog" id="catalog">
      <SectionTitle bgText="Каталог услуг">Каталог услуг</SectionTitle>

      <div className="catalog__grid">
        {columns.map((column, index) => (
          <div className="catalog__col" key={index}>
            {column.map((card) => (
              <CatalogCard key={card.number} {...card} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Catalog
