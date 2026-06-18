import axios from 'axios'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY
const BASE_URL = import.meta.env.VITE_NEWS_BASE_URL

const today = new Date()
const fmt = (d) => d.toISOString()

function daysAgo(n, h = 0) {
  const d = new Date(today)
  d.setDate(d.getDate() - n)
  d.setHours(h, Math.floor(Math.random() * 59), 0, 0)
  return fmt(d)
}

export const CHANNELS = [
  { id: 'all',       label: 'All Sources' },
  { id: 'bbc',       label: 'BBC News' },
  { id: 'reuters',   label: 'Reuters' },
  { id: 'ndtv',      label: 'NDTV' },
  { id: 'thehindu',  label: 'The Hindu' },
  { id: 'techcrunch',label: 'TechCrunch' },
  { id: 'espn',      label: 'ESPN' },
  { id: 'nasa',      label: 'NASA' },
  { id: 'bloomberg', label: 'Bloomberg' },
  { id: 'guardian',  label: 'The Guardian' },
  { id: 'wired',     label: 'Wired' },
  { id: 'mint',      label: 'Mint' },
]

export const MOCK_ARTICLES = [
  // --- TODAY ---
  {
    url: 'https://www.bbc.com/news/world',
    title: 'G7 leaders agree on new framework to regulate artificial intelligence globally',
    description: 'Leaders from the world\'s seven largest economies reached a landmark agreement on Thursday to establish binding regulations for AI systems, citing risks to democracy and employment.',
    urlToImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80',
    source: { name: 'BBC News', id: 'bbc' },
    publishedAt: daysAgo(0, 8),
    category: 'general',
    author: 'James Landale',
  },
  {
    url: 'https://www.ndtv.com/india-news',
    title: 'India\'s GDP growth hits 8.4% in Q4, fastest among major economies',
    description: 'India\'s economy grew at 8.4% in the January-March quarter, cementing its position as the fastest-growing major economy in the world, according to data released by the Ministry of Statistics.',
    urlToImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    source: { name: 'NDTV', id: 'ndtv' },
    publishedAt: daysAgo(0, 9),
    category: 'business',
    author: 'Sunetra Choudhury',
  },
  {
    url: 'https://techcrunch.com',
    title: 'Apple announces M4 Ultra chip with 32-core CPU and 80-core GPU',
    description: 'Apple unveiled its most powerful chip yet at WWDC, the M4 Ultra, which combines two M4 Max dies with a unified memory architecture capable of handling 192GB of RAM.',
    urlToImage: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80',
    source: { name: 'TechCrunch', id: 'techcrunch' },
    publishedAt: daysAgo(0, 10),
    category: 'technology',
    author: 'Matthew Panzarino',
  },
  {
    url: 'https://www.espn.com/cricket',
    title: 'India beat England by 5 wickets in a thrilling Lord\'s Test match',
    description: 'Jasprit Bumrah\'s six-wicket haul and Shubman Gill\'s unbeaten century helped India chase down 271 at Lord\'s to seal the series 2-1 in one of cricket\'s most iconic venues.',
    urlToImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
    source: { name: 'ESPN', id: 'espn' },
    publishedAt: daysAgo(0, 11),
    category: 'sports',
    author: 'Cricinfo Staff',
  },
  {
    url: 'https://www.nasa.gov/news',
    title: 'NASA\'s Artemis III mission confirmed for 2026 lunar landing',
    description: 'NASA officially confirmed the Artemis III mission will land astronauts on the lunar south pole in 2026, making it the first crewed Moon landing since Apollo 17 in 1972.',
    urlToImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
    source: { name: 'NASA', id: 'nasa' },
    publishedAt: daysAgo(0, 12),
    category: 'science',
    author: 'NASA Communications',
  },
  {
    url: 'https://www.thehindu.com',
    title: 'Supreme Court rules Right to Privacy extends to digital data, in landmark verdict',
    description: 'A nine-judge constitutional bench of the Supreme Court of India unanimously held that citizens have a fundamental right to privacy over their digital footprint, expanding the 2017 Puttaswamy judgment.',
    urlToImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    source: { name: 'The Hindu', id: 'thehindu' },
    publishedAt: daysAgo(0, 13),
    category: 'general',
    author: 'Krishnadas Rajagopal',
  },
  {
    url: 'https://www.bloomberg.com/markets',
    title: 'Sensex crosses 80,000 for first time on strong FII inflows',
    description: 'The BSE Sensex closed above the historic 80,000 mark for the first time, driven by record foreign institutional investment and strong corporate earnings across banking and IT sectors.',
    urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    source: { name: 'Bloomberg', id: 'bloomberg' },
    publishedAt: daysAgo(0, 14),
    category: 'business',
    author: 'Anto Antony',
  },
  {
    url: 'https://www.theguardian.com/environment',
    title: 'Amazon rainforest sees record low deforestation in five years, new data shows',
    description: 'Brazil\'s National Institute for Space Research reported a 50% decline in Amazon deforestation over the past 12 months, the lowest since monitoring began, crediting stricter enforcement under President Lula.',
    urlToImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    source: { name: 'The Guardian', id: 'guardian' },
    publishedAt: daysAgo(0, 15),
    category: 'general',
    author: 'Jonathan Watts',
  },

  // --- YESTERDAY ---
  {
    url: 'https://www.wired.com/story/openai-gpt5',
    title: 'OpenAI\'s GPT-5 scores above 90th percentile on every major benchmark',
    description: 'OpenAI released its full technical evaluation for GPT-5, showing the model surpasses human expert performance on the bar exam, medical licensing tests, and STEM olympiad problems.',
    urlToImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    source: { name: 'Wired', id: 'wired' },
    publishedAt: daysAgo(1, 9),
    category: 'technology',
    author: 'Will Knight',
  },
  {
    url: 'https://www.reuters.com/world',
    title: 'Ukraine and Russia agree to 72-hour ceasefire brokered by Turkey',
    description: 'Turkish President Erdogan announced a 72-hour humanitarian ceasefire between Ukraine and Russia, the longest pause in fighting in two years, to allow aid corridors into Kharkiv and Zaporizhzhia.',
    urlToImage: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80',
    source: { name: 'Reuters', id: 'reuters' },
    publishedAt: daysAgo(1, 10),
    category: 'general',
    author: 'Pavel Polityuk',
  },
  {
    url: 'https://www.ndtv.com/health',
    title: 'AIIMS Delhi launches India\'s first AI-powered cancer screening centre',
    description: 'All India Institute of Medical Sciences inaugurated a dedicated cancer screening unit powered by artificial intelligence that can detect tumours with 94% accuracy from routine blood tests.',
    urlToImage: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
    source: { name: 'NDTV', id: 'ndtv' },
    publishedAt: daysAgo(1, 11),
    category: 'health',
    author: 'Pallava Bagla',
  },
  {
    url: 'https://www.espn.com/nba',
    title: 'LeBron James announces retirement after 22 seasons in the NBA',
    description: 'In an emotional press conference in Los Angeles, LeBron James confirmed he will retire at the end of this season, concluding a career of four championships, four MVP awards, and over 40,000 points.',
    urlToImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    source: { name: 'ESPN', id: 'espn' },
    publishedAt: daysAgo(1, 12),
    category: 'sports',
    author: 'Adrian Wojnarowski',
  },
  {
    url: 'https://www.thehindu.com/sci-tech',
    title: 'ISRO\'s Chandrayaan-4 enters final assembly phase ahead of 2025 launch',
    description: 'The Indian Space Research Organisation confirmed that Chandrayaan-4, India\'s first sample-return lunar mission, has entered final spacecraft integration at SDSC-SHAR in Sriharikota.',
    urlToImage: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800&q=80',
    source: { name: 'The Hindu', id: 'thehindu' },
    publishedAt: daysAgo(1, 13),
    category: 'science',
    author: 'Amitabh Sinha',
  },
  {
    url: 'https://www.bloomberg.com/technology',
    title: 'Microsoft acquires cybersecurity firm Wiz for $23 billion in cash',
    description: 'Microsoft confirmed it has completed the acquisition of cloud security startup Wiz for $23 billion, its largest ever deal, aimed at fortifying its Azure cloud platform against rising cyber threats.',
    urlToImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    source: { name: 'Bloomberg', id: 'bloomberg' },
    publishedAt: daysAgo(1, 14),
    category: 'technology',
    author: 'Dina Bass',
  },
  {
    url: 'https://www.bbc.com/sport/football',
    title: 'Real Madrid wins Champions League for the 16th time, beating Man City 3-1',
    description: 'Kylian Mbappé scored twice and Vinicius Jr added a third as Real Madrid defeated Manchester City 3-1 in the Champions League final at Wembley Stadium, London.',
    urlToImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    source: { name: 'BBC News', id: 'bbc' },
    publishedAt: daysAgo(1, 20),
    category: 'sports',
    author: 'Phil McNulty',
  },
  {
    url: 'https://www.mint.com/economy',
    title: 'RBI holds repo rate at 6.5%, signals cuts possible by year end',
    description: 'The Reserve Bank of India\'s Monetary Policy Committee voted unanimously to keep the benchmark repo rate unchanged at 6.5%, while Governor Shaktikanta Das hinted at possible rate cuts if inflation stays below 4.5%.',
    urlToImage: 'https://images.unsplash.com/photo-1634128221889-82ed6efebfc3?w=800&q=80',
    source: { name: 'Mint', id: 'mint' },
    publishedAt: daysAgo(1, 15),
    category: 'business',
    author: 'Jagadish Shettigar',
  },

  // --- 2 DAYS AGO ---
  {
    url: 'https://www.theguardian.com/science',
    title: 'Scientists confirm discovery of Earth-like exoplanet with liquid water in habitable zone',
    description: 'Astronomers using the James Webb Space Telescope confirmed the presence of liquid water on Kepler-452d, an Earth-sized planet 1,400 light-years away, the strongest evidence yet for a habitable world.',
    urlToImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9d1e?w=800&q=80',
    source: { name: 'The Guardian', id: 'guardian' },
    publishedAt: daysAgo(2, 8),
    category: 'science',
    author: 'Ian Sample',
  },
  {
    url: 'https://www.reuters.com/business',
    title: 'Tesla launches fully autonomous robotaxi service in five US cities',
    description: 'Tesla began its commercial robotaxi service in Austin, Miami, San Francisco, Chicago and Seattle, deploying a fleet of 1,000 driverless Model 3 vehicles with no safety driver required.',
    urlToImage: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
    source: { name: 'Reuters', id: 'reuters' },
    publishedAt: daysAgo(2, 9),
    category: 'technology',
    author: 'David Shepardson',
  },
  {
    url: 'https://www.ndtv.com/sports',
    title: 'Neeraj Chopra breaks world record with 93.58m throw at Diamond League',
    description: 'Javelin star Neeraj Chopra shattered the world record at the Zurich Diamond League, throwing 93.58 metres to surpass Jan Železný\'s 1996 record, becoming the greatest javelin thrower in history.',
    urlToImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
    source: { name: 'NDTV', id: 'ndtv' },
    publishedAt: daysAgo(2, 10),
    category: 'sports',
    author: 'Siddhanth Vyas',
  },
  {
    url: 'https://www.wired.com/health',
    title: 'First fully bionic hand with sense of touch approved for clinical use in EU',
    description: 'A Swiss biotech company received EU approval for a prosthetic hand that restores the sense of touch through targeted nerve stimulation, allowing amputees to feel texture, temperature and pressure.',
    urlToImage: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800&q=80',
    source: { name: 'Wired', id: 'wired' },
    publishedAt: daysAgo(2, 11),
    category: 'health',
    author: 'Emily Mullin',
  },
  {
    url: 'https://www.bbc.com/news/business',
    title: 'UK economy grows 0.8% in first quarter, beating all forecasts',
    description: 'Britain\'s GDP expanded by 0.8% in the first three months of the year, the strongest quarterly growth since 2021, driven by surging services output and record exports to the European Union.',
    urlToImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    source: { name: 'BBC News', id: 'bbc' },
    publishedAt: daysAgo(2, 12),
    category: 'business',
    author: 'Faisal Islam',
  },
  {
    url: 'https://www.techcrunch.com/startups',
    title: 'Bengaluru startup raises $300M Series C to expand AI infrastructure across Southeast Asia',
    description: 'Krutrim SI Designs, founded by Ola\'s Bhavish Aggarwal, closed a $300 million Series C round led by SoftBank Vision Fund, to build GPU clusters and large language models tailored for Indian languages.',
    urlToImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    source: { name: 'TechCrunch', id: 'techcrunch' },
    publishedAt: daysAgo(2, 13),
    category: 'technology',
    author: 'Manish Singh',
  },
  {
    url: 'https://www.mint.com/politics',
    title: 'Union Budget 2025 raises income tax exemption limit to ₹10 lakh',
    description: 'Finance Minister Nirmala Sitharaman announced in the Union Budget that the basic income tax exemption limit under the new tax regime has been raised from ₹7 lakh to ₹10 lakh, benefiting over 4 crore taxpayers.',
    urlToImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
    source: { name: 'Mint', id: 'mint' },
    publishedAt: daysAgo(2, 14),
    category: 'business',
    author: 'Gireesh Chandra Prasad',
  },

  // --- 3 DAYS AGO ---
  {
    url: 'https://www.nasa.gov/solar',
    title: 'NASA captures most detailed image of the Sun\'s surface ever recorded',
    description: 'The Daniel K. Inouye Solar Telescope released an unprecedented mosaic of the Sun\'s photosphere, revealing plasma cell structures the size of Texas and magnetic flux tubes never seen before.',
    urlToImage: 'https://images.unsplash.com/photo-1614314107768-6018061b5b72?w=800&q=80',
    source: { name: 'NASA', id: 'nasa' },
    publishedAt: daysAgo(3, 7),
    category: 'science',
    author: 'NASA Solar Team',
  },
  {
    url: 'https://www.reuters.com/technology',
    title: 'Google DeepMind\'s AlphaFold 3 solves protein-drug interaction problem',
    description: 'DeepMind researchers published findings showing AlphaFold 3 can now accurately predict how proteins interact with small drug molecules, potentially cutting drug discovery timelines from 12 years to under 2.',
    urlToImage: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
    source: { name: 'Reuters', id: 'reuters' },
    publishedAt: daysAgo(3, 9),
    category: 'science',
    author: 'Julie Steenhuysen',
  },
  {
    url: 'https://www.thehindu.com/business',
    title: 'Reliance Jio launches 6G trial network in Mumbai, Delhi and Bengaluru',
    description: 'Reliance Jio Platforms announced the commencement of 6G technology trials in three major Indian cities, achieving download speeds of 100 Gbps in controlled environments — 10 times faster than 5G.',
    urlToImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    source: { name: 'The Hindu', id: 'thehindu' },
    publishedAt: daysAgo(3, 10),
    category: 'technology',
    author: 'Shiv Aroor',
  },
  {
    url: 'https://www.espn.com/football',
    title: 'Lionel Messi signs one-year extension with Inter Miami through 2026',
    description: 'Inter Miami CF confirmed Lionel Messi has extended his contract through the 2026 MLS season, ending weeks of speculation linking him to a return to FC Barcelona.',
    urlToImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
    source: { name: 'ESPN', id: 'espn' },
    publishedAt: daysAgo(3, 11),
    category: 'sports',
    author: 'Jeff Carlisle',
  },
  {
    url: 'https://www.bloomberg.com/health',
    title: 'Pfizer\'s once-daily obesity pill shows 20% weight loss in Phase 3 trial',
    description: 'Pfizer released Phase 3 trial data for its oral GLP-1 receptor agonist danuglipron, showing 20.1% average body weight reduction over 12 months, comparable to injectable Ozempic but far more convenient.',
    urlToImage: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80',
    source: { name: 'Bloomberg', id: 'bloomberg' },
    publishedAt: daysAgo(3, 12),
    category: 'health',
    author: 'Michelle Fay Cortez',
  },
  {
    url: 'https://www.bbc.com/culture',
    title: 'Cannes Film Festival 2025: Indian film "Laapata Ladies 2" wins Palme d\'Or',
    description: 'Kiran Rao\'s second film won the highest honour at the 78th Cannes Film Festival, making history as only the second Indian film ever to win the Palme d\'Or after Satyajit Ray\'s Pather Panchali in 1956.',
    urlToImage: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    source: { name: 'BBC News', id: 'bbc' },
    publishedAt: daysAgo(3, 18),
    category: 'entertainment',
    author: 'Archana Venkataraman',
  },
  {
    url: 'https://www.wired.com/gadgets',
    title: 'Samsung Galaxy S25 Ultra sets new benchmark with 200MP night photography',
    description: 'Samsung\'s flagship Galaxy S25 Ultra topped DxOMark\'s camera rankings with a score of 168, its 200MP sensor with AI-enhanced night mode producing photos indistinguishable from professional DSLRs.',
    urlToImage: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
    source: { name: 'Wired', id: 'wired' },
    publishedAt: daysAgo(3, 14),
    category: 'technology',
    author: 'Julian Chokkattu',
  },
  {
    url: 'https://www.ndtv.com/environment',
    title: 'Chennai receives highest June rainfall in 50 years, IMD issues red alert',
    description: 'The India Meteorological Department issued a red alert for Chennai and surrounding districts after the city received 342mm of rainfall in 48 hours, the highest recorded in June since 1975.',
    urlToImage: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=800&q=80',
    source: { name: 'NDTV', id: 'ndtv' },
    publishedAt: daysAgo(3, 16),
    category: 'general',
    author: 'Shiv Aroor',
  },

  // --- 4 DAYS AGO ---
  {
    url: 'https://www.theguardian.com/technology',
    title: 'Meta releases open-source Llama 4 model, outperforms GPT-4 on key tests',
    description: 'Meta AI published Llama 4, an open-weight model with 400 billion parameters that surpasses GPT-4 on MMLU, HumanEval, and reasoning benchmarks, making advanced AI freely available to developers worldwide.',
    urlToImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    source: { name: 'The Guardian', id: 'guardian' },
    publishedAt: daysAgo(4, 9),
    category: 'technology',
    author: 'Alex Hern',
  },
  {
    url: 'https://www.mint.com/companies',
    title: 'Tata Motors crosses $50 billion market cap, enters global auto top 10',
    description: 'Tata Motors became the first Indian automaker to cross a $50 billion market capitalisation, driven by record Jaguar Land Rover EV sales and surging domestic commercial vehicle demand.',
    urlToImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    source: { name: 'Mint', id: 'mint' },
    publishedAt: daysAgo(4, 10),
    category: 'business',
    author: 'Swaraj Baggonkar',
  },
  {
    url: 'https://www.bbc.com/news/health',
    title: 'WHO declares Mpox public health emergency of international concern',
    description: 'The World Health Organisation declared a Public Health Emergency of International Concern over a new Mpox clade spreading in Central Africa, urging nations to accelerate vaccine donations to affected regions.',
    urlToImage: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80',
    source: { name: 'BBC News', id: 'bbc' },
    publishedAt: daysAgo(4, 11),
    category: 'health',
    author: 'Philippa Roxby',
  },
  {
    url: 'https://www.techcrunch.com/ai',
    title: 'Anthropic raises $4 billion from Google and Amazon in new funding round',
    description: 'AI safety company Anthropic closed a new $4 billion financing round co-led by Google and Amazon Web Services, valuing the company at $35 billion and accelerating development of its Claude AI models.',
    urlToImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    source: { name: 'TechCrunch', id: 'techcrunch' },
    publishedAt: daysAgo(4, 12),
    category: 'technology',
    author: 'Kyle Wiggers',
  },
  {
    url: 'https://www.reuters.com/sports',
    title: 'Paris 2024 Paralympics: India wins record 29 medals, finishes 18th overall',
    description: 'India finished the Paris 2024 Paralympic Games with a record haul of 29 medals — 7 gold, 9 silver, and 13 bronze — its best ever performance, finishing 18th in the overall medal standings.',
    urlToImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    source: { name: 'Reuters', id: 'reuters' },
    publishedAt: daysAgo(4, 14),
    category: 'sports',
    author: 'Amlan Chakraborty',
  },
  {
    url: 'https://www.thehindu.com/environment',
    title: 'Western Ghats tiger population rises to 824, highest since Project Tiger began',
    description: 'The latest All-India Tiger Estimation report confirmed 824 tigers in the Western Ghats landscape, a 22% increase from 2022, crediting improved forest corridor connectivity and anti-poaching operations.',
    urlToImage: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80',
    source: { name: 'The Hindu', id: 'thehindu' },
    publishedAt: daysAgo(4, 16),
    category: 'general',
    author: 'Nitin Sethi',
  },
  {
    url: 'https://www.bloomberg.com/energy',
    title: 'India surpasses UK as world\'s sixth largest solar power producer',
    description: 'India\'s total installed solar capacity crossed 100 GW, overtaking the United Kingdom to become the world\'s sixth largest solar energy producer, with ambitions to reach 500 GW by 2030.',
    urlToImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    source: { name: 'Bloomberg', id: 'bloomberg' },
    publishedAt: daysAgo(4, 17),
    category: 'general',
    author: 'Rajesh Kumar Singh',
  },
  {
    url: 'https://www.nasa.gov/mars',
    title: 'Perseverance rover discovers organic molecules in ancient Martian lake bed',
    description: 'NASA\'s Perseverance rover extracted core samples from Jezero Crater containing complex aromatic organic molecules — the strongest biosignature candidates ever found on Mars.',
    urlToImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9d1e?w=800&q=80',
    source: { name: 'NASA', id: 'nasa' },
    publishedAt: daysAgo(4, 8),
    category: 'science',
    author: 'NASA Mars Team',
  },
]

