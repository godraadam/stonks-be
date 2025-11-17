import Redis from "ioredis";
import { generateSession } from "./util";
import { GameState, Lobby, Session } from "./types";

export const r = new Redis();

export async function createSession(payload: Omit<Session, "sessionId">) {
  const sessionId = generateSession();
  const sessionObject = { sessionId, ...payload };
  await persistSession(sessionObject);
  return sessionObject;
}

export async function persistSession({
  sessionId,
  ...payload
}: {
  sessionId: string;
  userName?: string;
  gameId?: string;
}) {
  await r.set(
    `session:${sessionId}`,
    JSON.stringify({ sessionId, ...payload })
  );
}

export async function createLobby({
  gameId,
  ownerSessionId,
}: {
  gameId: string;
  ownerSessionId: string;
}) {
  const owner = await fetchSession(ownerSessionId);
  if (!owner) {
    return;
  }
  const lobby: Lobby = {
    players: [],
    owner: owner.sessionId,
    gameId,
    started: false,
  };
  await r.set(`lobby:${gameId}`, JSON.stringify(lobby));
  return lobby;
}

export async function addUserToLobby({
  gameId,
  session,
}: {
  gameId: string;
  session: Session;
}) {
  const lobby = await fetchLobby(gameId);
  if (!lobby) {
    return;
  }
  if (lobby.players.some((player) => player.sessionId === session.sessionId)) {
    return lobby;
  }
  lobby.players.push(session);
  await r.set(`lobby:${gameId}`, JSON.stringify(lobby));
  return lobby;
}

export async function removeUserFromLobby({
  gameId,
  sessionId,
}: {
  gameId: string;
  sessionId: string;
}) {
  const lobby = await fetchLobby(gameId);
  if (!lobby) {
    return;
  }
  lobby.players = lobby.players.filter(
    (player) => player.sessionId !== sessionId
  );
  await r.set(`lobby:${gameId}`, JSON.stringify(lobby));
  return lobby;
}

export async function startGame(gameId: string) {
  const lobby = await fetchLobby(gameId);
  if (!lobby) {
    return;
  }
  lobby.started = true;
  await r.set(`lobby:${gameId}`, JSON.stringify(lobby));
  return lobby;
}

export async function fetchLobby(gameId: string): Promise<Lobby | undefined> {
  const lobby = await r.get(`lobby:${gameId}`);
  if (!lobby) {
    return undefined;
  }
  return JSON.parse(lobby) as Lobby;
}

export async function fetchSession(sessionId: string) {
  const sessionData = await r.get(`session:${sessionId}`);
  if (!sessionData) {
    console.log(`Session ${sessionId} not found`);
    return;
  }
  return JSON.parse(sessionData) as Session;
}

export async function fetchGameState(gameId: string) {
  const gameState = await r.get(`gameState:${gameId}`);
  if (!gameState) {
    console.log(`Game ${gameId} not found`);
    return;
  }
  return JSON.parse(gameState) as GameState;
}

export async function persistGameState(gameId: string, gameState: GameState) {
  await r.set(`gameState:${gameId}`, JSON.stringify(gameState));
}
