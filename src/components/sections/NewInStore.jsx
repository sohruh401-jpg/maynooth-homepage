import { newCards } from '../../data.js'
import './NewInStore.css'

function NewInStore({ id }) {
  return (
    <section className="section section--no-top" id={id}>
      <div className="container container--content">
        <h2 className="section__title">Looking For What&apos;s New In Store?</h2>

        <div className="new__grid">
          {newCards.map((card) => (
            <article key={card.id} className="new-card">
              <div className="new-card__img">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <h3 className="new-card__title">{card.title}</h3>
              <p className="new-card__text">{card.text}</p>
              <a href="#" className="link">
                Take A Look
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewInStore
