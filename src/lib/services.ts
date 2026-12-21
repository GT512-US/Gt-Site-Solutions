import { site } from '@/lib/site'

export type Service = {
  slug: string
  name: string
  title: string
  h1: string
  description: string
  summary: string
  intro: string[]
  included: string[]
  idealFor: string[]
  projectIds: number[]
  faqs: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'pressure-washing',
    name: 'Pressure Washing',
    title: 'Commercial Pressure Washing in Austin, TX',
    h1: 'Commercial Pressure Washing in Austin, TX',
    description: `Commercial pressure washing in Austin for building exteriors, sidewalks, parking garages and construction sites. Request a free project quote.`,
    summary: 'Commercial building washing, concrete cleaning, parking garages and post-construction exterior washing.',
    intro: [
      'GT Site Solutions provides commercial pressure washing for general contractors, property managers and businesses across Austin and nearby cities. We clean building exteriors, parking garages, loading areas, sidewalks and construction flatwork. Residential washing is also available.',
      'We match the cleaning method to the surface and site conditions. Concrete rinsing and deeper surface cleaning can be quoted separately depending on the dirt, oil, construction residue and finish required. Softer washing methods may suit painted or delicate building surfaces.',
      'For new construction, coordinate exterior washing with final cleaning and window cleaning before turnover. For occupied properties, tell us about parking restrictions, water access and operating hours so we can plan the work.',
    ],
    included: [
      'Building exteriors and facades',
      'Storefronts, sidewalks and walkways',
      'Houses, roofs and driveways (soft washing)',
      'Parking lots and loading areas',
      'Parking garages and structures',
      'Surface stain removal',
      'Construction rinse and detailed concrete cleaning',
    ],
    idealFor: ['General contractors and developers', 'Retail centers and gas stations', 'Office buildings and parking garages', 'Multifamily and property managers', 'Homeowners'],
    projectIds: [16, 17, 19, 21, 8, 9],
    faqs: [
      {
        q: 'What is the difference between pressure washing and soft washing?',
        a: 'Pressure washing uses high water pressure to clean hard surfaces like concrete, brick and pavement. Soft washing uses low pressure with a cleaning solution, which is safer for siding, roofs, paint and other surfaces that high pressure can damage. We choose the method surface by surface.',
      },
      {
        q: 'Can you clean parking garages and parking lots?',
        a: 'Yes. We pressure wash parking garage floors and structures, parking lots and loading areas, removing oil and grime that sweeping leaves behind.',
      },
      {
        q: 'What should I provide for a commercial pressure washing quote?',
        a: 'Send the location, approximate square footage, surface types, photos or site plans, water access and target schedule. We can price a rinse or more detailed cleaning based on the conditions and desired finish.',
      },
      {
        q: 'How often should a commercial property be pressure washed?',
        a: 'It depends on foot traffic, weather and how the property is used. High-traffic storefronts and walkways usually need cleaning more often than building walls. We can suggest a schedule after seeing the property.',
      },
    ],
  },
  {
    slug: 'post-construction-cleaning',
    name: 'Post-Construction Cleaning',
    title: 'Commercial Post-Construction Cleaning in Austin, TX',
    h1: 'Commercial Post-Construction Cleaning in Austin, TX',
    description: `Austin commercial construction cleaning for general contractors: rough, final and touch-up cleans, windows and exterior washing. Request a project quote.`,
    summary: 'Rough, final and touch-up construction cleaning for commercial builds, renovations and turnover.',
    intro: [
      'GT Site Solutions provides commercial post-construction cleaning in Austin and surrounding cities for general contractors, builders and property managers. We coordinate rough, final and touch-up cleaning around inspections, punch walks and phased building turnover.',
      'Final cleaning addresses construction dust on floors, fixtures, frames, glass and other detailed surfaces. The exact scope depends on finish materials, the condition of the site and which trades remain active.',
      'For multifamily developments, retail build-outs and commercial renovations, we can quote interior cleaning, exterior pressure washing, construction window cleaning and parking lot striping together or as separate scopes. Send plans, scope sheets and the turnover schedule so we can coordinate the work.',
    ],
    included: [
      'Rough clean during construction',
      'Final detailed clean before handover',
      'Touch-up or powder-puff clean after punch work',
      'Window and glass cleaning, including adhesive removal',
      'Job trailer cleans',
      'Debris removal and haul-off',
    ],
    idealFor: ['General contractors and builders', 'Commercial and retail build-outs', 'Remodels and renovations', 'Campus and multifamily housing'],
    projectIds: [16, 17, 1, 4],
    faqs: [
      {
        q: 'What is the difference between a rough clean and a final clean?',
        a: 'A rough clean happens while work is still underway: we clear debris, sweep and remove packaging so trades can keep working and the site stays safe. A final clean happens once construction wraps up. It is a detailed clean of glass, frames, fixtures, floors and surfaces so the space is ready for inspection and handover.',
      },
      {
        q: 'Do you clean windows as part of a construction clean?',
        a: 'Yes. New windows usually arrive with stickers, adhesive and construction dust. We clean the glass and frames inside and out as part of the final clean, or as a separate window cleaning visit.',
      },
      {
        q: 'Can you work around our construction schedule?',
        a: 'Tell us your timeline when you request a quote, and we will plan the rough and final cleans around it.',
      },
      {
        q: 'Can I request a construction cleaning bid from plans?',
        a: 'Yes. Share the project location, plans or scope sheets, square footage, finish schedule and anticipated rough, final or touch-up dates. Identify any glass, exterior washing, access equipment or debris removal requirements so we can quote the requested scope.',
      },
    ],
  },
  {
    slug: 'window-cleaning',
    name: 'Window Cleaning',
    title: 'Commercial Window Cleaning in Austin, TX',
    h1: 'Commercial Window Cleaning in Austin, TX',
    description: `Commercial window cleaning in Austin for offices, storefronts, multifamily properties and new construction. Interior and exterior glass cleaning.`,
    summary: 'Commercial interior and exterior glass cleaning, post-construction windows, frames and mineral stain treatment.',
    intro: [
      'GT Site Solutions provides commercial window cleaning in Austin for office buildings, storefronts, dealerships, multifamily properties and new construction. We also clean residential windows. Access and glass conditions are reviewed before pricing multi-story work.',
      'New construction glass often needs adhesive, labels and dust removed before turnover. We review glass type, existing damage and contamination when selecting a method. Water-fed poles and traditional window cleaning can be used where the glass and access conditions allow.',
      'For recurring property maintenance, tell us the number of panes, floors, access restrictions and whether interior glass, exterior glass, frames or mineral stain treatment are needed. We can coordinate window cleaning with building washing or the final construction clean.',
    ],
    included: [
      'Interior window cleaning',
      'Exterior window washing',
      'Storefront and commercial glass',
      'Multi-story windows, subject to access review',
      'Hard water stain removal',
      'Screens and frames',
    ],
    idealFor: ['Office buildings and storefronts', 'Multifamily and property managers', 'General contractors and new construction', 'Dealerships and homes'],
    projectIds: [21, 20, 1, 5, 11],
    faqs: [
      {
        q: 'Can you remove hard water stains from windows?',
        a: 'Yes. Hard water removal is part of our window cleaning service. Heavy buildup takes longer than a standard clean, so mention it when you ask for a quote.',
      },
      {
        q: 'Do you clean windows on multi-story buildings?',
        a: 'Yes. We have cleaned windows on multi-story office buildings in Austin and on campus housing at Baylor University in Waco.',
      },
      {
        q: 'How do you quote multi-story commercial window cleaning?',
        a: 'We review pane counts, building height, access, glass condition and the requested interior or exterior scope. Photos, elevations or window schedules help us prepare a more accurate quote.',
      },
      {
        q: 'Do you clean windows after construction?',
        a: 'Yes. New construction glass usually has stickers, adhesive and dust on it. We clean it as part of our post-construction cleaning or as a standalone visit.',
      },
    ],
  },
  {
    slug: 'parking-lot-striping',
    name: 'Parking Lot Striping',
    title: 'Parking Lot Striping in Austin, TX',
    h1: 'Parking Lot Striping in Austin, TX',
    description: `Austin parking lot striping for new construction and commercial properties. Restriping, accessible parking markings, fire lanes, signs and wheel stops.`,
    summary: 'Striping and restriping, ADA marking, curb stops and parking signage.',
    intro: [
      'GT Site Solutions provides commercial parking lot striping and restriping for new construction, shopping centers, office parks and multifamily properties across the Austin area. We can quote parking layouts, pavement markings, wheel stops and signage from approved site plans or existing layouts.',
      'For new lots, share the approved striping and signage plan, stall counts and required markings. For existing lots, tell us whether the work is a repaint of the existing layout or a new layout. Accessible parking markings, fire lanes and signage can be priced to the project requirements.',
      'We can coordinate surface cleaning with striping to reduce vendor handoffs. Tell us about pavement condition, traffic restrictions and target reopening dates when requesting a quote.',
    ],
    included: [
      'Parking lot striping and restriping',
      'Accessible parking markings and access aisles',
      'Fire lane markings and directional arrows',
      'Curb stop installation',
      'Signage installation',
      'Lot sweeping and pressure washing before striping',
    ],
    idealFor: ['General contractors and new construction', 'Retail centers and office parks', 'Multifamily properties', 'Commercial property managers'],
    projectIds: [16],
    faqs: [
      {
        q: 'Can you clean the lot before striping it?',
        a: 'Yes. Paint holds best on a clean surface. We can sweep or pressure wash the lot before restriping it, so you only need one company for the job.',
      },
      {
        q: 'Can you quote striping, wheel stops and signs from civil plans?',
        a: 'Yes. Send the approved civil or striping sheets, stall counts, signage details, wheel stop quantities and paving schedule. We can quote the requested marking and installation scope.',
      },
      {
        q: 'Do you mark ADA parking spaces?',
        a: 'Yes. We provide accessible parking markings and signage to the approved project layout. Share the applicable plans and specifications so the scope can be priced accurately.',
      },
    ],
  },
  {
    slug: 'gutter-cleaning',
    name: 'Gutter Cleaning',
    title: 'Gutter Cleaning in Austin, TX',
    h1: 'Gutter Cleaning in Austin, TX',
    description: `Gutter cleaning, downspout clearing and inspection for homes and commercial buildings in Austin, TX. Call GT Site Solutions at ${site.phone}.`,
    summary: 'Gutter debris removal, downspout clearing, inspection and minor repairs.',
    intro: [
      'Clogged gutters overflow during Texas storms and send water where it does not belong: down the siding, against the foundation and over walkways. We clear gutters and downspouts for homes and commercial buildings across Austin.',
      'While we are up there, we inspect the gutters and tell you about loose sections, leaks or damage. We handle minor repairs too.',
    ],
    included: ['Gutter debris removal', 'Downspout clearing', 'Gutter inspection', 'Minor gutter repairs'],
    idealFor: ['Homeowners', 'Commercial buildings', 'Property managers'],
    projectIds: [],
    faqs: [
      {
        q: 'Why does gutter cleaning matter?',
        a: 'When gutters clog, rainwater spills over the edge instead of draining away. That can stain siding, wear down landscaping and pool around the foundation. Clean gutters and clear downspouts carry the water where it should go.',
      },
      {
        q: 'Do you repair gutters?',
        a: 'We handle minor gutter repairs. If we find bigger damage during the inspection, we will tell you what we saw.',
      },
      {
        q: 'Can I book gutter cleaning with other services?',
        a: 'Yes. You can combine gutter cleaning with pressure washing or window cleaning in one visit.',
      },
    ],
  },
  {
    slug: 'site-cleanup',
    name: 'Site Cleanup & Debris Removal',
    title: 'Site Cleanup & Debris Haul-Off in Austin, TX',
    h1: 'Site Cleanup and Debris Removal in Austin, TX',
    description: `Job site cleanup, debris haul-off, parking lot sweeping and property maintenance for contractors and property managers in Austin, TX. Call ${site.phone}.`,
    summary: 'Job site cleanup, debris haul-off, lot sweeping and property maintenance.',
    intro: [
      'A clean site is safer and easier to work on. We clean up job sites and commercial properties across Austin, haul off the debris, and sweep parking lots so they are ready for crews, tenants or customers.',
      'For property managers, we also take on ongoing property maintenance, so the outside of the property stays as clean as the day it opened.',
    ],
    included: ['Site cleanup', 'Debris haul-off', 'Parking lot sweeping', 'Property maintenance'],
    idealFor: ['General contractors', 'Property managers', 'Commercial property owners'],
    projectIds: [17],
    faqs: [
      {
        q: 'Do you haul the debris away?',
        a: 'Yes. Debris haul-off is part of the service, so you do not need to arrange a separate pickup.',
      },
      {
        q: 'Can you handle ongoing property maintenance?',
        a: 'Yes. Tell us what the property needs and how often, and we will quote it.',
      },
      {
        q: 'Do you sweep parking lots?',
        a: 'Yes. Parking lot sweeping is part of our site services, and we can pressure wash or restripe the lot as well.',
      },
    ],
  },
  {
    slug: 'graffiti-removal',
    name: 'Graffiti Removal',
    title: 'Graffiti Removal in Austin, TX',
    h1: 'Graffiti Removal in Austin, TX',
    description: `Graffiti removal from concrete, masonry, walls and drainage structures for businesses and property managers in Austin, TX. Call GT Site Solutions at ${site.phone}.`,
    summary: 'Graffiti removal from concrete, masonry, walls and drainage structures.',
    intro: [
      'Graffiti that stays up tends to attract more. We remove it from concrete, block and brick walls, drainage structures and building exteriors across Austin.',
      'How we remove it depends on the surface and the paint. Bare concrete can take more pressure than a painted wall, so we look at each job before quoting.',
    ],
    included: [
      'Graffiti removal from concrete and masonry',
      'Building walls and exteriors',
      'Drainage structures and other infrastructure',
      'Pressure washing the surrounding surface',
    ],
    idealFor: ['Business owners', 'Property managers', 'Commercial properties'],
    projectIds: [14],
    faqs: [
      {
        q: 'Can graffiti be removed from concrete?',
        a: 'Yes. Concrete is porous, so paint soaks in, but it can usually be removed with the right cleaning method and pressure. You can see one of our concrete graffiti jobs below.',
      },
      {
        q: 'Will graffiti removal damage the surface?',
        a: 'We match the method to the surface. Painted or delicate surfaces need a gentler approach than bare concrete, which is why we look at the job before quoting.',
      },
    ],
  },
]

// Questions that apply to every service
export const commonFaqs = [
  {
    q: 'How quickly can I get a quote?',
    a: `We respond to quote requests within 24 hours. Call ${site.phone} or send the quote form.`,
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. GT Site Solutions is licensed and insured.',
  },
  {
    q: 'What areas do you serve?',
    a: `${site.serviceAreas.slice(0, -1).join(', ')} and ${site.serviceAreas[site.serviceAreas.length - 1]}. We have also taken on projects farther out, including campus housing in Waco.`,
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

