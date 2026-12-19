// Bo'lim sarlavhasi (pastida chiziq bilan). Bir necha joyda ishlatiladi.
function SectionTitle({ children, bgText }) {
  return (
    <div className="section-title">
      {bgText && <span className="section-title__bg">{bgText}</span>}
      <h2>{children}</h2>
      <span className="line"></span>
    </div>
  )
}

export default SectionTitle
