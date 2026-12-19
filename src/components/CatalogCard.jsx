// Katalogdagi bitta kartochka
function CatalogCard({ number, title, image, tall }) {
  return (
    <article className="catalog-card">
      <div className={tall ? 'catalog-card__img catalog-card__img--tall' : 'catalog-card__img'}>
        <span className="catalog-card__num">{number}</span>
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
      <a href="#" className="catalog-card__link">Смотреть работы</a>
    </article>
  )
}

export default CatalogCard
