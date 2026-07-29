import { Request, Response } from "express";
import { startNegotiationSession, processNextTurn } from "../services/agent.service";

export async function handleStartNegotiation(req: Request, res: Response) {
  try {
    const { item, initialPrice, targetPrice } = req.body;

    if (!item || initialPrice === undefined || targetPrice === undefined) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Missing required fields: item, initialPrice, or targetPrice",
      });
    }

    // Generate unique session ID using proper string substring method
    const sessionId = "session_" + Math.random().toString(36).substring(2, 9);

    const result = await startNegotiationSession({
      sessionId,
      item,
      initialPrice: Number(initialPrice),
      targetPrice: Number(targetPrice),
    });

    return res.json(result);
  } catch (error: any) {
    console.error("Error starting negotiation:", error);
    return res.status(500).json({
      error: "Negotiation Initialization Failed",
      message: error.message || "Internal server error",
    });
  }
}

export async function handleNextTurn(req: Request, res: Response) {
  try {
    const { sessionId } = req.params;

    if (!sessionId) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Missing sessionId parameter",
      });
    }

    const result = await processNextTurn(sessionId);
    return res.json(result);
  } catch (error: any) {
    console.error("Error processing negotiation turn:", error);
    return res.status(500).json({
      error: "Negotiation Turn Failed",
      message: error.message || "Internal server error",
    });
  }
}