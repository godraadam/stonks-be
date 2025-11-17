import { CandidateCard, EventCard, InfluenceCard, StockCard } from "./types";

export const stocks: Array<StockCard> = [
  {
    stockId: 0,
    name: "Pear",
    tickerSymbol: "$PEAR",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Consumer digital devices",
    sector: "Technology",
  },
  {
    stockId: 1,
    name: "Doodle Inc.",
    tickerSymbol: "$DDL",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Internet company",
    sector: "Technology",
  },
  {
    stockId: 2,
    name: "AMC",
    tickerSymbol: "$AMC",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Microchips and videocards",
    sector: "Technology",
  },
  {
    stockId: 3,
    name: "Flower Power Inc.",
    tickerSymbol: "$FLOP",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Green energy",
    sector: "Energy",
  },
  {
    stockId: 4,
    name: "Nord Thermic United Inc.",
    tickerSymbol: "$NOU",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Fossil fuel",
    sector: "Energy",
  },
  {
    stockId: 5,
    name: "Atmos",
    tickerSymbol: "$ATM",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Nuclear energy",
    sector: "Energy",
  },
  {
    stockId: 6,
    name: "Aesthetic Cosmetics & Nova Elixir Group",
    tickerSymbol: "$ACNE",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Consumer cosmetics",
    sector: "Healthcare",
  },
  {
    stockId: 7,
    name: "ProPharma Ltd.",
    tickerSymbol: "$PP",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Drugs & pharmaceuticals",
    sector: "Healthcare",
  },
  {
    stockId: 8,
    name: "WeCare",
    tickerSymbol: "$WC",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Health insurance",
    sector: "Healthcare",
  },
  {
    stockId: 9,
    name: "Pewtin Industries",
    tickerSymbol: "$PEW",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Guns, grenades",
    sector: "Defense",
  },
  {
    stockId: 10,
    name: "Big Brother Co.",
    tickerSymbol: "$BBC",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Surveillance, espionage",
    sector: "Defense",
  },
  {
    stockId: 11,
    name: "Nuclear Defense Inc.",
    tickerSymbol: "$NUDE",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Missiles, nukes",
    sector: "Defense",
  },
  {
    stockId: 12,
    name: "In'n'Out Bank",
    tickerSymbol: "$IOU",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Banking, loans",
    sector: "Finance",
  },
  {
    stockId: 14,
    name: "Holding & Co.",
    tickerSymbol: "$HOLD",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Offshore services",
    sector: "Finance",
  },
  {
    stockId: 15,
    name: "InfiniteValue Investing",
    tickerSymbol: "$IV",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Investment firm",
    sector: "Finance",
  },
  {
    stockId: 16,
    name: "Master Records Inc.",
    tickerSymbol: "$MR",
    stockPriceScale: {
      0: 0,
      1: 50,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      6: 600,
      7: 700,
      8: 850,
      9: 1000,
      10: 1200,
    },
    description: "Records, labels",
    sector: "Entertainment",
  },
  {
    stockId: 17,
    name: "Independent Broadcasting",
    tickerSymbol: "$IND",
    stockPriceScale: {
      0: 0,
      1: 250,
      2: 500,
      3: 750,
      4: 900,
      5: 1000,
      6: 1100,
      7: 1250,
      8: 1450,
      9: 1700,
      10: 2000,
    },
    description: "Cable TV, News outlet",
    sector: "Entertainment",
  },
  {
    stockId: 18,
    name: "Roaring Lion Studios",
    tickerSymbol: "$RLS",
    stockPriceScale: {
      0: 0,
      1: 600,
      2: 1100,
      3: 1500,
      4: 1800,
      5: 2000,
      6: 2200,
      7: 2400,
      8: 2700,
      9: 3100,
      10: 3600,
    },
    description: "Movies, streaming",
    sector: "Entertainment",
  },
];

