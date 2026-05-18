# Game Module Architecture

> **Dokumentacja architektury gry CKZiU Guessr**
> 
> Ten dokument wyjaśnia strukturę refaktoryzowanego modułu gry, czyniąc go łatwym w rozbudowie i modowaniu.

## 📁 Struktura plików

```
src/
├── composables/
│   └── useGame.js              # Logika gry (state + API)
├── components/
│   ├── GameHeader.vue          # Nagłówek z logo i timerem
│   ├── GamePlayArea.vue        # Obszar gry - mapa i markery
│   ├── GameStartModal.vue      # Modal startowy
│   ├── RoundResultModal.vue    # Modal wyniku rundy
│   ├── GameEndModal.vue        # Modal końca gry
│   ├── Map.vue                 # Mapa (istniejący komponent)
│   ├── Marker.vue              # Markery (istniejący komponent)
│   ├── DashedLine.vue          # Linia między punktami (istniejący)
│   └── ... (pozostałe komponenty)
└── views/
    └── GameView.vue            # Główna strona gry (orchestrator)
```

## 🎮 Jak to działa?

### Flow gry:

```
GameView.vue (View)
    ↓
useGame() (Composable - logika + state)
    ├── createGame()
    ├── fetchCurrentRound()
    ├── submitRound()
    └── saveScore()
    ↓
Komponenty podrzędne:
├── GameHeader
├── GamePlayArea
├── GameStartModal / RoundResultModal / GameEndModal
```

## 📚 Dokumentacja komponentów

### `useGame.js` - Composable (Logika gry)

**Lokalizacja:** `src/composables/useGame.js`

**Odpowiedzialność:**
- Zarządzanie stanem gry (game state)
- API calls do backendu
- Logika gry (rounds, points, scoring)

**Exportowane:**
```javascript
export function useGame() {
  return {
    // State
    gameId, roundNumber, isGameEnded, totalPoints,
    placeId, roundEndTimestamp, isRoundEnded, points, distance, time,
    marker, markerCorrect,
    isApiFetching, isImageLoaded,
    nickname, savingScore, savedScore, savingScoreMessage,
    
    // Functions
    createGame(), fetchCurrentRound(), submitRound(), 
    saveScore(), handleMarkerSelected(), resetGame(),
    
    // Helpers
    isGameStarted(), canSubmitRound(), progressPercentage(),
    TOTAL_ROUNDS, MAX_ROUNDS_SCORE
  }
}
```

**Jak używać:**
```javascript
import { useGame } from '@/composables/useGame'

export default {
  setup() {
    const game = useGame()
    
    game.createGame()  // Uruchomić grę
    game.submitRound()  // Zatwierdzić odpowiedź
    
    return { game }
  }
}
```

---

### `GameHeader.vue` - Nagłówek

**Lokalizacja:** `src/components/GameHeader.vue`

**Props:**
- `gameStarted: Boolean` - czy gra się zaczęła
- `roundEndTimestamp: Number` - unix timestamp końca rundy

**Events:**
- `@timer-end` - emitowane gdy czas się skończył

**Zawartość:**
- Logo + link na stronę główną
- Timer odliczający do końca rundy

**Modyfikacja:**
Aby zmienić wygląd headera, edytuj klasy Tailwind w `<header>` i sekcjach div.

---

### `GamePlayArea.vue` - Obszar gry

**Lokalizacja:** `src/components/GamePlayArea.vue`

**Props:**
- `placeId: String` - ID miejsca (do załadowania zdjęcia)
- `isRoundEnded: Boolean` - czy runda się skończyła
- `isGameEnded: Boolean` - czy gra się skończyła
- `roundNumber: Number` - numer aktualnej rundy
- `marker: Object` - pozycja guessów gracza `{ x, y }`
- `markerCorrect: Object` - prawidłowa odpowiedź `{ x, y }`
- `canSubmit: Boolean` - czy gracz może zatwierdzić
- `isLoading: Boolean` - czy ładuje się z API

