# MAX — Portfolio Copilot

**Live site:** https://pranjalmax.github.io/pranjal-portfolio/  
**Client:** React + TypeScript + Tailwind (GitHub Pages)  
**API:** Vercel Serverless Function calling Groq (separate repo: `pranjal-chat-api`)

**Chat with MAX** using the floating button or the MAX card in AI Lab. Ask about Pranjal’s projects, skills or experience. Groq selects topics and the backend returns reviewed public answers. IntentBench’s separate public demo remains a read-only REPLAY.

The browser sends your question and up to 40 recent messages to the portfolio API. Avoid sharing sensitive information. Closing the drawer keeps the conversation in memory until you reload the page.

---

## Why this project matters

- **Fast hiring signal:** Clear, skimmable project tiles with images and one-line value statements.
- **Scoped assistant design:** MAX was designed for questions about portfolio projects, skills and experience.
- **Production hygiene:** Serverless backend with guardrails and graceful degradation; accessible, responsive front-end.

---

## Highlights

- **AI Lab:** Expanded with 3 new major projects:
    - **Local CSV Analyst:** Browser-based data tool (React + DuckDB-wasm).
    - **Lumina:** Agentic Web Assistant (Chrome Extension).
    - **Ops Copilot:** Autonomous IT Support Agent.
- **MAX (Portfolio Copilot):**
    - **Visuals:** Floating 3D "living" orb with pulsating energy and dynamic lighting.
    - **Scope:** Public portfolio content and project notes.
    - **Backend:** Serverless API with token-bucket rate limiting, CORS allowlist, and model fallbacks.
- **Design & UX:**
    - **Glassmorphism:** Modern, frosted-glass aesthetic for cards and UI elements.
    - **3D Interactions:** Tilt-aware 3D nodes and magnetic buttons.
    - **Performance:** Optimized native scrolling (Lenis removed for native feel) and lightweight animations.
- **Contact that converts:** Formspree form (name, email, message) plus copy-to-clipboard controls for handles.
- **Foundations & Experience:** Case-study friendly structure with bullets plus narrative. Education and credentials are included.
- **About section:** Professional bio plus a photo slider (auto-advance, manual controls).

---

## Architecture (high level)

Client (React + TS + Tailwind) on GitHub Pages
├─ Sections: Hero, AI Lab, Build Stack, Foundations, Experience, About, Playground, Contact
└─ MAX UI: Floating 3D Orb + chat drawer
└─ POST /api/chat → Vercel Serverless (Node 22)
├─ CORS allowlist (GitHub Pages origin)
├─ Rate limit (token bucket)
├─ Input guard (length, spam/URL filter, character whitelist)
└─ Model fallback (Groq chat completions)

- **Client:** Static SPA built with Vite, deployed to GitHub Pages.  
- **API:** Vercel function (`api/chat.js` in the API repo) calls Groq Chat Completions and enforces guardrails.

---

## Tech stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite, Framer Motion
- **Backend:** Vercel Serverless Functions (Node 22), Groq API
- **Deploy:** GitHub Pages (client), Vercel (API)  
- **Forms:** Formspree (contact submissions)

---

## MAX API (contract)

**Endpoint (production):** `https://pranjal-chat-api.vercel.app/api/chat`  
**Method:** `POST`

**Request body:**
```json
{
  "message": "Which two projects best fit an AI Engineer role?",
  "history": [
    { "role": "user", "content": "Hi MAX" },
    { "role": "assistant", "content": "Hello! Ask me about projects or skills." }
  ]
}
```
Response (success):

```json
{
  "assistant": "Max-AI Assistant",
  "answer": "For AI Engineer fit, consider Hallucination Guard and Private Doc Chat..."
}
```

**Notes**

CORS allowlist is set to the portfolio’s origin.
Rate limit: burst 16, refill 8/min per IP.
Input guard: length cap, URL/spam patterns, character filter.
A model fallback or a structured-output retry can use one extra attempt within the same 10-second deadline.

## Configuration

**Serverless API (Vercel)**

GROQ_API_KEY (required)
GROQ_MODEL (optional; overrides default fallback order)
Browser requests must come from the allowed GitHub Pages origin.

**Client (this repo)**

Optional: set VITE_MAX_API_URL to the full chat endpoint for a development API that permits your local origin. The production API rejects localhost. Never put a Groq key in the frontend.

## Local development

**Client**
```bash
npm install
npm run dev
# open http://localhost:5173
```

API (separate repo)
```bash
# set env vars in Vercel dashboard or .env.local
vercel dev
# exposes /api/chat locally
```

To point the UI at a local API, add .env in the client:

`VITE_MAX_API_URL=http://localhost:3000/api/chat`

## Accessibility and performance

Keyboard-navigable controls; visible focus rings.
Reduced-motion friendly animations.
Meaningful alt text for images; color contrast tuned for dark theme.
Lean markup and lazy images for faster load.

## Project structure (simplified)

src/
  assets/                      # images, gifs, icons
  components/
    FloatingMaxButton.tsx      # floating 3D orb; section-aware label
    MaxChat.tsx                # chat drawer UI
    ThreeDNode.tsx             # interactive 3D elements
    MagneticButton.tsx         # magnetic UI interactions
  sections/
    HeroSection.tsx
    AiLabSection.tsx
    BuildStackSection.tsx
    FoundationsSection.tsx
    ExperienceSection.tsx
    AboutSection.tsx
    PlaygroundSection.tsx
    ContactSection.tsx
  index.css                    # Tailwind plus "breathing" keyframes

## Security and safety controls
CORS allowlist to the public site origin (prevents random third-party calls).
Token-bucket rate limiting (mitigates abuse).
Input guards (spam/URL filters, length caps, safe charset).
Model fallback strategy (handles upstream deprecations or outages).
Graceful degradation (human-friendly messages when the model is unreachable).

## License

This repository is provided for showcasing engineering approach and portfolio content. All rights reserved unless a license file is added.
