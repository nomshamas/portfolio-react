import Hero from '../components/Hero'
import Jumbotron from '../components/Jumbotron'
import About from '../components/Me'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import Testimonial from '../components/Testimonial'

function Home() {
  return (
    <>
      <Hero />
      <Jumbotron />
      <About />
      <Services />
      <Portfolio />
      <Testimonial />
    </>
  )
}

export default Home