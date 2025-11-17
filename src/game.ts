import { candidates, events, influences, stocks } from "./consts";
import {
  fetchGameState,
  fetchLobby,
  fetchSession,
  persistGameState,
  r,
} from "./redis";
import { GameEvent, GameState } from "./types";
import { getCurrentPriceOfStock, shuffle } from "./util";

export async function initializeGame(
  userSessionIds: string[]
): Promise<GameState> {
  const sessions = await Promise.all(
    userSessionIds.map((sessionId) => fetchSession(sessionId))
  );

  const republicanCandidateDeck = shuffle(
    candidates.filter((it) => it.party == "republican")
  );
  const democratCandidateDeck = shuffle(
    candidates.filter((it) => it.party == "democrat")
  );

  return {
    currentPlayer: userSessionIds[0],
    currentRound: 1,
    playerOrder: userSessionIds,
    players: userSessionIds.reduce(
      (acc, sessionId, index) => ({
        ...acc,
        [sessionId]: {
          session: sessionId,
          userName: sessions[index]?.userName,
          cash: 1000,
          ownedStocks: [],
          influencePoints: 0,
          ownedInfluenceCards: [
            influences.find((it) => it.effect == "INSIDER_INFO_1"),
          ],
        },
      }),
      {}
    ),
    board: {
      availableStocks: stocks.map((stock) => ({ stock, available: 3 })),
      eventCardDeck: shuffle(events),
      influenceCardDeck: [],
      republicanCandidateDeck,
      democratCandidateDeck,
      currentCandidates: [
        { candidate: republicanCandidateDeck[0], funds: 0, donations: [] },
        { candidate: democratCandidateDeck[1], funds: 0, donations: [] },
      ],
      sectorIndicators: {
        Defense: 5,
        Energy: 5,
        Entertainment: 5,
        Healthcare: 5,
        Technology: 5,
        Finance: 5,
      },
      electedCandidates: [],
    },
    events: [],
  };
}

export async function createGame(gameId: string) {
  const lobby = await fetchLobby(gameId);
  if (!lobby) {
    return;
  }
  const gameState = await initializeGame(
    lobby.players.map((player) => player.sessionId)
  );
  await r.set(`gameState:${gameId}`, JSON.stringify(gameState));
  return gameState;
}

