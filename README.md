# 4Lee — Website

Landing page per 4Lee (organizzazione eventi).

## Stack

React 19 · TypeScript · Vite · Bootstrap 5 · React Router

## Setup locale

```bash
npm install
npm run dev
```

## Script disponibili

- `npm run dev` — avvia il server di sviluppo
- `npm run build` — build di produzione
- `npm run lint` — controllo lint
- `npm run preview` — anteprima build

## Struttura progetto

```
src/
├── assets/        # immagini, font
├── components/    # Navbar, Hero, EventCard, Gallery, Footer
├── pages/         # Home, Events, About
├── styles/        # design system (variabili, tipografia, stili globali)
├── hooks/         # custom hook
├── utils/         # funzioni di utilità
├── data/          # dati mock (eventi, ecc.)
├── App.tsx
└── main.tsx
```
