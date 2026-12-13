/**
 * ALL SITE IMAGES — one place to manage every picture
 * -------------------------------------------------------------
 * Every photo lives in the /assets folder (project root) and is
 * imported here, so components never hard-code file paths.
 *
 * To change a picture later:
 *   • easiest — replace the file in /assets keeping the SAME name
 *     (e.g. drop a new `manali1.jpg` over the old one), or
 *   • point its import below at a different file.
 * Nothing else in the code needs to change.
 *
 * Current mapping (17 pictures in use; fleet4.jpg is a spare):
 *   hero            → mountains for hero section.jpg
 *   destinations    → manali1, shimla 1, amritsar, goa,
 *                     dharamshala, kasol, rishikesh, udaipur
 *   packages        → manali1 + shimla 2 + amritsar (reused)
 *                     + mountains extra (Himachal circuit)
 *   fleet           → sedan (sedan.jpeg), suv, fleet 3 (innova),
 *                     tempo traveller final
 *   why choose us   → fleet2
 *   enquiry banner  → tempo traveller
 */
import hero from '../assets/mountains for hero section.jpg'
import manali from '../assets/manali1.jpg'
import shimla from '../assets/shimla 1.jpg'
import shimlaHill from '../assets/shimla 2.jpg'
import amritsar from '../assets/amritsar.jpg'
import goa from '../assets/goa.jpg'
import dharamshala from '../assets/dharamshala.jpg'
import kasol from '../assets/kasol.jpg'
import rishikesh from '../assets/rishikesh.jpg'
import udaipur from '../assets/udaipur.jpg'
import himachal from '../assets/mountains extra.jpg'
import sedan from '../assets/sedan.jpeg'
import suv from '../assets/suv.jpg'
import innova from '../assets/suv.jpg'
import tempoTraveller from '../assets/tempo traveller final.jpg'
import whyChooseUs from '../assets/fleet2.jpg'
import enquiryBanner from '../assets/tempo traveller.jpg'

export const IMG = {
  hero,
  manali,
  shimla,
  shimlaHill,
  amritsar,
  goa,
  dharamshala,
  kasol,
  rishikesh,
  udaipur,
  himachal,
  sedan,
  suv,
  innova,
  tempoTraveller,
  whyChooseUs,
  enquiryBanner,
}
