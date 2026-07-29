import { callLLM } from "./llm.service";

export interface StartSessionParams {
  sessionId: string;
  item: string;
  initialPrice: number;
  targetPrice: number;
}

// In-memory store for negotiation state
const activeSessions = new Map<string, any>();

export async function startNegotiationSession(params: StartSessionParams) {
  const { sessionId, item, initialPrice, targetPrice } = params;

  const sessionData = {
    sessionId,
    item,
    initialPrice,
    targetPrice,
    currentPrice: initialPrice,
    turnCount: 1,
    dealStatus: "negotiating",
  };

  const agentResponse = await callLLM({
    item,
    vendorPrice: initialPrice,
    targetPrice,
    turn: 1,
  });

  activeSessions.set(sessionId, sessionData);

  return {
    sessionId,
    turnCount: 1,
    dealStatus: "negotiating",
    agentStep: agentResponse.agentStep,
    vendorResponse: agentResponse.vendorResponse,
  };
}

export async function processNextTurn(sessionId: string) {
  const session = activeSessions.get(sessionId);

  // Fallback state if serverless instance recycled memory
  const currentTurn = session ? session.turnCount + 1 : 2;
  const item = session ? session.item : "Procurement Item";
  const vendorPrice = session ? session.currentPrice : 2200;
  const targetPrice = session ? session.targetPrice : 1900;

  if (session) {
    session.turnCount = currentTurn;
  }

  const agentResponse = await callLLM({
    item,
    vendorPrice,
    targetPrice,
    turn: currentTurn,
  });

  return {
    sessionId,
    turnCount: currentTurn,
    dealStatus: agentResponse.dealStatus || "negotiating",
    agentStep: agentResponse.agentStep,
    vendorResponse: agentResponse.vendorResponse,
  };
}