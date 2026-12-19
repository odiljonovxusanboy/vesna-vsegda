import { useState } from 'react'

// Kichik rasmlar ro'yxati. Bosilganda katta rasm almashadi.
const images = [
  '/images/composition-1.jpg',
  '/images/composition-2.jpg',
  '/images/composition-3.jpg',
  '/images/composition-4.jpg',
]

function Compositions() {
  // Hozir qaysi rasm katta ko'rsatilayotganini eslab turamiz
  const [activeImage, setActiveImage] = useState(images[0])

  return (
    <section className="compositions" id="compositions">
      <div className="compositions__main">
        <img src={activeImage} alt="Композиция" />
      </div>

      <div className="compositions__info">
        <h2>Композиции и шляпные коробки</h2>
        <span className="line line--left"></span>
        <p>
          Композиции могут собираться в любой таре: харатине, шляпной коробке, вазочке
          или декоративных ящиках. Их нет необходимости ставить в вазу как букеты,
          потому что цветы питаются при помощи специальной флористической губки под
          названием оазис.
        </p>
        <p>Композиции очень удобны для подарка, или оформления мероприятия.</p>

        <a href="#" className="btn">Заказать</a>

        <div className="compositions__thumbs">
          {images.map((img) => (
            <button
              key={img}
              className={img === activeImage ? 'thumb thumb--active' : 'thumb'}
              onClick={() => setActiveImage(img)}
            >
              <img src={img} alt="Миниатюра" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Compositions
