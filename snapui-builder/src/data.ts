import { Project, ExperienceItem, ServiceItem, Testimonial } from './types';

export const projects: Project[] = [
  {
    id: 'financial-dashboard',
    title: 'Financial Dashboard System',
    subtitle: 'High-volume trading platform overhaul',
    category: 'Web Application',
    tags: ['Web Application', 'UX Design', 'Design Systems'],
    description: 'A comprehensive overhaul of a high-volume trading platform, focusing on data clarity and reducing cognitive load for power users.',
    detailDescription: 'Modern financial systems require massive data density while demanding extreme split-second precision. Our task was to redesign the entire interface from the ground up, reducing workflow errors by 40% and boosting terminal execution speed.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnQ4JSUIbYZyQpthvZZRUSasK0iJDSUMOyIpeGPRCC_bVgzb5-6e1rWnce89CHWEqNnhAokMXfDVKUk2NADZfAbNTzBLfSJ29vpqj06wDCPbTMt3MfTwV5mDFja8Y_H70YEriI7MUdvJEFPcGdl7pezKmx-6yENueZCAxlT3RCfc8xmN8_3ma3sAaFGDUUlDvNdxmmckRxL9R2-Mw1o8cef_kDNrS41eYLLO6IFMvUGK8Lr3zSw03S',
    span: 'large',
    client: 'Apex Capital Partners',
    role: 'Lead UX Designer',
    period: '8 Months (2023)',
    challenge: 'Apex traders manage millions of transactions daily across multiple high-volatile assets. The legacy system suffered from visual noise, information overload, and high friction in order entry, which resulted in costly input delays.',
    solution: 'We simplified the information hierarchy using a custom density-switchable grid. We introduced context-aware command panels, optimized keystroke workflows, and implemented soft violet data visualization systems to indicate momentum without causing cognitive fatigue.',
    results: [
      '42% reduction in order-entry entry errors',
      '31% increase in subjective workflow speed',
      'Unified design system containing over 240 structured components'
    ]
  },
  {
    id: 'aura-ecommerce',
    title: 'Aura E-Commerce',
    subtitle: 'Premium tactile retail experience',
    category: 'Mobile App',
    tags: ['Mobile App', 'E-Commerce', 'Interaction'],
    description: 'Elevating the shopping experience with fluid transitions.',
    detailDescription: 'A custom retail app that transforms traditional static grid browsing into an immersive, highly tactile story-driven experience.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7ZSwaIbPR8U-jyuJKjB3jdkoz0MCBDQ4MAuO2j_HUrPIqc7C7nsu1PkrnySv4qvdUOOeHitUIHZ0vQrZXQu5gvJ-gqxvip_he2kEilh2JOrOWbr-mkVVQTy7-4AcpTO6JZ9mWYd24BuVpnkoxNWyOhzz2H1RAsX7aCR_ga-F-jcBr4I5ukrvYB5XU3IbrX7zKsd4WIRDGc8IAnAD2ffmU8uQpvtQNSjo8GBxV6PSBoxImJgH-6iYv',
    span: 'small',
    client: 'Aura Atelier',
    role: 'Lead Interaction Designer',
    period: '5 Months (2024)',
    challenge: 'High-end brands rely on physical storefront atmosphere to command luxury premiums. Standard e-commerce platforms feel flat and clinical, failing to convey the tactile elegance of physical materials.',
    solution: 'We introduced custom physical gesture interactions, interactive ceramic rotational previews, and a typography scheme that treats empty space as a premium design asset. Animations were hand-tuned using spring physics to mimic inertia.',
    results: [
      '18% increase in average order value (AOV)',
      '65% higher customer engagement duration in-app',
      'App Store feature for Outstanding Interface Design'
    ]
  },
  {
    id: 'lumina-identity',
    title: 'Lumina Identity',
    subtitle: 'Architectural firm visual system',
    category: 'Branding',
    tags: ['Branding', 'Systems Design', 'Print'],
    description: 'Visual system for an architectural firm.',
    detailDescription: 'A spatial brand system developed for Lumina Architects, communicating structure, scale, and high-end minimalism across digital and print collateral.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBC-vWoOo9Oy-Ko8cHAveM8o1QWQkHKUsTNjU6BS1Y-SSU19UDa4cPRDKjLwSQUAg5z081ADJRremfxq2gqq0PAHrYwr7wBs4Sw0jb3ezS29J9MBKj3EGpvXbObxi_AaJy5KRiVjBwThePQMNRu49pqWEKZBWmxYFyTx0c3Q19PDTi54FKEfT6CCC85Gmt00y9WoZSOMaRCP0fyBfP_ljaG_OMj1ok-Ea1vU5G6fYCsIGpS--x0eNnL',
    span: 'small',
    client: 'Lumina Architects',
    role: 'Brand Designer',
    period: '3 Months (2023)',
    challenge: 'Lumina needed a brand voice that echoed their design principles: honest materials, clear structural grids, and breathtaking negative space. Their current branding was cluttered and dated.',
    solution: 'We designed a custom modular logo grid that aligns with architectural structures. Stationary was created using high-tactile premium paper stock with lavender foil engravings, translating physical weight into design identity.',
    results: [
      'Unified 8-office brand guidelines book',
      'Custom bespoke typeface for architectural signage',
      'Featured in Identity Design Annual 2023'
    ]
  },
  {
    id: 'echoes-framework',
    title: 'Echoes Framework',
    subtitle: 'Generative WebGL asset generator',
    category: 'Generative Art',
    tags: ['Generative Art', 'Development', 'WebGL'],
    description: 'A custom WebGL rendering engine built to generate lightweight, brand-aligned visual assets for modern web platforms.',
    detailDescription: 'A framework that transforms real-time user browser mouse inputs and site states into interactive ambient visual systems. Ideal for luxury landing pages requiring dynamic abstract imagery.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACZRcPmOrTIFMMdXh2wmgvX-TSGethb2AjCycAc2_EjCKOqy4md98ChbCpoRgPC5RVe4tBSo9eX6bJuYJvne_Q-N15JKZJkc80cCiSf-L_z7WZRzHMrDfSoOqXAp4qnGnVzGwO5pb5vubF6DAaTvpAfZuOUwytwYzUGqrvFuwUsqSY6ZR3F1Kj8rGxh6p5aEellG77U11H-FbzipneKhtl-LvGCwwO1BYGmWb5PluYa1MElWvaLihy',
    span: 'large',
    client: 'Internal R&D / Open Source',
    role: 'Creative Developer',
    period: '12 Months (2022-2023)',
    challenge: 'Images and videos slow down page load times significantly and are not reactive. Standard vector animations look vector-drawn and lack organic, physical depth.',
    solution: 'We built a custom GPU-accelerated mathematical fluid simulator that runs dynamically inside canvas containers. The colors are automatically bound to the site CSS variables, keeping the generative visuals perfectly in brand sync.',
    results: [
      'Zero external asset load overhead (9kb package)',
      '60 FPS dynamic performance on legacy mobile devices',
      'Over 4,500 GitHub Stars on open source release'
    ]
  }
];

