import './Sale.css'

function Sale({ id }) {
  return (
    <section className="section section--no-top" id={id}>
      <div className="container container--content">
        <div className="sale">
          <img
            src="/images/black-friday.jpg"
            alt="Black Friday sale tags"
            className="sale__img"
            loading="lazy"
          />
          <div className="sale__info">
            <h2 className="sale__title">Clearance Sale</h2>
            <p className="sale__discount">Upto 60% Off</p>
            <a href="#" className="btn sale__btn">
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sale
