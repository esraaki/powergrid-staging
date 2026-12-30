import type { Brand } from '../types';
import { px, ALL_BADGES } from '../media';

export const ampp: Brand = {
  key: 'ampp',
  name: 'AMPP Construction',
  shortName: 'AMPP',
  logo: { onLight: '/assets/ampp-logo-dark.svg', onDark: '/assets/ampp-logo-light.svg', alt: 'AMPP Construction' },
  accent: '#D4382C',
  type: {
    heading: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
    headingWeight: 800,
    headingCase: 'uppercase',
    headingScale: 1,
    headingLeading: 0.86,
    headingTracking: '-0.01em',
    body: "'Inter', Arial, sans-serif",
    googleFonts: ['Barlow+Condensed:wght@600;700;800', 'Inter:wght@400;500;600;700'],
  },
  images: {
    hero: [px(34610698), px(34610690), px(13820148)],
    who: px(34610697),
    feature: px(16368436),
    about: px(34610696),
    approach: px(16368437),
    safety: px(13820151),
    safetyProgram: px(31460017),
    safetyTraining: px(1216589),
    safetyWide: px(25537595),
    careers: px(159358, 'construction-site-build-construction-work-159358.jpeg'),
    careersWhy: px(34610700),
    contact: px(34610709),
    cta: px(236089),
  },
  // AMPP content adapted from amppconstruction.com and its service, safety,
  // careers, about and contact pages. Existing prototype photography is retained.
  home: {
    hero: {
      eyebrow: 'American Mutual Power Partners',
      title: ['Exceptional', 'safety.', 'Reliable people.'],
      body: 'AMPP Construction works with utilities and contractors nationwide to build, maintain and restore essential electrical infrastructure.',
    },
    who: {
      heading: 'American Mutual Power Partners',
      body: 'Based in Indiana, AMPP brings experienced line crews, integrity and responsive service to power providers across the country. We put the people behind every project first.',
    },
    services: {
      title: ['Electrical', 'construction', '& restoration.'],
      intro: 'From overhead and underground distribution to emergency restoration, data center construction and substation work, AMPP delivers the infrastructure that keeps power flowing.',
    },
    feature: {
      eyebrow: 'People Matter More',
      title: ['Safety first.', 'People minded.'],
      body: 'Our crews receive CPR, first aid and OSHA 10 training, and our Good Catch program encourages employees to report hazards before an incident occurs. No production deadline comes before the safety of our people.',
      action: { label: 'Explore our safety culture', href: '/safety' },
    },
  },
  pages: {
    about: {
      heading: 'Supporting power providers across the country.',
      body: 'AMPP Construction serves utilities and contractors nationwide. Headquartered in Winchester, Indiana, our company is built on skilled field teams, responsive customer service and safe, high-quality electrical work.',
    },
    safety: {
      heading: 'Accountability starts with every crew.',
      body: 'Safety comes before production at AMPP. Our field operations are guided by defined responsibilities, training and regular oversight, from the first day on the job to every daily briefing.',
    },
    careers: {
      heading: 'Build your career with AMPP.',
      body: 'We invest in a safe, supportive and professional workplace. Whether you work on the lines, operate equipment or keep our fleet moving, your contribution matters.',
    },
    serviceLead: 'Our skilled electrical construction crews put safety and dependable service first.',
    serviceBody: 'We work with utilities, contractors and project partners to plan and carry out electrical infrastructure projects with minimal interruption.',
    ctaBody: 'Connect with AMPP to discuss your electrical construction, maintenance or restoration needs.',
  },
  services: [
    {
      slug: 'distribution-services',
      name: 'Distribution Services',
      summary: 'Overhead and underground electrical construction, maintenance and system upgrades.',
      image: px(34610704),
      detail: {
        heading: 'Reliable distribution, above and below ground.',
        paragraphs: [
          'AMPP builds and maintains electric distribution networks, helping utilities deliver dependable power from substations to customer meters. We plan and execute work with the goal of minimizing interruptions to service.',
          'Our overhead crews cover new lines, rebuilds, pole installations, voltage changes and energized work. Underground teams serve residential, commercial and urban sites with cable installation, boring, switching and fault diagnosis.',
        ],
      },
      capabilities: [
        'Overhead line builds, reconductoring and voltage conversions',
        'Pole and structure installation in wood, steel, concrete or fiberglass',
        'Energized line work, repairs and preventive maintenance',
        'Right-of-way preparation and street lighting services',
        'Round-the-clock emergency restoration',
        'Directional boring, trenching and underground residential switching',
        'Primary and secondary cable installation and pad-mounted transformers',
        'Underground troubleshooting, upgrades and repairs',
      ],
    },
    {
      slug: 'storm-restoration',
      name: 'Storm Restoration',
      summary: 'Rapid, 24/7 response to help utilities restore power after severe weather.',
      image: px(13820151),
      detail: {
        heading: 'Ready to respond when the lights go out.',
        paragraphs: [
          'When storms damage electrical infrastructure, AMPP mobilizes experienced crews and equipped vehicles to support recovery efforts. Our teams respond to hurricanes, ice storms, tornadoes and floods, even in difficult terrain.',
          'We serve utilities, cooperatives and municipal power providers across regions, working to restore distribution and transmission service safely while reducing disruption to the communities affected.',
        ],
      },
      capabilities: [
        'Emergency crew deployment at any hour',
        'Distribution and transmission system recovery',
        'Repairs on energized electrical lines',
        'On-call equipment mechanics and roadside support',
        'Fully stocked fleet and rapid equipment mobilization',
        'Field operations in challenging post-storm conditions',
      ],
    },
    {
      slug: 'data-centers',
      name: 'Data Center Facilities',
      summary: 'Electrical infrastructure and civil construction for mission-critical facilities.',
      image: px(5408005),
      detail: {
        heading: 'Power infrastructure for critical facilities.',
        paragraphs: [
          'AMPP supports data center development from initial site work through complex electrical installations. Our crews work across voltage classes to provide the dependable infrastructure these facilities require.',
          'We bring electrical and civil capabilities together, including cable systems, certified terminations, duct banks, site lighting, temporary power and construction logistics.',
        ],
      },
      capabilities: [
        'Installation of cables across low, medium and high voltages',
        'Overhead and underground electrical systems',
        'Nexans- and 3M-certified cable terminations',
        'Interior wiring and cable tray systems',
        'Duct banks, directional boring and trenching',
        'Temporary and permanent site lighting',
        'Construction power, materials procurement and logistics',
      ],
    },
    {
      slug: 'substation-transmission',
      name: 'Substation & Transmission',
      summary: 'Construction and maintenance of substations and high-voltage transmission lines.',
      image: px(8961623),
      detail: {
        heading: 'Building and maintaining the backbone of the grid.',
        paragraphs: [
          'AMPP handles substation construction and maintenance, from site preparation and foundations through steel structures, cable systems and electrical equipment installation.',
          'Our transmission teams bring high-voltage construction, energized work and line maintenance capabilities to projects that strengthen the power grid, including emergency and storm recovery.',
        ],
      },
      capabilities: [
        'Greenfield sites, foundations and structural steel erection',
        'Cable trenches, grounding grids and bus installation',
        'Installation of transformers, breakers and switches',
        'Internal and external substation maintenance',
        'Transmission engineering consultation and right-of-way preparation',
        'Pole, H-frame, steel and concrete structure installation',
        'Hot-stick work, conductor installation and reconductoring',
        '24/7 storm and emergency support',
      ],
    },
  ],
  contact: {
    address: ['PO Box 65', '810 W. Washington St.', 'Winchester, IN 47394'],
    phone: '765-305-1988',
    email: 'info@amppconstruction.com',
    emergency: '765-546-2451',
  },
  social: [
    { network: 'facebook', href: 'https://www.facebook.com/people/AMPP-Construction/100063526027464/' },
    { network: 'instagram', href: 'https://www.instagram.com/amppconstruction/' },
    { network: 'linkedin', href: 'https://www.linkedin.com/company/ampp-construction-llc/' },
  ],
  stormRosterUrl: 'https://forms.office.com/pages/responsepage.aspx?id=4xLlDJm6R0O2SAFdqG6YpjQw8kXfKUFIlktAF_b0CGlUQ1NQNEhWS1FGTjBQVE1MMURNQlFCRzNTVyQlQCN0PWcu&route=shorturl',
  privacyUrl: 'https://amppconstruction.com/privacy-policy/',
  badges: ALL_BADGES,
};