export async function updateGameState(gameId: string, event: GameEvent) {
  const gameState = await fetchGameState(gameId);
  if (!gameState) {
    return;
  }
  if (event.eventType == "buy_stock") {
    const stock = stocks.find((stock) => stock.stockId == event.stockId);
    if (!stock) {
      return gameState;
    }
    const stockSector = stock.sector;
    const sectorPosition = gameState.board.sectorIndicators[stockSector];
    const stockPrice = stock.stockPriceScale[sectorPosition];
    const player = gameState.players[event.sessionId];
    if (!player) {
      return gameState;
    }
    player.cash -= stockPrice;
    const maybeStock = player.ownedStocks.find(
      (it) => it.stock.stockId == event.stockId
    );
    if (maybeStock) {
      maybeStock.count += 1;
      maybeStock.position += stockPrice;
    } else {
      player.ownedStocks.push({ stock, count: 1, position: stockPrice });
    }
    gameState.board.availableStocks = gameState.board.availableStocks.map(
      (stock) => {
        if (stock.stock.stockId != event.stockId) {
          return stock;
        }
        return { ...stock, available: stock.available - 1 };
      }
    );
  } else if (event.eventType == "sell_stock") {
    const stockPrice = getCurrentPriceOfStock(event.stockId, gameState);
    if (!stockPrice) {
      return gameState;
    }
    const player = gameState.players[event.sessionId];
    if (!player) {
      return gameState;
    }
    player.cash += stockPrice;
    const maybeStock = player.ownedStocks.find(
      (it) => it.stock.stockId == event.stockId
    );
    if (maybeStock) {
      maybeStock.position -= maybeStock.position / maybeStock.count;
      maybeStock.count -= 1;
      if (maybeStock.count == 0) {
        player.ownedStocks = player.ownedStocks.filter(
          (it) => it.stock.stockId != event.stockId
        );
      }
    }

    gameState.board.availableStocks = gameState.board.availableStocks.map(
      (stock) => {
        if (stock.stock.stockId != event.stockId) {
          return stock;
        }
        return { ...stock, available: stock.available + 1 };
      }
    );
  } else if (event.eventType == "end_turn") {
    const playerOrder = gameState.playerOrder;
    const currentPlayerIndex = playerOrder.indexOf(event.sessionId);
    const nextPlayerIndex = (currentPlayerIndex + 1) % playerOrder.length;

    // new round
    if (
      nextPlayerIndex == 0 &&
      gameState.board.currentCandidates[0].candidate &&
      gameState.board.currentCandidates[1].candidate
    ) {
      // elect winner
      const candidateA = gameState.board.currentCandidates[0];
      const candidateB = gameState.board.currentCandidates[1];
      const winnerCandidate =
        candidateA.funds > candidateB.funds
          ? candidateA
          : candidateB.funds > candidateA.funds
          ? candidateB
          : gameState.board.currentCandidates[Math.round(Math.random())];

      // play candidates effects
      winnerCandidate.candidate.effects.forEach((effect) => {
        gameState.board.sectorIndicators[effect.sector] += effect.diff;
        if (gameState.board.sectorIndicators[effect.sector] < 0) {
          gameState.board.sectorIndicators[effect.sector] = 0;
        }
        if (gameState.board.sectorIndicators[effect.sector] > 10) {
          // TODO: maybe stock splitting
          gameState.board.sectorIndicators[effect.sector] = 10;
        }
      });

      // save winner
      gameState.board.electedCandidates.push(winnerCandidate.candidate);

      // draw new candidates
      gameState.board.currentCandidates = [
        {
          candidate: gameState.board.republicanCandidateDeck.pop()!,
          funds: 0,
          donations: [],
        },
        {
          candidate: gameState.board.democratCandidateDeck.pop()!,
          funds: 0,
          donations: [],
        },
      ];

      // add election result to events
      gameState.events.push({
        description: `${winnerCandidate.candidate.name} joins senate`,
        eventCardId: 0,
        effects: winnerCandidate.candidate.effects,
      });

      // give influence to donators

      // increment round counter
      gameState.currentRound += 1;
    }
    gameState.currentPlayer = playerOrder[nextPlayerIndex];

    // draw next event
    const eventCard = gameState.board.eventCardDeck.pop();
    if (eventCard) {
      // apply event's effects
      eventCard?.effects.forEach((effect) => {
        gameState.board.sectorIndicators[effect.sector] += effect.diff;
        if (gameState.board.sectorIndicators[effect.sector] < 0) {
          gameState.board.sectorIndicators[effect.sector] = 0;
        }
        if (gameState.board.sectorIndicators[effect.sector] > 10) {
          // TODO: maybe stock splitting
          gameState.board.sectorIndicators[effect.sector] = 10;
        }
      });

      // payout to dividens
      gameState.players[gameState.currentPlayer].cash += gameState.players[
        gameState.currentPlayer
      ].ownedStocks.reduce(
        (acc, { stock, count }) =>
          acc + getCurrentPriceOfStock(stock.stockId, gameState)! * 0.1 * count,
        0
      );
      gameState.events.push(eventCard);
    }
  } else if (event.eventType == "fund_candidate") {
    const player = gameState.players[event.sessionId];
    if (!player) {
      return gameState;
    }
    const candidate = gameState.board.currentCandidates.find(
      (candidate) => candidate.candidate.candidateId == event.candidateId
    );
    if (!candidate) {
      return gameState;
    }
    candidate.funds += event.amount;
    player.cash -= event.amount;
  }
  await persistGameState(gameId, gameState);
  console.dir(gameState, { depth: 6 });
  return gameState;
}
