# Krikbuzz Live — architecture & design

## Product and stack
React 19 + TypeScript + Vite, within the existing Webdev React/Express starter. This experience is a frontend-first, interactive demo and requires no server/database for its seeded score, simulated over events, predictions, ranking, and chat. Keep browser routes relative; use the existing app entry and page structure.

## Confirmed direction
The approved Blueprint calls for a polished, mobile-first cricket match centre with a live scoreboard, ball-by-ball feed, predictions, leaderboard and fan chat.

## Design system
- **Movement:** contemporary sports-broadcast graphics meets editorial dashboard.
- **Principles:** immediate score legibility; match atmosphere without clutter; compact information hierarchy; friendly fan participation.
- **Color philosophy:** ink-navy surfaces anchor the score; warm ivory canvas keeps reading comfortable; electric lime marks live/interactive moments; restrained coral identifies boundaries and momentum.
- **Layout:** compact dark topbar, match-focused feature card, then asymmetric content columns for feed and insight/chat panels. Mobile collapses to a vertical stream with easy section jumps.
- **Signature elements:** oversized tabular score; lime live pulse and over-progress strip; bright circular ball outcome chips.
- **Interaction:** buttons provide visible feedback, match tabs switch panel content, demo ball control advances the score/feed, prediction chips update the visitor's vote, chat adds a message locally.
- **Animation:** subtle live pulse and short transitions only; respect reduced-motion preference.
- **Typography:** Inter/system sans with bold tight display headings; tabular numerals for score and timing.
- **Brand essence:** the fast, fan-first place to follow every ball; energetic, clear, communal.
- **Brand voice:** concise and cricket-literate. Examples: “Every ball. Every feeling.” “Your call: who takes the next over?”
- **Wordmark:** compact lime cricket-ball dot with “krikbuzz” wordmark.
- **Signature color:** electric lime (#C7F36B).

## Structure
`client/src/pages/Home.tsx` owns the single-page demo interactions and visual sections; `client/src/index.css` provides global design tokens and responsive styles. Use lucide-react for lightweight icons. `/manus-routes.json` describes the home route.
