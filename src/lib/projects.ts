export type ProjectPhoto = { src: string; alt: string; label: string }

export type Project = {
  id: number
  category: 'commercial' | 'residential'
  title: string
  location: string
  date: string
  imageAlt?: string
  photos?: ProjectPhoto[]
  beforeImage?: string
  afterImage: string
  description: string
  services: string[]
  highlight?: boolean
  wide?: boolean
  composite?: boolean
}

export const projects: Project[] = [
  {
    "id": 21,
    "category": "commercial",
    "title": "Multi-Story Soft Washing & Window Cleaning",
    "location": "Steiner Ranch, Austin, TX",
    "date": "",
    "afterImage": "/projects/steiner-ranch-commercial-cleaning-two-lifts.webp",
    "imageAlt": "Two aerial lifts working on a multi-story property in Steiner Ranch, Austin",
    "description": "Commercial soft washing and exterior window cleaning for a multi-story property in Steiner Ranch, with aerial lifts used to reach upper floors and architectural features.",
    "services": [
      "Soft Washing",
      "Window Cleaning",
      "Aerial Lift Access"
    ],
    "photos": [
      {
        "src": "/projects/steiner-ranch-building-window-cleaning-lift.webp",
        "alt": "Aerial lift reaching upper windows of a multi-story building in Steiner Ranch",
        "label": "Lift access"
      },
      {
        "src": "/projects/steiner-ranch-upper-floor-lift-access.webp",
        "alt": "Tracked aerial lift accessing upper-level windows in Steiner Ranch",
        "label": "Upper-level access"
      },
      {
        "src": "/projects/steiner-ranch-roofline-soft-washing.webp",
        "alt": "Technician washing roofline and exterior features from an aerial lift in Steiner Ranch",
        "label": "Roofline washing"
      },
      {
        "src": "/projects/steiner-ranch-building-soft-washing.webp",
        "alt": "Technician soft washing multi-story building exterior from ground level in Steiner Ranch",
        "label": "Soft washing"
      },
      {
        "src": "/projects/steiner-ranch-exterior-washing-lift.webp",
        "alt": "Commercial exterior washing from an aerial lift in Steiner Ranch",
        "label": "Exterior washing"
      },
      {
        "src": "/projects/steiner-ranch-commercial-cleaning-two-lifts.webp",
        "alt": "Two aerial lifts working on a multi-story property in Steiner Ranch, Austin",
        "label": "Two-lift operation"
      }
    ]
  },
  {
    "id": 16,
    "category": "commercial",
    "title": "New Construction Bank – Parking Lot Cleaning & Striping",
    "location": "Georgetown, TX",
    "date": "",
    "afterImage": "/projects/georgetown-bank-ada-parking-striping-after-2.webp",
    "imageAlt": "Finished accessible parking markings, wheel stops and red fire lane at a Georgetown bank",
    "beforeImage": "/projects/georgetown-bank-parking-lot-before-2.webp",
    "description": "Exterior site preparation for the newly constructed Wells Fargo bank in Georgetown, including concrete pressure washing, new parking lot striping, wheel stop installation and ADA parking signage.",
    "services": [
      "Pressure Washing",
      "Parking Lot Striping",
      "Wheel Stops",
      "ADA Signage"
    ],
    "photos": [
      {
        "src": "/projects/georgetown-bank-parking-lot-before-1.webp",
        "alt": "Concrete bank parking lot at the start of pressure washing in Georgetown, Texas",
        "label": "Before / start"
      },
      {
        "src": "/projects/georgetown-bank-parking-lot-striping-after-1.webp",
        "alt": "Fresh white parking stall stripes and red pavement markings at a Georgetown bank",
        "label": "After"
      },
      {
        "src": "/projects/georgetown-bank-parking-lot-before-2.webp",
        "alt": "Unstriped concrete parking lot beside the bank entrance in Georgetown",
        "label": "Before"
      },
      {
        "src": "/projects/georgetown-bank-ada-parking-striping-after-2.webp",
        "alt": "Finished accessible parking markings, wheel stops and red fire lane at a Georgetown bank",
        "label": "After"
      }
    ]
  },
  {
    "id": 17,
    "category": "commercial",
    "title": "Church Remodel – Parking Lot Cleanup",
    "location": "Georgetown, TX",
    "date": "",
    "afterImage": "/projects/georgetown-church-parking-lot-pressure-washing.webp",
    "imageAlt": "Pressure washing church concrete parking stalls in Georgetown",
    "description": "Exterior cleanup for a church remodel in Georgetown, including parking lot sweeping, wheel stop removal and pavement pressure washing.",
    "services": [
      "Parking Lot Sweeping",
      "Pressure Washing",
      "Wheel Stop Removal"
    ],
    "photos": [
      {
        "src": "/projects/georgetown-church-parking-lot-cleaning-start.webp",
        "alt": "Church parking lot with dirt and faded markings at the start of cleaning in Georgetown",
        "label": "Start of cleaning"
      },
      {
        "src": "/projects/georgetown-church-parking-lot-pressure-washing.webp",
        "alt": "Pressure washing church concrete parking stalls in Georgetown",
        "label": "During cleaning"
      },
      {
        "src": "/projects/georgetown-church-wheel-stop-removal-before.webp",
        "alt": "Debris and wheel stops beside a Georgetown church before cleanup",
        "label": "Before"
      },
      {
        "src": "/projects/georgetown-church-asphalt-pressure-washing.webp",
        "alt": "Asphalt parking spaces undergoing pressure washing beside a Georgetown church",
        "label": "During cleaning"
      },
      {
        "src": "/projects/georgetown-church-debris-before.webp",
        "alt": "Dirt and debris on pavement beside a Georgetown church before cleaning",
        "label": "Before"
      },
      {
        "src": "/projects/georgetown-church-asphalt-cleaning-progress.webp",
        "alt": "Cleaned wet asphalt parking area beside the Georgetown church during the job",
        "label": "During cleaning"
      }
    ]
  },
  {
    "id": 18,
    "category": "commercial",
    "title": "Medical Clinic Parking Lot Project",
    "location": "Round Rock, TX",
    "date": "",
    "afterImage": "/projects/round-rock-medical-parking-lot-after.webp",
    "imageAlt": "Round Rock medical property asphalt parking lot after the project",
    "beforeImage": "/projects/round-rock-medical-parking-lot-before.webp",
    "description": "Before-and-after views of a parking lot project at a medical clinic in Round Rock.",
    "services": [
      "Parking Lot Maintenance"
    ],
    "photos": [
      {
        "src": "/projects/round-rock-medical-parking-lot-before.webp",
        "alt": "Round Rock medical property parking lot before the project",
        "label": "Before"
      },
      {
        "src": "/projects/round-rock-medical-parking-lot-after.webp",
        "alt": "Round Rock medical property asphalt parking lot after the project",
        "label": "After"
      }
    ]
  },
  {
    "id": 19,
    "category": "commercial",
    "title": "Asphalt Parking Lot Pressure Washing",
    "location": "Manor, TX",
    "date": "",
    "afterImage": "/projects/manor-asphalt-parking-lot-pressure-washing.webp",
    "imageAlt": "Crew pressure washing asphalt parking lot in Manor, Texas",
    "description": "Commercial asphalt parking lot pressure washing in Manor, with photos showing the pavement before and during cleaning.",
    "services": [
      "Pressure Washing",
      "Parking Lot Cleaning"
    ],
    "photos": [
      {
        "src": "/projects/manor-asphalt-parking-lot-before.webp",
        "alt": "Dirt-covered asphalt parking stalls before cleaning in Manor, Texas",
        "label": "Before"
      },
      {
        "src": "/projects/manor-asphalt-parking-lot-pressure-washing.webp",
        "alt": "Crew pressure washing asphalt parking lot in Manor, Texas",
        "label": "During cleaning"
      }
    ]
  },
  {
    "id": 20,
    "category": "commercial",
    "title": "Medical Center Window Cleaning",
    "location": "Kerrville, TX",
    "date": "",
    "afterImage": "/projects/kerrville-medical-center-boom-lift.webp",
    "imageAlt": "Technician using a boom lift at a multi-story Kerrville medical center",
    "description": "Commercial exterior window cleaning at a medical center in Kerrville, with boom lift access and water-fed pole cleaning.",
    "services": [
      "Window Cleaning",
      "Aerial Lift Access"
    ],
    "photos": [
      {
        "src": "/projects/kerrville-medical-center-boom-lift.webp",
        "alt": "Technician using a boom lift at a multi-story Kerrville medical center",
        "label": "Lift access"
      },
      {
        "src": "/projects/kerrville-medical-center-water-fed-window-cleaning.webp",
        "alt": "Technician cleaning exterior medical center windows with a water-fed pole in Kerrville",
        "label": "Water-fed pole"
      }
    ]
  },
  {
    id: 1,
    category: 'commercial',
    title: 'New Construction Window Cleaning',
    location: 'Austin, TX',
    date: '',
    afterImage: '/before-after/BenzAfter.png',
    description:
      'Post-construction window cleaning to remove adhesive, dust and construction debris from all glass before opening.',
    services: ['Window Cleaning', 'Construction Cleaning'],
    highlight: true,
  },
  {
    id: 2,
    category: 'commercial',
    title: 'Office Exterior Cleaning',
    location: 'Austin, TX',
    date: 'March 2024',
    beforeImage: '/before-after/Before1.jpg',
    afterImage: '/before-after/After1.jpg',
    description:
      'Complete campus exterior cleaning including buildings, walkways, and outdoor areas',
    services: ['Pressure Washing', 'Window Cleaning'],
  },
  {
    id: 3,
    category: 'commercial',
    title: 'QuikTrip Store Exterior',
    location: 'Austin, TX',
    date: 'February 2024',
    afterImage: '/before-after/QuikTrip.jpeg',
    description:
      'Complete exterior pressure washing and facade cleaning for QuikTrip convenience store',
    services: ['Pressure Washing', 'Facade Cleaning', 'Window Cleaning'],
  },
  {
    id: 4,
    category: 'commercial',
    title: 'Baylor Campus Housing Remodel',
    location: 'Waco, TX',
    date: 'January 2024',
    afterImage: '/before-after/HistoricBuilding.jpeg',
    description:
      'Complete exterior window cleaning for campus housing at Baylor University',
    services: ['Pressure Washing', 'Facade Cleaning'],
  },
  {
    id: 5,
    category: 'commercial',
    title: 'Corporate Office Building',
    location: 'Austin, TX',
    date: 'December 2023',
    afterImage: '/before-after/CorprateOffice.jpeg',
    description:
      'High-rise window cleaning and facade maintenance for corporate office building',
    services: ['High-Rise Windows', 'Facade Cleaning', 'Pressure Washing'],
  },
  {
    id: 6,
    category: 'residential',
    title: 'Modern Residential Home',
    location: 'Austin, TX',
    date: 'November 2023',
    afterImage: '/before-after/ResedentialHome.png',
    description:
      'Complete exterior cleaning for modern residential home including pressure washing and window cleaning',
    services: ['Pressure Washing', 'Window Cleaning', 'Exterior Soft Wash'],
    wide: true,
  },
  {
    id: 7,
    category: 'commercial',
    title: 'Sidewalk & Walkway Cleaning',
    location: 'Austin, TX',
    date: 'March 2025',
    afterImage: '/before-after/3D90B1D5-7FA2-4804-8EB2-B116E6E733CD.png',
    description: 'Concrete sidewalk pressure washing removing built-up grime and discoloration.',
    services: ['Pressure Washing', 'Surface Cleaning'],
    composite: true,
  },
  {
    id: 8,
    category: 'commercial',
    title: 'Commercial Parking Lot Cleaning',
    location: 'Austin, TX',
    date: 'March 2025',
    afterImage: '/before-after/15A7F180-1CD4-4533-8763-ABEEEAA90A11.png',
    description: 'Full commercial parking lot and loading area pressure washing restoration.',
    services: ['Pressure Washing', 'Parking Lot Cleaning'],
    composite: true,
  },
  {
    id: 9,
    category: 'commercial',
    title: 'Parking Garage Floor Cleaning',
    location: 'Austin, TX',
    date: 'March 2025',
    afterImage: '/before-after/42E3A0D6-020A-4E09-8AC4-58C74F76FD13.png',
    description: 'Deep cleaning of multi-level parking garage floors removing oil and grime.',
    services: ['Pressure Washing', 'Concrete Cleaning'],
    composite: true,
  },
  {
    id: 10,
    category: 'residential',
    title: 'Stepping Stone Pathway Restoration',
    location: 'Austin, TX',
    date: 'March 2025',
    afterImage: '/before-after/2738C768-BD3D-4EC5-A19C-54D0394BC216.png',
    description: 'Residential pathway cleaning restoring stepping stones to like-new condition.',
    services: ['Pressure Washing', 'Surface Cleaning'],
    composite: true,
  },
  {
    id: 11,
    category: 'commercial',
    title: 'Commercial Glass & Window Cleaning',
    location: 'Austin, TX',
    date: 'April 2025',
    afterImage: '/before-after/86749437-B50D-433A-A5C3-414191E14952.png',
    description: 'Streak-free commercial glass and storefront window cleaning.',
    services: ['Window Cleaning', 'Glass Restoration'],
    composite: true,
  },
  {
    id: 14,
    category: 'commercial',
    title: 'Graffiti Removal',
    location: 'Austin, TX',
    date: 'April 2025',
    afterImage: '/before-after/A787F809-5D7A-46BF-A68C-3162D35CDEC9.png',
    description: 'Complete graffiti removal from concrete drainage infrastructure.',
    services: ['Pressure Washing', 'Graffiti Removal'],
    composite: true,
  },
  {
    id: 15,
    category: 'commercial',
    title: 'Exterior Window Cleaning',
    location: 'Austin, TX',
    date: 'April 2025',
    afterImage: '/before-after/A4437A92-BA5B-4D46-B5CA-490F6060A49B.png',
    description: 'Multi-pane exterior window cleaning delivering crystal clear results.',
    services: ['Window Cleaning', 'Facade Cleaning'],
    composite: true,
  },
]

