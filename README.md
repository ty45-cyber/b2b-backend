# 🤝 B2B Autonomous Negotiator
**An AI-Native Procurement Agent | Submission for AI Designathon @ MERGE 2026**

## 💡 The Vision (Rewriting Existing UX)
Traditional B2B procurement is broken. It relies on endless catalog scrolling, manual quote requests, and time-consuming email threads. 

This project completely rewrites that UX. Instead of a catalog, the user gets an **Intent Box**. The user simply states what they need and their target budget (e.g., *"We need 500 units of office chairs for under $150 each"*). The autonomous agent takes over, initiating a multi-turn negotiation with suppliers to secure the best deal.

## 🧠 The AI Core (Agentic Architecture)
This isn't just an LLM wrapper summarizing text. The core of this product is an execution agent programmed with advanced negotiation psychology.
* **Tactical Empathy:** Uses Chris Voss's framework to label supplier constraints.
* **Calibrated Questions:** Reframes demands as collaborative problem-solving (e.g., *"How am I supposed to make that work with our quarterly budget?"*).
* **Automated Execution:** Outputs strict JSON to update system state, track confidence scores, and automatically close deals when parameters are met.

## 🛠️ Tech Stack
This project is built as a lightweight, high-speed monorepo:
* **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide Icons.
* **Backend:** Node.js, Express, TypeScript.
* **AI Integration:** OpenAI API (`gpt-4o-mini`) via direct SDK integration.
* **Mock Environment:** Custom deterministic vendor simulator to demonstrate multi-turn negotiations live.

---

## 🚀 Getting Started (Local Development)

### 1. Repository Structure
Ensure your folders are set up exactly like this before running any commands:
\`\`\`text
b2b-negotiator-agent/       <-- Root directory
├── package.json            <-- Root package.json
├── server/
│   └── package.json        <-- Backend package.json
└── client/
    └── package.json        <-- Frontend package.json
\`\`\`

### 2. Environment Variables
Create a `.env` file inside the `server/` directory and add your OpenAI API key:
\`\`\`env
PORT=5000
OPENAI_API_KEY=sk-your-openai-api-key-here
\`\`\`

### 3. Installation
Open your terminal, navigate to the **root** folder (`b2b-negotiator-agent`), and run:
\`\`\`bash
npm run install:all
\`\`\`
*(Note: If this fails, you can manually `cd server` and run `npm install`, then `cd ../client` and run `npm install`)*

### 4. Running the Application
You will need two separate terminal windows.

**Terminal 1 (Backend):**
\`\`\`bash
cd server
npm run dev
\`\`\`
*Server will start on http://localhost:5000*

**Terminal 2 (Frontend):**
\`\`\`bash
cd client
npm run dev
\`\`\`
*Client will start on http://localhost:5173*

---

## 🏆 Hackathon Categories Targeted
* **AGENT:** The core functionality relies entirely on an autonomous agent completing a business task (procurement).
* **DESIGN ENG:** We designed a UI that fundamentally changes how humans interact with B2B supply chains—moving from "search and click" to "intent and approve."