**Events:**
- `@marker-selected` - gracz kliknął na mapę
- `@submit-round` - gracz zatwierdził odpowiedź
- `@next-round` - gracz chce następną rundę
- `@new-game` - gracz chce nową grę
- `@map-size` - zmiana rozmiaru mapy

**Zawartość:**
- Mapa z markerami
- Tekst pomocy
- Przyciski sterujące

**Modyfikacja:**
```javascript
// Zmiana rozmiarów mapy w hover
const mapWidth = ref(320)   // Normalnie
const mapHeight = ref(240)

// W hover robi się 800x600
const currentMapWidth = () => (hovered.value ? 800 : mapWidth.value)
```

---

### `GameStartModal.vue` - Modal startowy

**Lokalizacja:** `src/components/GameStartModal.vue`

**Props:**
- `isLoading: Boolean` - pokazuje spinning przy przycisku

**Events:**
- `@start-game` - gracz kliknął "Rozpocznij grę"

**Zawartość:**
- Tytuł i opis gry
- Instrukcje krok-po-kroku
- Przycisk startu

---

### `RoundResultModal.vue` - Modal wyniku rundy

**Lokalizacja:** `src/components/RoundResultModal.vue`

**Props:**
- `roundNumber: Number` - numer rundy
- `totalRounds: Number` - ile rund razem
- `points: Number` - zdobyte punkty
- `distance: Number` - odległość w metrach
- `time: Number` - czas w ms
- `marker: Object` - guess gracza
- `markerCorrect: Object` - prawidła odpowiedź
- `mapSize: Object` - wymiary mapy
- `isLoading: Boolean`

**Events:**
- `@next-round` - gracz chce następną rundę

**Zawartość:**
- Podsumowanie wyników rundy
- Miniaturka mapy ze zdawką
- Przycisk następna runda

---

### `GameEndModal.vue` - Modal końca gry

**Lokalizacja:** `src/components/GameEndModal.vue`

**Props:**
- `totalPoints: Number` - wynik końcowy
- `maxPoints: Number` - max możliwe punkty
- `nickname: String` (v-model) - nazwa gracza
- `marker: Object` - ostatnia guess
- `markerCorrect: Object` - prawidła odpowiedź
- `mapSize: Object` - wymiary mapy
- `isSavingScore: Boolean` - czy zapisuje wynik
- `savedScore: Boolean` - czy zapisano
- `savingScoreMessage: String` - wiadomość z serwera
- `isLoading: Boolean`

**Events:**
- `@update:nickname` - zmiana nazwy
- `@save-score` - zapisz wynik
- `@new-game` - nowa gra
- `@home` - strona główna

**Zawartość:**
- Podsumowanie gry
- Input na nazwę gracza
- Przycisk "Zapisz wynik"
- Mapa z ostatnim markerem
- Przyciski "Nowa gra" i "Strona główna"

---

### `GameView.vue` - Główna strona (Orchestrator)

**Lokalizacja:** `src/views/GameView.vue`

**Zadania:**
- Używa `useGame()` do zarządzania stanem
- Renderuje odpowiednie komponenty w zależności od stanu gry
- Obsługuje event handlers
- Zarządza logowaniem zdjęcia w tle

**Struktura:**
```vue
<template>
  <GameHeader />                    <!-- Nagłówek -->
  <div>Tło z zdjęciem</div>        <!-- Background image -->
  <GamePlayArea v-if="gramy" />    <!-- Gra w trakcie -->
  <div v-if="modals">              <!-- Modals overlay -->
    <GameStartModal v-if="..." />
    <RoundResultModal v-if="..." />
    <GameEndModal v-if="..." />
  </div>
</template>
```

---

## 🛠️ Jak modować grę?

### Scenariusz 1: Zmienić timeout na rundę

**Plik:** `src/composables/useGame.js`

```javascript
// Szukaj:
axios.defaults.timeout = 5000

// Zmień na:
axios.defaults.timeout = 10000  // 10 sekund
```

### Scenariusz 2: Zmienić maksymalne punkty za rundę

**Plik:** `src/composables/useGame.js`