export const featuredProjects = [
  {
    id: 'fintech-dashboard-ui',
    title: 'Fintech Dashboard UI',
    category: 'Web Application & Design System',
    tags: ['Web Application', 'Design System'],
    description: 'Web Application & Design System',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3iGDpmzIBuVzhFJ5e09_EVMdfDT4vt4nbuxvpIb3PW-qka_ftyHe4HrALbJgru4lZsHlFQ__3Gj9QSmYsBnno1ssZgOCNGRL-uTLERGAN5bW9NujCzfEnykf6Xpi2co_g1_dTsCGRZmx88JGXC2DL0yNac8eua2u3PAWT0vjirPc4MhkwyjvajQWsKNAclvVwFjCKiinfFln4Ul_nXfZbjXh23V1DjUTDq7qSWKlSEhR6EdSUrXNF',
    detailDescription: 'A premium, high-density visualization system for fintech trading terminals, combining soft lavender hues with high-efficiency dashboards.',
    client: 'Quantico Fund',
    role: 'UX Designer',
    period: '4 Months (2024)'
  },
  {
    id: 'aura-wellness',
    title: 'Aura Wellness',
    category: 'iOS App Design',
    tags: ['Mobile App', 'Wellness', 'UI Design'],
    description: 'iOS App Design',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcgdsqxBCipmhi3XTGeGeBYKR9feLDLP-sMp7LUw6xAUydjawH9p2ZE0PqcJPUvQjCetcwbkdbmH9WyKfDsac_qlSKe_R9J47hlD7wLqu-a5wTx9yM7pyht7fbLRmG5gVAPdCSqvZChF47qBxjDCcRd-PB0BI594JlO5O6rDW6id0lyTWFF0FeZoQXJSTVkSsmx4g90goADC6n8gvgyvjGqPsVZlguvwdOsxOgc8mBgFJSOzhj4RBQ',
    detailDescription: 'An elegant mindfulness tracker app targeting health-conscious professionals. Uses responsive color waves and seamless micro-gestures.',
    client: 'Aura Wellness Inc',
    role: 'Lead App Designer',
    period: '6 Months (2023)'
  }
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Product Designer',
    company: 'Nexus Technologies',
    location: 'San Francisco, CA',
    period: '2021 — PRESENT',
    details: 'Leading the design system architecture and core product workflows for an enterprise data platform. Established new visual standards that increased user efficiency by 30%. Mentoring junior designers and coordinating seamlessly with front-end engineering teams to ensure pixel-perfect implementation.',
    isCurrent: true
  },
  {
    id: 'exp-2',
    role: 'UI/UX Designer',
    company: 'Studio Minimal',
    location: 'New York, NY',
    period: '2018 — 2021',
    details: 'Crafted high-end brand identities and e-commerce experiences for premium consumer electronics. Focused heavily on micro-interactions, fluid animations, and rigorous grid layouts.',
    isCurrent: false
  },
  {
    id: 'exp-3',
    role: 'Junior Designer',
    company: 'Creative Agency Alpha',
    location: 'Austin, TX',
    period: '2015 — 2018',
    details: 'Assisted in the production of digital assets, wireframing, and user research. Developed a strong foundation in visual hierarchy and typography.',
    isCurrent: false
  }
];

