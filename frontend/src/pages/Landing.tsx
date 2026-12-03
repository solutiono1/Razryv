import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import UseCases from '../components/UseCases'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-50">
      <Hero />
      <HowItWorks />
      <UseCases />
      <FAQ />
      <Footer />
    </div>
  )
}