```javascript
// Szukaj:
const POINTS_PER_ROUND = 5000
const TOTAL_ROUNDS = 5

// Zmień na:
const POINTS_PER_ROUND = 10000
const TOTAL_ROUNDS = 10
```

### Scenariusz 3: Dodać nowy przycisk do menu GamePlayArea

**Plik:** `src/components/GamePlayArea.vue`

```vue
<template>
  <!-- Dodaj przycisk w sekcji "Control Buttons" -->
  <button
    v-if="someCondition"
    @click="emit('custom-event')"
    class="rounded-full bg-gradient-to-b from-purple-500 to-purple-600 ..."
  >
    Mój przycisk
  </button>
</template>

<script setup>
const emit = defineEmits(['...', 'custom-event'])
</script>
```

Następnie w `GameView.vue`:
```javascript
@custom-event="handleCustomEvent"
```

### Scenariusz 4: Zmienić wygląd modala

**Plik:** `src/components/GameStartModal.vue` (lub inny modal)

Edytuj klasy Tailwind w `<template>`:
```vue
<!-- Zamiast: border-4 border-blue-100 -->
<!-- Użyj: border-4 border-red-100 -->

<div class="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 space-y-6 border-4 border-red-100 text-gray-800">
```

---

## 🎨 Style i kolory

Projekt używa **Tailwind CSS**. Główne kolory:

- **Niebieski** (primary): `text-blue-600`, `bg-blue-600`
- **Zielony** (success/submit): `bg-green-600`
- **Czerwony** (error): `text-red-500`
- **Szary** (background): `bg-gray-50`, `bg-gray-100`

Zmień w plikach `*.vue` odpowiednie klasy.

---

## 📝 Logging

Composable używa `console.log()` z prefixem `[GameLogic]`:

```javascript
console.log('[GameLogic] Creating new game')
console.error('[GameLogic] Failed to create game:', error)
```

W `GameView.vue` używamy `[GameView]`:

```javascript
console.log('[GameView] Ready for new game')
```

Dzięki temu łatwo debugować!

---

## 🔄 State Management Flow

```
1. GameView.vue inicjuje useGame()
   ↓
2. Gracz klika "Rozpocznij grę"
   → emit('start-game') z GameStartModal
   → GameView.vue łapie → game.createGame()
   ↓
3. useGame.createGame():
   → API GET /api/game/new
   → game.gameId = data.gameId
   → Ładuje pierwszą rundę via fetchCurrentRound()
   ↓
4. GamePlayArea wyświetla mapę
   → Gracz klika marker
   → emit('marker-selected') 
   → GameView.vue → game.handleMarkerSelected()
   ↓
5. Gracz klika "Zatwierdź"
   → emit('submit-round')
   → GameView.vue → game.submitRound()
   ↓
6. useGame.submitRound():
   → API POST /api/game/{gameId}/round
   → Zwraca points, distance, time
   → game.isRoundEnded = true
   ↓
7. RoundResultModal pojawia się
   → Gracz klika "Następna runda"
   → game.fetchCurrentRound() lub game.createGame()
   ↓
8. Powtórz od kroku 4 aż do 5 rund
   → game.isGameEnded = true
   ↓
9. GameEndModal pojawia się
   → Gracz wpisuje nick i klika "Zapisz wynik"
   → game.saveScore()
```

---

## 🚀 Tips & Best Practices

1. **Zawsze zwracaj composable wartości** - w `return {}` na końcu
2. **Dokumentuj Props i Events** w każdym komponencie
3. **Używaj v-if zamiast v-show** dla modali (oszczędza DOM)
4. **Loguj do devtools** - Vue DevTools rozpozna reactive refs
5. **Testy** - każda funkcja w composable powinna być testowalna

---

## 📞 Kontakt / Pytania

Dla pytań o architekturę - sprawdź:
- Komentarze w plikach
- Sekcję "Jak modować?" w tym dokumencie
- Kod composable'a ma szczegółowe komentarze

---

**Ostatnia aktualizacja:** 2026-05-18  
**Wersja:** 1.0
