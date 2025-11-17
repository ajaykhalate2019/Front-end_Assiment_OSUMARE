import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BrandLogos from '../components/BrandLogos'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import SubmissionsTable from '../components/SubmissionsTable'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandLogos />
      <Features />
      <Testimonials />
      <CTA />
      <SubmissionsTable />
      <Footer />
    </>
  )
}

export default Home
