import Navbar from './components/Navbar'
import Hero from './section/Hero'
import About from './section/About'
import Skills from './section/Skills'
import './App.css'

function App() {


  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills/>
      </main>
    </>
  )
}

export default App