export async function fetchNews({ category = 'general', query = '', page = 1, channel = 'all' }) {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    await new Promise(resolve => setTimeout(resolve, 700))

    let results = [...MOCK_ARTICLES]

    if (query) {
      const q = query.toLowerCase()
      results = results.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.source.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      )
    } else {
      if (category !== 'general') {
        results = results.filter(a => a.category === category)
      }
      if (channel !== 'all') {
        results = results.filter(a => a.source.id === channel)
      }
    }

    // sort by newest first
    results.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))

    const pageSize = 12
    const start = (page - 1) * pageSize
    const paginated = results.slice(start, start + pageSize)

    return {
      articles: paginated,
      totalResults: results.length,
      isMock: true,
    }
  }

  try {
    const endpoint = query ? `${BASE_URL}/everything` : `${BASE_URL}/top-headlines`

    const params = query
      ? {
          q: query,
          language: 'en',
          sortBy: 'publishedAt',
          pageSize: 12,
          page,
          apiKey: API_KEY,
        }
      : {
          category,
          language: 'en',
          pageSize: 12,
          page,
          apiKey: API_KEY,
          ...(channel !== 'all' ? { sources: channel } : {}),
        }

    const res = await axios.get(endpoint, { params })
    return {
      articles: res.data.articles.filter(a => a.title !== '[Removed]'),
      totalResults: res.data.totalResults,
      isMock: false,
    }
  } catch (err) {
    console.error('NewsAPI error:', err.message)
    return { articles: MOCK_ARTICLES, totalResults: MOCK_ARTICLES.length, isMock: true }
  }
}