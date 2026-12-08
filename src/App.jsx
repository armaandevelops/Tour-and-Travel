/**
 * KARNAIL TOUR AND TRAVELS — page composition
 * -------------------------------------------------------------
 * Order of the sections:
 *   Navbar → Hero (+ booking search bar) → Destinations →
 *   Packages → Fleet → Services → Why Choose Us →
 *   Enquiry → Footer
 *   (Customer reviews are on hold — see the commented-out
 *    <Testimonials /> below for how to re-enable them.)
 *
 * App also owns the `prefill` state that lets any section
 * (booking bar, package cards, fleet cards) pre-fill the enquiry
 * form at the bottom of the page.
 */
import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BookingSearchBar from './components/BookingSearchBar'
import Destinations from './components/Destinations'
import Packages from './components/Packages'
import Fleet from './components/Fleet'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
/* TESTIMONIALS ON HOLD — the section still lives, untouched, in
   components/Testimonials.jsx. To publish real reviews later:
   uncomment the import below AND the <Testimonials /> block further
   down (between WhyChooseUs and EnquirySection), then refresh. */
// import Testimonials from './components/Testimonials'
import EnquirySection from './components/EnquirySection'
import Footer from './components/Footer'

export default function App() {
  const [prefill, setPrefill] = useState(null)

  /** Scrolls to the enquiry form and fills it in with `values` */
  const sendToEnquiry = useCallback((values) => {
    setPrefill({ ...values, _ts: Date.now() })
  }, [])

  return (
    <div className="min-h-screen bg-bg font-sans text-ink">
      <Navbar />

      <main>
        <Hero>
          <BookingSearchBar onSendToEnquiry={sendToEnquiry} />
        </Hero>

        <Destinations />

        {/* Only the package id is sent — EnquirySection writes the
            enquiry message itself so no price ever reaches the form. */}
        <Packages onBookPackage={(pkg) => sendToEnquiry({ service: pkg.id })} />

        <Fleet onEnquire={sendToEnquiry} />

        <Services />
        <WhyChooseUs />

        {/* TESTIMONIALS ON HOLD — uncomment the line below to show the
            customer reviews section again: */}
        {/* <Testimonials /> */}

        <EnquirySection prefill={prefill} />
      </main>

      <Footer />
    </div>
  )
}
