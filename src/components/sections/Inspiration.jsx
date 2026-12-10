import { inspirationCards } from '../../data.js'
import './Inspiration.css'

function Inspiration({ id }) {
  return (
    <section className="section" id={id}>
      <div className="container container--content">
        <h2 className="section__title">Get Some Inspiration From Our Refreshing Ideas</h2>

        <div className="inspiration__grid">
          {inspirationCards.map((card) => (
            <article key={card.id} className="idea-card">
              <div className="idea-card__img">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <h3 className="idea-card__title">{card.title}</h3>
              <a href="#" className="link">
                Shop Now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Inspiration
