import Header from './components/Header/Header.jsx'
import Main from './components/Main/Main.jsx'
import Footer from './components/Footer/Footer.jsx'

// Sahifaning asosiy qismlari ham massiv ko'rinishida
const layout = [
  { id: 'header', Component: Header },
  { id: 'main', Component: Main },
  { id: 'footer', Component: Footer },
]

function App() {
  return (
    <>
      {layout.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </>
  )
}

export default App
