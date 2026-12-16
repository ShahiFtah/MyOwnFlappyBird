# 🐦 My Own Flappy Bird

Min egen versjon av klassikeren **Flappy Bird**, laget med **React**, **TypeScript** og **HTML Canvas**. Fly fuglen gjennom åpningene mellom rørene, og se hvor langt du kommer!

### ▶️ [Spill i nettleseren](https://new-chat-w8gm.bolt.host)

---

## 🎮 Slik spiller du

| Handling | Kontroll |
|---|---|
| Start spillet | Klikk på brettet eller trykk `Space` |
| Fly opp | `Space`, `↑` eller klikk |
| Start på nytt etter game over | `Space` eller klikk |

- Du får **1 poeng** for hvert rør du kommer forbi.
- Treffer du et rør, taket eller bakken, er spillet over.
- Beste poengsum i økta vises på game over-skjermen.

---

## ✨ Funksjoner

- Jevn animasjon med `requestAnimationFrame` på et 800 × 600 canvas
- Realistisk fysikk med tyngdekraft, hopp og maks fallhastighet
- Rør som dukker opp med tilfeldig plassert åpning
- Poengteller under spillet og beste poengsum etter game over
- Mørkt design med Tailwind CSS
- Styres med både tastatur og mus

### Spillfysikk

Konstantene øverst i spill-løkka i `src/App.tsx` gjør det lett å justere vanskelighetsgraden:

| Konstant | Verdi | Betydning |
|---|---|---|
| `GRAVITY` | `0.6` | Hvor raskt fuglen faller |
| `JUMP_STRENGTH` | `-10` | Hvor høyt et hopp løfter fuglen |
| `MAX_VELOCITY` | `15` | Maks fallhastighet |
| `PIPE_GAP` | `200` | Høyden på åpningen mellom rørene (piksler) |
| `PIPE_SPEED` | `3.5` | Hvor fort rørene beveger seg mot venstre |
| `PIPE_WIDTH` | `80` | Bredden på rørene |
| `BIRD_SIZE` | `40` | Størrelsen på fuglen |

Mindre `PIPE_GAP` eller høyere `PIPE_SPEED` gjør spillet vanskeligere.

---

## 🚀 Kjør lokalt

### Krav

- [Node.js](https://nodejs.org/) 18 eller nyere

### Installer og start

```bash
git clone https://github.com/ShahiFtah/MyOwnFlappyBird.git
cd MyOwnFlappyBird
npm install
npm run dev
```

Åpne adressen som vises i terminalen (vanligvis `http://localhost:5173`).

### Andre kommandoer

| Kommando | Hva den gjør |
|---|---|
| `npm run build` | Bygger en produksjonsversjon til `dist/` |
| `npm run preview` | Viser produksjonsbygget lokalt |
| `npm run lint` | Sjekker koden med ESLint |
| `npm run typecheck` | Sjekker TypeScript-typer |

---

## 🗂️ Struktur

```
MyOwnFlappyBird/
├── src/
│   ├── App.tsx      # Hele spillet: tilstand, spill-løkke, tegning og kollisjon
│   ├── main.tsx     # Starter React-appen
│   └── index.css    # Tailwind-oppsett
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

---

## 🛠️ Teknologi

| Teknologi | Brukes til |
|---|---|
| [React 18](https://react.dev/) | Rammeverket rundt spillet |
| [TypeScript](https://www.typescriptlang.org/) | Typesikker kode |
| HTML Canvas | Tegning av fugl, rør og bakgrunn |
| [Vite](https://vitejs.dev/) | Utviklingsserver og bygging |
| [Tailwind CSS](https://tailwindcss.com/) | Styling av siden rundt spillet |

Prosjektet ble satt opp med [Bolt.new](https://bolt.new/), derfor `.bolt/`-mappa.

---

Laget av [Shahi Ftah](https://shahiftah.me).