export const services: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Product Strategy & UX',
    iconName: 'Compass',
    description: 'Mapping business goals to user needs through rigorous research, workflow mapping, and structural wireframing.',
    capabilities: ['User Research', 'Information Architecture', 'User Journey Mapping', 'Interactive Wireframes']
  },
  {
    id: 'srv-2',
    title: 'High-Fidelity UI Design',
    iconName: 'Cpu',
    description: 'Crafting pixel-perfect, modern visual interfaces that communicate trust, luxury, and clarity.',
    capabilities: ['Custom Typography Pairing', 'Grid System Architecture', 'Light/Dark Theme Tuning', 'Prototyping']
  },
  {
    id: 'srv-3',
    title: 'Interactive Design Systems',
    iconName: 'Layers',
    description: 'Building fully documented component libraries that empower developers to ship pristine screens instantly.',
    capabilities: ['Figma Token Architecture', 'Component Documentation', 'Cross-Platform Alignment', 'Tailwind Tuning']
  },
  {
    id: 'srv-4',
    title: 'Creative Web Technology',
    iconName: 'CodeXml',
    description: 'Implementing custom interactive animations, WebGL canvas systems, and front-end code prototypes.',
    capabilities: ['Vite & React Execution', 'Tailwind Integration', 'Motion Micro-Animations', 'Responsive Audits']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    quote: "Their obsession with spatial grids and typographic margins transformed our complex terminal into a tool our clients actually enjoy using.",
    author: "Marcus Vance",
    role: "VP of Product",
    company: "Apex Capital Partners"
  },
  {
    id: 'test-2',
    quote: "They designed Aura E-Commerce with a level of attention to detail that is rare in today's digital landscape. Spring transitions feel physical and organic.",
    author: "Clara S.",
    role: "Creative Director",
    company: "Aura Atelier"
  }
];
