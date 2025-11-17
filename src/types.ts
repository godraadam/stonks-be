import { InfluenceEffect } from "./consts";

export type Session = {
  sessionId: string;
  userName: string;
  gameId: string;
};

export type Sector =
  | "Technology"
  | "Healthcare"
  | "Defense"
  | "Energy"
  | "Entertainment"
  | "Finance";

export type StockCard = {
  stockId: number;
  name: string;
  tickerSymbol: string;
  stockPriceScale: StockPriceScale;
  description: string;
  sector: Sector;
};

export type InfluenceCard = {
  cardId: number;
  name: string;
  description: string;
  effect: InfluenceEffect;
};

export type CandidateCard = {
  candidateId: number;
  name: string;
  party: "republican" | "democrat";
  description: string;
  effects: Array<StockMovement>;
  imageUrl?: string;
  influences: Array<InfluenceCard>;
};

export type StockMovement = {
  sector: Sector;
  diff: number;
};

export type EventCard = {
  eventCardId: number;
  description: string;
  effects: Array<StockMovement>;
};

export type StockPriceScale = Record<number, number>;

export type GameEvent =
  | { eventType: "begin_turn"; sessionId: string }
  | { eventType: "end_turn"; sessionId: string }
  | { eventType: "buy_stock"; sessionId: string; stockId: number }
  | { eventType: "sell_stock"; sessionId: string; stockId: number }
  | { eventType: "buy_influence_card"; sessionId: string; cardId: number }
  | { eventType: "play_influence_card"; sessionId: string; cardId: number }
  | { eventType: "play_event_card"; sessionId: string; cardId: number }
  | {
      eventType: "fund_candidate";
      sessionId: string;
      candidateId: number;
      amount: number;
    };

export type GameState = {
  currentPlayer: string;
  currentRound: number;
  players: Record<
    string,
    {
      session: string;
      cash: number;
      ownedStocks: Array<{ stock: StockCard; count: number; position: number }>;
      influencePoints: number;
      ownedInfluenceCards: Array<InfluenceCard>;
    }
  >;
  playerOrder: Array<string>;
  board: {
    availableStocks: Array<{ stock: StockCard; available: number }>;
    eventCardDeck: Array<EventCard>;
    influenceCardDeck: Array<InfluenceCard>;
    republicanCandidateDeck: Array<CandidateCard>;
    democratCandidateDeck: Array<CandidateCard>;
    currentCandidates: [
      {
        candidate: CandidateCard;
        funds: number;
        donations: Array<{ donator: string; amount: number }>;
      },
      {
        candidate: CandidateCard;
        funds: number;
        donations: Array<{ donator: string; amount: number }>;
      }
    ];
    sectorIndicators: Record<Sector, number>;
    electedCandidates: Array<CandidateCard>;
  };
  events: Array<EventCard>;
};

export type Lobby = {
  gameId: string;
  players: Array<Session>;
  owner: string;
  started: boolean;
};
