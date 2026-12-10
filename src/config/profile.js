const roles = ['Web Developer', 'Creative Coder', '3D on the Web'];
const journey = [
  { period: 'Start', title: 'Web Fundamentals', description: 'Built responsive websites with HTML, CSS, and JavaScript.' },
  { period: 'Current', title: 'Interactive Scenes', description: 'Uses camera movement, lighting, and 3D models to tell a story.' },
];
export const profile = {
  name: 'Alex Aditya', aliases: ['Alex'], primaryRole: roles[0], roles, rotatingRoles: roles,
  interests: ['Web', 'Design', '3D'], intro: 'I build websites and experiment with 3D on the web.',
  longIntro: 'This portfolio uses animated rooms to show my work and interests.',
  biography: { whoIAm: 'I am Alex Aditya, a web developer.', aliases: 'This is a sample profile.', journey: 'I started with website prototypes.', focus: 'I am exploring camera movement and UI.' },
  location: { english: 'Indonesia', indonesian: 'Indonesia' }, hobby: '3D illustration', email: '',
  skills: [{ name: 'JavaScript', percentage: 85, description: 'Builds web interactions.' }, { name: 'Three.js', percentage: 70, description: 'Builds interactive scenes.' }, { name: 'CSS', percentage: 75, description: 'Builds responsive layouts.' }],
  journey, timeline: journey.map(({ period, title, description }) => ({ year: period, title, text: description })),
  contact: { heading: 'Let’s Collaborate', supporting: 'Connect to discuss a web project.', helper: 'The form opens your email application.' },
  beyond: 'I like working out how typography, color, and motion work together.',
  footer: { title: 'Digital Footprint', credit: 'An interactive portfolio by Alex Aditya.', aliases: 'Creative development and 3D experiments.', journey: 'From static layouts to interactive scenes.', copyright: '© Alex Aditya.', technology: 'Built with Three.js.', indonesian: 'Eksperimen portofolio interaktif.' },
  whatsapp: { display: 'Add a contact number', url: '' },
  tiktok: { username: 'Motion Study', description: 'A sample graphic for the gallery.', url: '' },
  linkedin: { label: 'Professional Profile', description: 'Add a public profile if you use one.', url: '' },
  depoizon: { label: 'Studio Alex', description: 'A sample identity for the portfolio.' },
  links: { email: '', whatsapp: '', tiktok: '', linkedin: '' },
  assets: { logo: import.meta.env.BASE_URL + 'assets/demo/brand.webp', tiktok: import.meta.env.BASE_URL + 'assets/demo/gallery.webp' },
};
