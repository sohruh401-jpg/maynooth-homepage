import Hero from '../sections/Hero.jsx'
import Inspiration from '../sections/Inspiration.jsx'
import NewInStore from '../sections/NewInStore.jsx'
import Sale from '../sections/Sale.jsx'

// Har bir section alohida komponent — ular massivda turadi
const sections = [
  { id: 'hero', Component: Hero },
  { id: 'inspiration', Component: Inspiration },
  { id: 'new', Component: NewInStore },
  { id: 'sale', Component: Sale },
]

function Main() {
  return (
    <main>
      {sections.map(({ id, Component }) => (
        <Component key={id} id={id} />
      ))}
    </main>
  )
}

export default Main
