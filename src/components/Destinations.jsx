/**
 * POPULAR DESTINATIONS
 * -------------------------------------------------------------
 * Left column = heading + call to action, right column = photo
 * cards. The grid adapts to the screen so rows are always full:
 *   • phones  → 4 cards (2 × 2)
 *   • tablets → 6 cards (3 × 2)
 *   • desktops → all cards (4 × 2)
 * "View All Destinations" reveals the remaining cards on small
 * and medium screens (hidden on desktops, where everything is
 * already visible — edit DESTINATIONS below).
 */
import { useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { SectionEyebrow } from './ui'
import { IMG } from '../images'

/* ---------- editable content ---------- */
export const DESTINATIONS = [
  {
    id: 'manali',
    name: 'Manali',
    image: IMG.manali,
  },
  {
    id: 'shimla',
    name: 'Shimla',
    image: IMG.shimla,
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    image: IMG.amritsar,
  },
  {
    id: 'goa',
    name: 'Goa',
    image: IMG.goa,
  },
  {
    id: 'dharamshala',
    name: 'Dharamshala',
    image: IMG.dharamshala,
  },
  {
    id: 'kasol',
    name: 'Kasol',
    image: IMG.kasol,
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    image: IMG.rishikesh,
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    image: IMG.udaipur,
  },
]

export default function Destinations() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section id="destinations" className="container-x py-12 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)] lg:gap-10">
        {/* ---- Heading column (vertically centred on desktop) ---- */}
        <div className="max-w-md lg:flex lg:flex-col lg:justify-center">
          <SectionEyebrow>Popular Destinations</SectionEyebrow>
          <h2 className="section-title mt-4">Explore Incredible Destinations</h2>
          <p className="section-sub mt-3 max-w-[300px]">From the mountains to the beaches, travel with ease.</p>

          {/* Only needed while cards are hidden — on desktops the whole
              list is visible, so the button disappears there. */}
          <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-teal mt-6 lg:hidden">
            {showAll ? 'Show Less' : 'View All Destinations'}
            <ArrowRight size={16} />
          </button>
        </div>

        {/* ---- Photo cards ----
            Every card stays mounted; CSS shows as many as the screen
            needs (4 / 6 / all) so no row is ever left half empty. */}
        <div
          key={String(showAll)}
          className={`animate-fade-in grid gap-3 sm:gap-4 ${
            showAll ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {DESTINATIONS.map((place, index) => {
            const hidden = showAll
              ? ''
              : index >= 6
                ? 'hidden lg:block'
                : index >= 4
                  ? 'hidden sm:block'
                  : ''
            return (
              <article
                key={place.id}
                className={`group relative aspect-[5/4] overflow-hidden rounded-xl bg-surface shadow-sm ${hidden}`}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-3 text-white">
                  <MapPin size={15} className="shrink-0" aria-hidden="true" />
                  <span className="font-display text-[15px] font-semibold leading-none">{place.name}</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
