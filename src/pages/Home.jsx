import { Link } from 'react-router-dom';
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import About from '../components/About'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <section className="py-20 bg-primary-600 text-center text-white">
        <h2 className="text-3xl font-bold font-serif mb-4">Ready to Join At-Taoheed?</h2>
        <p className="mb-8 text-white/90 max-w-2xl mx-auto">Admission into the new academic session is currently ongoing. Secure a spot for your child today.</p>
        <Link to="/admissions" className="inline-block bg-accent-500 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wide hover:bg-accent-600 transition-colors shadow-lg">
          Apply for Admission
        </Link>
      </section>
    </>
  )
}