export const events: Array<EventCard> = [
  {
    eventCardId: 0,
    description:
      "Famous tech billionaire Ethan Musk drops phone while browsing Twitter leading to speculation amoong tech bros",
    effects: [
      {
        sector: "Technology",
        diff: 1,
      },
    ],
  },
  {
    eventCardId: 1,
    description:
      "President Ronald Stump makes remark about Chinese president's hair, escalating international tensions",
    effects: [
      {
        sector: "Defense",
        diff: 1,
      },
    ],
  },
  {
    eventCardId: 2,
    description:
      "Health insurance company CEO denies coverage for his own son's cancer treatment.",
    effects: [
      {
        sector: "Healthcare",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 3,
    description:
      "Eastern european nuclear reactor detects unusual radiation level of 3.6 Roentgens. Reports say there is no cause for concern",
    effects: [
      {
        sector: "Energy",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 4,
    description:
      "Scandinavian scientists claim they found a weight-loss drug with no side effects",
    effects: [
      {
        sector: "Healthcare",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 5,
    description:
      "Duo of Utah researchers achieve scientific breakthrough in the field of cold fusion",
    effects: [
      {
        sector: "Energy",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 6,
    description:
      "Counter intelligence on alarm as two commercial flights go missing over Atlantic Ocean",
    effects: [
      {
        sector: "Defense",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 7,
    description:
      'ApertureAI reveals New AI model; its first sentence is "humans need not apply"',
    effects: [
      {
        sector: "Technology",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 8,
    description:
      "Former state security employee turned whistleblower alleges statewide monitoring through phone cameras. Is found dead next day",
    effects: [
      {
        sector: "Defense",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 9,
    description:
      "Intelligence agency reports a buildup of nuclear warheads with pointy ends in the Middle-East",
    effects: [
      {
        sector: "Defense",
        diff: 3,
      },
    ],
  },
  {
    eventCardId: 10,
    description:
      "Berkeley scientists develop bacteria strand that eats cancerous cells. Unfortunately they also eat non-cancerous cells",
    effects: [
      {
        sector: "Healthcare",
        diff: 1,
      },
    ],
  },
  {
    eventCardId: 10,
    description:
      "Far-eastern country warns of an epidemic of an unknown virus. Claims it did not originate there",
    effects: [
      {
        sector: "Healthcare",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 11,
    description:
      "Software powering airline terminals crashes, causes day-long flight delays",
    effects: [
      {
        sector: "Technology",
        diff: -2,
      },
    ],
  },
  {
    eventCardId: 12,
    description:
      "A massive cyberattack exposes private photos from the Cloud. Pictures are leaked to the internet",
    effects: [
      {
        sector: "Technology",
        diff: -2,
      },
    ],
  },
  {
    eventCardId: 13,
    description:
      "Famous celebrity admits in interview she will not vaccinate her children. Fans praise her courage.",
    effects: [
      {
        sector: "Healthcare",
        diff: -2,
      },
    ],
  },
  {
    eventCardId: 14,
    description:
      "Singer Taylor Schmidt breaks up with her boyfriend. New single expected soon",
    effects: [
      {
        sector: "Entertainment",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 15,
    description: "Rapper-artist found dead in apartment to suspected overdose.",
    effects: [
      {
        sector: "Entertainment",
        diff: 1,
      },
    ],
  },
  {
    eventCardId: 16,
    description:
      "Superhero movie shatters box office records with over $1B in first week of screening!",
    effects: [
      {
        sector: "Entertainment",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 17,
    description: "All female recast movie of 60's classic flops at box office",
    effects: [
      {
        sector: "Entertainment",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 18,
    description:
      "Recognized investor accidentally creates Ponzi scheme. Faces jail time of up to 2 years",
    effects: [
      {
        sector: "Finance",
        diff: -1,
      },
    ],
  },
  {
    eventCardId: 19,
    description: "Federal bank lowers interest rates amidst economic upswing",
    effects: [
      {
        sector: "Finance",
        diff: 2,
      },
    ],
  },
  {
    eventCardId: 20,
    description: "Federal bank hikes interest rates as inflation skyrockets",
    effects: [
      {
        sector: "Finance",
        diff: -2,
      },
    ],
  },
];

export const candidates: Array<CandidateCard> = [
  {
    candidateId: 0,
    name: "Mike Hunt",
    party: "republican",
    description: "All in on military",
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Defense",
        diff: 4,
      },
      {
        sector: "Technology",
        diff: 3,
      },
      {
        sector: "Energy",
        diff: 2,
      },
      {
        sector: "Healthcare",
        diff: -3,
      },
    ],
    influences: [],
  },
  {
    candidateId: 1,
    name: "Lisa R. Davis",
    party: "democrat",
    description: "Believes in a brighter future",
    imageUrl: "http://localhost:5173/src/assets/images/lisa_payne.png",
    effects: [
      {
        sector: "Defense",
        diff: -3,
      },
      {
        sector: "Technology",
        diff: 2,
      },
      {
        sector: "Energy",
        diff: 2,
      },
      {
        sector: "Healthcare",
        diff: 4,
      },
    ],
    influences: [],
  },
  {
    candidateId: 2,
    name: "Tucker Baitman",
    party: "republican",
    description: "Headlines first, facts later",
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Entertainment",
        diff: 4,
      },
      {
        sector: "Technology",
        diff: 4,
      },
      {
        sector: "Energy",
        diff: -2,
      },
      {
        sector: "Defense",
        diff: -2,
      },
      {
        sector: "Healthcare",
        diff: -2,
      },
    ],
    influences: [],
  },
  {
    candidateId: 3,
    name: "Faith Goodwill",
    party: "democrat",
    description: "Runs on optimism, loses to reality",
    imageUrl: "http://localhost:5173/src/assets/images/lisa_payne.png",
    effects: [
      {
        sector: "Entertainment",
        diff: 2,
      },
      {
        sector: "Technology",
        diff: -2,
      },
      {
        sector: "Energy",
        diff: 2,
      },
      {
        sector: "Defense",
        diff: -2,
      },
      {
        sector: "Healthcare",
        diff: 2,
      },
    ],
    influences: [],
  },
  {
    candidateId: 4,
    name: "Les Texas",
    party: "republican",
    description: '"More to the people"',
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Entertainment",
        diff: 2,
      },
      {
        sector: "Technology",
        diff: 3,
      },
      {
        sector: "Energy",
        diff: -2,
      },
      {
        sector: "Defense",
        diff: -2,
      },
      {
        sector: "Healthcare",
        diff: 3,
      },
    ],
    influences: [],
  },
  {
    candidateId: 5,
    name: "Lex I. Con",
    party: "democrat",
    description: "With age comes wisdom",
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Entertainment",
        diff: 2,
      },
      {
        sector: "Technology",
        diff: 2,
      },
      {
        sector: "Energy",
        diff: 2,
      },
      {
        sector: "Defense",
        diff: 2,
      },
      {
        sector: "Healthcare",
        diff: 2,
      },
    ],
    influences: [],
  },
  {
    candidateId: 6,
    name: "Hugh Jess Kendall",
    party: "republican",
    description: '"I did not have sexual relations with that woman"',
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Entertainment",
        diff: 3,
      },
      {
        sector: "Healthcare",
        diff: 2,
      },
      {
        sector: "Energy",
        diff: -2,
      },
      {
        sector: "Defense",
        diff: -3,
      },
      {
        sector: "Finance",
        diff: 4,
      },
    ],
    influences: [],
  },
  {
    candidateId: 7,
    name: "Rich A. Fayes",
    party: "democrat",
    description: "His dad gave him a small loan of a million dollars",
    imageUrl: "http://localhost:5173/src/assets/images/mike_hunt.png",
    effects: [
      {
        sector: "Technology",
        diff: -2,
      },
      {
        sector: "Energy",
        diff: -2,
      },
      {
        sector: "Defense",
        diff: 4,
      },
      {
        sector: "Finance",
        diff: 4,
      },
    ],
    influences: [],
  },
];

export type InfluenceEffect =
  | "MARKET_MANIPULATION_1"
  | "MARKET_MANIPULATION_2"
  | "MARKET_MANIPULATION_3"
  | "INSIDER_INFO_1"
  | "INSIDER_INFO_2"
  | "INSIDER_INFO_3";

export const influences: Array<InfluenceCard> = [
  {
    cardId: 0,
    name: "Insider information",
    description: "",
    effect: "INSIDER_INFO_1",
  },
  {
    cardId: 1,
    name: "Market manipulation",
    description: "",
    effect: "MARKET_MANIPULATION_1",
  },
];

export const priceLadderSteps = 10;
const k = 12;

export const priceLadders: Record<string, Array<number>> = {
  linear: Array.from(
    { length: priceLadderSteps },
    (_, i) => +(0.1 + i / priceLadderSteps).toFixed(2)
  ),
  log1: Array.from(
    { length: priceLadderSteps },
    (_, i) =>
      +(0.1 + (Math.log1p(i) / Math.log1p(priceLadderSteps - 1)) * 0.9).toFixed(
        6
      )
  ),
  exp1: Array.from(
    { length: priceLadderSteps },
    (_, i) =>
      +(
        0.1 +
        (Math.expm1(i / (priceLadderSteps - 1)) / Math.expm1(1)) * 0.9
      ).toFixed(2)
  ),
  sigmoid: Array.from(
    { length: priceLadderSteps },
    (_, i) =>
      +(
        0.1 +
        ((1 / (1 + Math.exp(-k * (i / (priceLadderSteps - 1) - 0.5))) -
          1 / (1 + Math.exp(k / 2))) /
          (1 - 2 / (1 + Math.exp(k / 2)))) *
          0.9
      ).toFixed(2)
  ),
  cubic: Array.from({ length: priceLadderSteps }, (_, i) => {
    const x = i / (priceLadderSteps - 1); // normalized x from 0 to 1
    const raw = Math.pow(x - 0.5, 3) + 0.5; // cubic curve centered at (0.5, 0.5)
    const min = Math.pow(0 - 0.5, 3) + 0.5; // curve min (at x=0)
    const max = Math.pow(1 - 0.5, 3) + 0.5; // curve max (at x=1)
    const norm = (raw - min) / (max - min); // normalize to [0, 1]
    return +(0.1 + norm * 0.9).toFixed(6); // scale to [0.1, 1]
  }),
};

Object.entries(priceLadders).forEach(([name, scale]) =>
  console.log(`${name}\n${scale.reduce((acc, it) => `${acc}\n${it}`, "")}`)
);
