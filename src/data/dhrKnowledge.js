// Curated, offline-first knowledge base for the Darjeeling Himalayan Railway.
// Single source of truth used by retrieval, the journey timeline, and the
// geolocation matcher.
//
// NOTE ON EXTRA FIELDS:
// `coordinates` are approximate town-centre coordinates used only to find the
// nearest known stop for the "Use My Location" demo feature — they are not
// survey-grade and are not used for navigation.
// `elevation` is included only where it's a widely-cited, low-risk figure;
// left out entirely where we weren't confident, rather than guessing.
// `suggestedQuestion` powers the one-tap "ask about this" buttons.

export const dhrKnowledge = [
  {
    id: 'overview',
    title: 'Darjeeling Himalayan Railway',
    category: 'Overview',
    keywords: [
      'dhr',
      'darjeeling himalayan railway',
      'toy train',
      'overview',
      'history',
      'railway',
      'narrow gauge',
      'introduction',
      'about the railway',
    ],
    description:
      'The Darjeeling Himalayan Railway (DHR) is a narrow-gauge mountain railway linking the plains near Siliguri to the hill town of Darjeeling in West Bengal. Popularly called the "Toy Train," it runs on a 2-foot (610 mm) gauge track and climbs roughly 2,000 metres over about 88 kilometres, winding through forests, tea gardens, and small hill towns.',
    facts: [
      'Runs on a 2-foot narrow gauge, one of the narrowest still in regular service.',
      'Covers about 88 km between the plains and Darjeeling.',
      'Still uses a mix of diesel and heritage steam power for different services.',
    ],
    suggestedQuestion: 'What makes the DHR special?',
  },
  {
    id: 'siliguri',
    title: 'Siliguri',
    category: 'Station',
    keywords: [
      'siliguri',
      'starting point',
      'gateway',
      'plains',
      'junction',
      'new jalpaiguri',
      'njp',
      'start of the journey',
    ],
    description:
      'Siliguri is the bustling plains town where the DHR journey effectively begins, close to New Jalpaiguri (NJP), the main broad-gauge railhead. From here the toy train climbs steadily out of the flatlands and into the Himalayan foothills.',
    facts: [
      'Sits close to New Jalpaiguri (NJP), the region\u2019s main broad-gauge station.',
      'Acts as the gateway town between the plains and the eastern Himalayas.',
      'The climb in elevation becomes noticeable soon after leaving this stretch.',
    ],
    coordinates: { lat: 26.7271, lng: 88.3953 },
    elevation: '~120 m',
    suggestedQuestion: 'How does the journey begin here?',
  },
  {
    id: 'sukna',
    title: 'Sukna',
    category: 'Station',
    keywords: [
      'sukna',
      'foothills',
      'first hill station',
      'forest',
      'mahananda',
      'wildlife sanctuary',
      'gateway to hills',
    ],
    description:
      'Sukna marks the point where the railway leaves the plains and enters the forested foothills. It sits near the Mahananda Wildlife Sanctuary, and this is where the track\u2019s gradient and curves begin in earnest.',
    facts: [
      'One of the first stations where the hill climb visibly begins.',
      'Located near the Mahananda Wildlife Sanctuary.',
      'The surrounding forest is home to elephants, so trains move carefully here.',
    ],
    coordinates: { lat: 26.8058, lng: 88.3466 },
    suggestedQuestion: 'Why does the climb start here?',
  },
  {
    id: 'rangtong',
    title: 'Rangtong',
    category: 'Station',
    keywords: ['rangtong', 'small station', 'halt', 'forest station', 'quiet stop'],
    description:
      'Rangtong is a small, quiet station along the steep forested section of the climb. It is less visited than the larger towns but is part of the continuous ascent between Sukna and Tindharia.',
    facts: [
      'A modest halt along one of the steepest stretches of the route.',
      'Surrounded by dense hillside forest.',
      'Reflects the many small stations that keep the line running village to village.',
    ],
    coordinates: { lat: 26.8420, lng: 88.3280 },
  },
  {
    id: 'tindharia',
    title: 'Tindharia',
    category: 'Workshop',
    keywords: [
      'tindharia',
      'workshop',
      'loco shed',
      'repair',
      'maintenance',
      'engine workshop',
      'locomotive workshop',
    ],
    description:
      'Tindharia is home to the DHR\u2019s main locomotive workshop, where many of the railway\u2019s steam and diesel engines are serviced and repaired. It has been central to keeping the historic fleet running for well over a century.',
    facts: [
      'Houses the primary workshop that maintains DHR locomotives.',
      'Skilled workshop staff keep century-old steam engine designs running.',
      'Considered one of the technical hearts of the railway, not just a station.',
    ],
    coordinates: { lat: 26.9020, lng: 88.3103 },
    suggestedQuestion: 'What happens at the Tindharia workshop?',
  },
  {
    id: 'kurseong',
    title: 'Kurseong',
    category: 'Town',
    keywords: [
      'kurseong',
      'white orchids',
      'ridge',
      'bazaar',
      'nh10',
      'road sharing',
      'town on the route',
    ],
    description:
      'Kurseong is a lively hill town known as the "Land of White Orchids." Here the railway famously runs alongside the road, weaving through the town\u2019s bazaar with vehicles and pedestrians close on either side.',
    facts: [
      'Nicknamed the "Land of White Orchids."',
      'The train shares road space with traffic through the town centre.',
      'A popular stop for food and a stretch of legs on the journey.',
    ],
    coordinates: { lat: 26.8790, lng: 88.2823 },
    elevation: '~1,458 m',
    suggestedQuestion: 'Why does the train share the road here?',
  },
  {
    id: 'sonada',
    title: 'Sonada',
    category: 'Station',
    keywords: ['sonada', 'monastery', 'quiet station', 'tea gardens', 'calm stop'],
    description:
      'Sonada is a calmer station surrounded by tea gardens and forest, with a nearby Buddhist monastery adding to the area\u2019s peaceful character. It sits on the higher, cooler stretch of the route as the train nears Ghum.',
    facts: [
      'Located in a quieter, tea-garden-lined stretch of the line.',
      'Close to a local Buddhist monastery.',
      'One of the last major stops before the climb\u2019s highest point.',
    ],
    coordinates: { lat: 26.9927, lng: 88.2557 },
  },
  {
    id: 'ghum',
    title: 'Ghum',
    category: 'Station',
    keywords: [
      'ghum',
      'highest station',
      'highest railway station in india',
      'museum',
      'dhr museum',
      'elevation',
      'what is special about ghum',
      'important',
    ],
    description:
      'Ghum is the highest railway station on the DHR and among the highest in India, sitting at roughly 2,258 metres (about 7,407 feet) above sea level. It houses a small heritage museum on the history and engineering of the railway.',
    facts: [
      'The highest station on the DHR route, at roughly 2,258 metres elevation.',
      'Home to a small museum covering the railway\u2019s history and locomotives.',
      'Marks the point where the line is at its coolest and thinnest air.',
    ],
    coordinates: { lat: 27.0016, lng: 88.2497 },
    elevation: '~2,258 m',
    suggestedQuestion: 'Why is Ghum important?',
  },
  {
    id: 'batasia-loop',
    title: 'Batasia Loop',
    category: 'Engineering',
    keywords: [
      'batasia loop',
      'loop',
      'spiral',
      'war memorial',
      'gorkha memorial',
      'why does the train loop here',
      'why does the train loop',
    ],
    description:
      'The Batasia Loop is a spiral loop in the track just before Darjeeling, built so the railway can lose height gradually without an impossibly steep straight descent. The train circles around itself, and the loop also houses a war memorial honouring Gorkha soldiers.',
    facts: [
      'Lets the train descend gradually by looping the track back over itself.',
      'Built to manage elevation change without a steep, unsafe gradient.',
      'The loop\u2019s garden includes a war memorial for Gorkha soldiers.',
    ],
    coordinates: { lat: 27.0089, lng: 88.2564 },
    elevation: '~2,020 m',
    suggestedQuestion: 'Why does the train loop here?',
  },
  {
    id: 'z-reverses',
    title: 'Z-Reverses',
    category: 'Engineering',
    keywords: [
      'z reverse',
      'z-reverse',
      'reverses',
      'zigzag',
      'zig-zag',
      'reverse direction',
      'agony point',
      'switchback',
      'why does the train reverse',
      'what are z-reverses',
    ],
    description:
      'On some of the steepest sections, the DHR uses "Z-reverses" (zigzag switchbacks) instead of loops. The train runs forward onto a short spur, then reverses onto another section of track, effectively climbing in a zigzag pattern rather than a full circle.',
    facts: [
      'A zigzag technique used where a full loop would need too much space.',
      'The train changes direction on short spurs to gain height in stages.',
      'One of the most famous zigzag points is known locally as Agony Point.',
    ],
    suggestedQuestion: 'What are Z-reverses?',
  },
  {
    id: 'steam-locomotives',
    title: 'B-Class Steam Locomotives',
    category: 'Rolling Stock',
    keywords: [
      'steam locomotive',
      'steam engine',
      'steam engines',
      'b class',
      'b-class',
      'joy ride',
      'heritage steam',
      'coal',
      'saddle tank',
      'tell me about steam engines',
    ],
    description:
      'The DHR\u2019s B-Class steam locomotives are small, coal-fired saddle-tank engines first introduced in the late 1800s. They are still used today for the heritage "joy ride" service between Kurseong and Darjeeling, and are one of the railway\u2019s most iconic sights.',
    facts: [
      'Small, coal-fired saddle-tank engines dating back to the 1880s\u20131920s.',
      'Still run heritage joy rides, mainly on the Kurseong\u2013Darjeeling stretch.',
      'A key reason the line is recognised as a living railway heritage site.',
    ],
    suggestedQuestion: 'Tell me about the B-Class steam locomotive.',
  },
  {
    id: '1881-opening',
    title: 'The 1881 Opening',
    category: 'History',
    keywords: [
      '1881',
      'opening',
      'opened',
      'inaugurated',
      'construction started',
      '1879',
      'what happened in 1881',
    ],
    description:
      'Construction on the DHR began around 1879, and the line was completed and opened for full public service in 1881. It was built to move people and goods, particularly tea, between Darjeeling and the plains far more easily than existing cart roads allowed.',
    facts: [
      'Construction began around 1879 on very difficult mountain terrain.',
      'The full line opened for public service in 1881.',
      'It replaced slow cart-road transport between the hills and the plains.',
    ],
    suggestedQuestion: 'What happened in 1881?',
  },
  {
    id: 'unesco-1999',
    title: 'UNESCO World Heritage 1999',
    category: 'History',
    keywords: [
      'unesco',
      '1999',
      'world heritage',
      'mountain railways of india',
      'heritage site',
      'what happened in 1999',
      'why is dhr unesco',
    ],
    description:
      'In 1999, the Darjeeling Himalayan Railway was recognised as a UNESCO World Heritage Site under "Mountain Railways of India," honouring its engineering achievement and continued operation in extremely challenging terrain.',
    facts: [
      'Declared a UNESCO World Heritage Site in 1999.',
      'Listed under the "Mountain Railways of India" designation.',
      'Recognised for both its engineering and its continued, living operation.',
    ],
    suggestedQuestion: 'Why is DHR UNESCO heritage?',
  },
  {
    id: 'darjeeling',
    title: 'Darjeeling',
    category: 'Terminus',
    keywords: [
      'darjeeling',
      'terminus',
      'final stop',
      'end of the line',
      'tea capital',
      'hill station',
    ],
    description:
      'Darjeeling is the final destination of the railway, a hill station famous for its tea gardens, colonial-era architecture, and views of the Kanchenjunga range. The DHR line ends here after its long climb from the plains.',
    facts: [
      'The terminus station of the entire DHR route.',
      'Well known worldwide for its tea gardens and hill-station character.',
      'Offers views toward the Kanchenjunga range on clear days.',
    ],
    coordinates: { lat: 27.0410, lng: 88.2663 },
    elevation: '~2,050 m',
    suggestedQuestion: 'What is the final stop like?',
  },
];

export const ROUTE_STOP_IDS = [
  'siliguri',
  'sukna',
  'rangtong',
  'tindharia',
  'kurseong',
  'sonada',
  'ghum',
  'batasia-loop',
  'darjeeling',
];

export const journeyRoute = ROUTE_STOP_IDS
  .map((id) => dhrKnowledge.find((entry) => entry.id === id))
  .filter(Boolean);

export function getKnowledgeById(id) {
  return dhrKnowledge.find((entry) => entry.id === id) || null;
}