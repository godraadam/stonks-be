import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import morgan from "morgan";

import { generateGameId, generateSession } from "./util";
import {
  addUserToLobby,
  createLobby,
  fetchGameState,
  fetchSession,
  persistSession,
  removeUserFromLobby,
  startGame,
} from "./redis";
import { createGame, updateGameState } from "./game";
import { GameEvent } from "./types";

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
  connectionStateRecovery: {
    maxDisconnectionDuration: 2 * 60 * 1000,
    skipMiddlewares: true,
  },
});

const PORT = process.env.PORT || 3000;

io.on("connection", (socket) => {
  socket.on("subscribe", async ({ gameId }, cb) => {
    await socket.join(gameId);
    cb();
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });

  socket.on("gameEvent", async (event: GameEvent) => {
    const session = await fetchSession(event.sessionId);
    if (!session) {
      return;
    }
    const gameId = session.gameId;
    const newGameState = await updateGameState(gameId, event);
    io.to(gameId).emit("gameEvent", {
      eventType: event.eventType,
      newGameState,
      event,
    });
  });
});

server.listen(PORT, () => {
  console.log(`WS Server is running`);
});

app.post("/session", async (_, res) => {
  const sessionId = generateSession();
  await persistSession({ sessionId, gameId: undefined });
  res.status(201).send({ sessionId });
});

app.get("/session", async (req, res) => {
  const sessionId = req.headers.authorization?.split(" ")[1];
  if (!sessionId) {
    res.status(400);
    return;
  }
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }
  res.send(session);
});

app.put("/session", async (req, res) => {
  const sessionId = req.headers.authorization?.split(" ")[1];
  if (!sessionId) {
    res.status(400);
    return;
  }
  const userName = req.body.userName;
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }
  await persistSession({ ...session, userName });

  res.send(session);
});

app.post("/game", async (req, res) => {
  const gameId = generateGameId();
  const ownerSessionId = req.body.ownerSessionId;
  const userName = req.body.userName;
  if (!ownerSessionId || !userName) {
    res.status(400).send();
  }

  // update session with name
  const session = await fetchSession(ownerSessionId);
  if (!session) {
    res.send(404).send(`Session ${ownerSessionId} not found!`);
    return;
  }
  await persistSession({ ...session, userName });
  await createLobby({ gameId, ownerSessionId });
  res.send({ gameId });
});

app.post("/lobby/:gameId/join", async (req, res) => {
  const gameId = req.params.gameId;
  const sessionId = req.headers.authorization?.split(" ")[1];
  const userName = req.body.userName;

  if (!sessionId || !userName) {
    res.status(400).send();
    return;
  }
  // update session with name
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }
  await persistSession({ ...session, userName, gameId });

  const lobby = await addUserToLobby({ gameId, session });

  io.to(gameId).emit("lobbyEvent", {
    eventType: "user_joined",
    lobby,
  });

  res.send({ gameId });
});

app.post("/lobby/:gameId/leave", async (req, res) => {
  const gameId = req.params.gameId;
  const sessionId = req.headers.authorization?.split(" ")[1];

  if (!sessionId) {
    res.status(400).send();
    return;
  }
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }
  const lobby = await removeUserFromLobby({ gameId, sessionId });
  await persistSession({ ...session, gameId: undefined });

  io.to(gameId).emit("lobbyEvent", {
    eventType: "user_left",
    lobby,
  });

  res.send({ gameId });
});

app.post("/game/:gameId/start", async (req, res) => {
  const gameId = req.params.gameId;
  const sessionId = req.headers.authorization?.split(" ")[1];

  if (!sessionId) {
    res.status(400).send();
    return;
  }
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }

  // create game
  await createGame(gameId);
  // update lobby state
  const lobby = await startGame(gameId);

  io.to(gameId).emit("lobbyEvent", {
    eventType: "game_started",
    lobby,
  });

  res.send({ gameId });
});

app.post("/game/:gameId/join", async (req, res) => {
  const gameId = req.params.gameId;
  const sessionId = req.headers.authorization?.split(" ")[1];

  if (!sessionId) {
    res.status(400).send();
    return;
  }
  // update session with name
  const session = await fetchSession(sessionId);
  if (!session) {
    res.send(404).send(`Session ${sessionId} not found!`);
    return;
  }
  await persistSession({ ...session, gameId });
  const newGameState = await fetchGameState(gameId);
  io.to(gameId).emit("gameEvent", {
    eventType: "user_joined",
    newGameState,
  });

  res.send({ gameId });
});

app.listen(3001, () => console.log("HTTP Server is listening"));
