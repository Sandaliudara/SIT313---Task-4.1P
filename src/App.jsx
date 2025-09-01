import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SectionTitle from './components/SectionTitle.jsx'
import CardGrid from './components/CardGrid.jsx'
import { articles } from './data/articles.js'
import { tutorials } from './data/tutorials.js'
import heroImg from './assets/hero.jpg'

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <section className="hero">
          <img className="hero-banner" src={heroImg} alt="Hero banner" />
        </section>



        <SectionTitle>Featured Articles</SectionTitle>
        <CardGrid items={articles} type="article" />
        <div className="center-btn">
          <button className="button">See all articles</button>
        </div>

        <SectionTitle>Featured Tutorials</SectionTitle>
        <CardGrid items={tutorials} type="tutorial" />
        <div className="center-btn">
          <button className="button">See all tutorials</button>
        </div>

        <section className="newsletter">
          <span className="muted">SIGN UP FOR OUR DAILY INSIDER</span>
          <input placeholder="Enter your email" />
          <button>Subscribe</button>
        </section>
      </main>
      <Footer />
    </>
  )
}


