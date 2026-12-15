// Shared by the public pages and the members portal. `pdf` is the file's name in
// members storage, without ".pdf"; the portal shows it once the file is there.

// Every stock pitch, newest first. Cover images live in public/pitches/.
// `membersOnly` pitches show in the members portal but not on the Fund page.
export const allPitches = [
  {
    company: "Aritzia Inc.",
    ticker: "TSX: ATX",
    date: "November 16, 2026",
    cover: "/pitches/aritzia.png",
    pdf: "pitches/aritzia",
    team: [
      "Vidhi Desai",
      "Christian Mena Garcia",
      "Hamza Yasin",
      "Arshia Kaura",
      "Matan Shikhman",
      "Matthew Mitchell",
    ],
  },
  {
    company: "TransMedics Group",
    ticker: "NASDAQ: TMDX",
    date: "November 16, 2026",
    cover: "/pitches/transmedics.png",
    pdf: "pitches/transmedics",
    team: [
      "Asher Ali Khan",
      "Jed Rasiah",
      "Mehakpreet Thind",
      "Muhammad Khan",
      "Omar Khan",
      "Omer Yormazoglu",
      "Yusuf Khan",
    ],
  },
  {
    company: "Aecon Group Ltd.",
    ticker: "TSX: ARE",
    date: "November 16, 2026",
    cover: "/pitches/aecon.png",
    pdf: "pitches/aecon",
    team: [
      "Daniel Levy",
      "Fawaz Tehami",
      "Isaiah Knox",
      "Daniel Payne",
      "Ian Sheppard",
    ],
  },
  {
    company: "Rambus Inc.",
    ticker: "NASDAQ: RMBS",
    date: "November 16, 2026",
    cover: "/pitches/rambus.png",
    pdf: "pitches/rambus",
    team: [
      "Adriano Bertolo",
      "Aidan Suri",
      "Nathan Brooks",
      "Seth O'Brien",
      "Daniel Franchi",
      "Owen Alexander",
      "Hamza Khokhawala",
    ],
  },
  {
    company: "Bird Construction",
    ticker: "TSX: BDT",
    date: "January 5, 2025",
    cover: "/pitches/bird-construction.png",
    pdf: "pitches/bird-construction",
    team: [
      "Alexandre Noolandi",
      "Nabeel Mirza",
      "Noah Patel",
      "Veer Sarin",
      "James Abraham",
    ],
  },
  {
    company: "Bank of America",
    ticker: "NYSE: BAC",
    date: "November 2024",
    cover: "/pitches/bank-of-america.png",
    pdf: "pitches/bank-of-america",
    membersOnly: true,
    team: [
      "Adam Savinetti",
      "Rohin Mahendra",
      "Yoshua Chettiar",
      "Adrian Posmag",
      "Chahat Garg",
    ],
  },
  {
    company: "PayPal",
    ticker: "NASDAQ: PYPL",
    date: "Fall 2020",
    cover: "/pitches/paypal.png",
    pdf: "pitches/paypal",
    team: ["Esther Chen", "Mark Jawornicki", "Nikita Gaind", "Leon Tam"],
  },
  {
    company: "Constellation Brands",
    ticker: "NYSE: STZ",
    date: "Fall 2020",
    cover: "/pitches/constellation-brands.png",
    pdf: "pitches/constellation-brands",
    team: ["Cristina Da Silva", "Kyle Perera", "Taki Wong", "Raveena Gil"],
  },
  {
    company: "Brookfield Renewable Partners",
    ticker: "TSX: BEP.UN",
    date: "Fall 2020",
    cover: "/pitches/brookfield-renewable.png",
    pdf: "pitches/brookfield-renewable",
    team: ["Peter Zheng", "Robert Radovini"],
  },
  {
    company: "Biogen",
    ticker: "NASDAQ: BIIB",
    date: "Fall 2020",
    cover: "/pitches/biogen.png",
    pdf: "pitches/biogen",
    team: [
      "Alexander Kamenskiy",
      "Anthony Sebanc",
      "Mackenzie Sesto",
      "Matthew Lebre",
    ],
  },
  {
    company: "Cisco Systems",
    ticker: "NASDAQ: CSCO",
    date: "Fall 2020",
    cover: "/pitches/cisco.png",
    pdf: "pitches/cisco",
    team: ["Anthony Sebanc", "Alexander Kamenskiy", "Mackenzie Sesto"],
  },
  {
    company: "Volkswagen (NIBC Team A)",
    ticker: "XETR: VOW",
    date: "January 2020",
    cover: "/pitches/volkswagen-team-a.png",
    pdf: "pitches/volkswagen-team-a",
    membersOnly: true,
    team: [
      "Ruben Bakhshinyan",
      "Adam Elmachkour",
      "Alexander Kamenskiy",
      "Anthony Sebanc",
    ],
  },
  {
    company: "Volkswagen (NIBC Team B)",
    ticker: "XETR: VOW3",
    date: "January 2020",
    cover: "/pitches/volkswagen-team-b.png",
    pdf: "pitches/volkswagen-team-b",
    membersOnly: true,
    team: [
      "Stephan Matrakchine",
      "Michael Scott",
      "Mackenzie Sesto",
      "Esther Chen",
    ],
  },
  {
    company: "Enerplus",
    ticker: "TSX: ERF",
    date: "July 13, 2018",
    cover: "/pitches/enerplus.png",
    pdf: "pitches/enerplus",
    membersOnly: true,
    team: ["Jason Fu", "Jonathan Hui", "Christina Liu", "Peter Huang"],
  },
];

export const pastPitches = allPitches.filter((pitch) => !pitch.membersOnly);

export const educationals = [
  {
    image: "/educationals/dcf-cover.png",
    pdf: "educationals/dcf",
    title: "Valuation 101: Discounted Cash Flow",
    description:
      "A first-principles walkthrough of intrinsic valuation on the Lexingworth Model, from projecting free cash flow to calibrating the discount rate and deriving fair value the way our analysts do on live coverage names.",
  },
  {
    image: "/educationals/comps-precedent-cover.png",
    pdf: "educationals/comps-precedent",
    title: "Valuation 101: Comps & Precedent Transactions",
    description:
      "A disciplined approach to relative valuation on the Lexingworth Model, from screening the right peer set and precedent deals to benchmarking multiples the way top desks do.",
  },
];
