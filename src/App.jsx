import Navbar from './components/Navbar'
import Hero from './section/Hero'
import About from './section/About'
import Skills from './section/Skills'
import Projects from './section/Projects'
import Contact from './section/Contact'
import Footer from './section/Footer'
import './App.css'

function App() {


  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills/>
        <Projects/>
        <Contact/>
        <Footer/>
      </main>
    </>
  )
}

export default App
