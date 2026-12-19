import SectionTitle from './SectionTitle'

// Har bir yetkazib beruvchi: nomi, class (rangi uchun), icon va ixtiyoriy fon rasmi.
// 3 qator: 3 ta, 2 ta (katta), 4 ta logotip
const rows = [
  [
    { name: 'Гладиолус', className: 'sup-gladiolus', icon: '✿', image: '/images/supplier-1.jpg' },
    { name: 'European Flowers', className: 'sup-european' },
    { name: 'First Roses', className: 'sup-first', icon: '❀' },
  ],
  [
    { name: 'Sakura', className: 'sup-sakura', image: '/images/supplier-4.jpg' },
    { name: 'Розы из Эквадора', className: 'sup-roses', image: '/images/supplier-5.jpg' },
  ],
  [
    { name: 'Первый цветочный', className: 'sup-first-flower', icon: '❁' },
    { name: 'Цветы мира', className: 'sup-world' },
    { name: 'Start Logistic', className: 'sup-logistic', icon: '🚚' },
    { name: 'Фотостудия №1', className: 'sup-photo', icon: '📷' },
  ],
]

function Suppliers() {
  return (
    <section className="suppliers" id="suppliers">
      <SectionTitle>Наши поставщики</SectionTitle>

      <div className="suppliers__rows">
        {rows.map((row, index) => (
          <div className={`suppliers__row suppliers__row--${row.length}`} key={index}>
            {row.map((item) => (
              <div className={`suppliers__item ${item.className}`} key={item.name}>
                {item.image && <img src={item.image} alt="" />}
                <span className="suppliers__label">
                  {item.icon && <b>{item.icon}</b>}
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Suppliers
