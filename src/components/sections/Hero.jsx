import './Hero.css'

function Hero({ id }) {
  return (
    <section className="hero" id={id}>
      <div className="container hero__inner">
        <h1 className="hero__title">Your Best Value Products</h1>
        <p className="hero__text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua.
        </p>
        <a href="#inspiration" className="btn">
          Shop Now
        </a>

        <div className="hero__image">
          <img src="/images/hero.jpg" alt="Grey velvet sofa in a living room" />
          <span className="hero__badge">
            Low
            <br />
            Prices
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero
