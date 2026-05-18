# CKZiU Guessr - Frontend

Interaktywna gra geograficzna inspirowana GeoGuessrem, tworzona dla społeczności CKZiU. Projekt pozwala graczom odgadywać lokalizacje na mapie na podstawie wskazówek.

## Wymagania systemowe

- **Node.js** w wersji 16.0.0 lub wyższej
- **npm** (domyślnie doinstalowywany z Node.js) lub **yarn**

## Instalacja zależności

1. Sklonuj repozytorium:
```bash
git clone https://github.com/Moderrek/ckziuguessr
cd frontend
```

2. Zainstaluj zależności:
```bash
npm install
```

## Uruchomienie w trybie deweloperskim

Aby uruchomić projekt w trybie development z hot reload (automatyczne odświeżanie plików):

```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem: **http://localhost:5173**

Serwer developerski będzie obserwować zmiany w kodzie i automatycznie odświeżać przeglądarkę.

## Budowanie dla produkcji

Aby zbudować optymalizowaną wersję do produkcji:

```bash
npm run build
```

Zbudowana aplikacja będzie znajdować się w folderze `dist/`. Ten folder zawiera wszystkie static files gotowe do wdrożenia.

## Uruchomienie serwera produkcyjnego

### Opcja 1: Podgląd lokalny (przed wdrożeniem)

Aby podejrzeć zbudowaną aplikację lokalnie:

```bash
npm run preview
```

Aplikacja będzie dostępna pod adresem: **http://localhost:4173**

### Opcja 2: Wdrożenie na serwer

#### Krok 1: Przygotuj serwer

Na serwerze zainstaluj Node.js lub skonfiguruj webserver do serwowania static files.

#### Krok 2: Skopiuj pliki

Skopiuj zawartość folderu `dist/` na serwer:

```bash
# Lokalnie:
npm run build

# Na serwerze: przerzuć do folderu np. /var/www/ckziuguessr
scp -r dist/* user@server:/var/www/ckziuguessr/
```

#### Krok 3: Skonfiguruj webserver

**Jeśli używasz Nginx:**

```nginx
server {
    listen 80;
    server_name ckziuguessr.pl;

    root /var/www/ckziuguessr;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Jeśli używasz Apache:**

```apache
<VirtualHost *:80>
    ServerName ckziuguessr.pl
    DocumentRoot /var/www/ckziuguessr

    <Directory /var/www/ckziuguessr>
        Options FollowSymLinks
        AllowOverride All
        Require all granted

        # Obsługa Vue Router SPA
        <IfModule mod_rewrite.c>
            RewriteEngine On
            RewriteBase /
            RewriteRule ^index\.html$ - [L]
            RewriteCond %{REQUEST_FILENAME} !-f
            RewriteCond %{REQUEST_FILENAME} !-d
            RewriteRule . /index.html [L]
        </IfModule>
    </Directory>

    # Cache dla static assets
    <FilesMatch "\.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2)$">
        Header set Cache-Control "max-age=31536000, public"
    </FilesMatch>
</VirtualHost>
```

**Jeśli używasz Node.js bezpośrednio (np. z Express):**

```bash
# Na serwerze zainstaluj global-http-server lub użyj prostego servera
npm install -g http-server

# W folderze dist/
http-server -p 8080 -c-1
```

## Dostępne skrypty

| Skrypt | Opis |
|--------|------|
| `npm run dev` | Uruchomienie serwera developerskiego z hot reload |
| `npm run build` | Budowanie optymalizowanej wersji produkcyjnej |
| `npm run preview` | Podgląd zbudowanej aplikacji lokalnie |

## Struktura projektu

```
src/
├── App.vue                 # Główny komponent aplikacji
├── main.js                 # Punkt wejścia aplikacji
├── constants.js            # Stałe globalne
├── api/                    # Komunikacja z API
│   └── game.js            # Funkcje API dla gry
├── assets/                # Zasoby statyczne
│   └── main.css           # Style (Tailwind CSS)
├── components/            # Komponenty Vue
│   ├── Map.vue            # Komponent mapy
│   ├── GameTimer.vue      # Timer gry
│   ├── Spinner.vue        # Loading spinner
│   ├── Header.vue         # Nagłówek
│   ├── Footer.vue         # Stopka
│   └── home/              # Komponenty strony głównej
│       ├── AboutGame.vue
│       └── Leaderboard.vue
├── icons/                 # Ikonki SVG jako komponenty
├── router/                # Konfiguracja Vue Router
│   └── index.js           # Definicje tras
└── views/                 # Strony aplikacji
    ├── HomeView.vue       # Strona główna
    ├── GameView.vue       # Widok gry
    ├── LeaderboardView.vue # Ranking
    └── NotFound.vue       # Strona 404
```

## Technologie

- **Vue 3** - Framework do interfejsu użytkownika
- **Vite** - Build tool i dev server
- **Vue Router** - Routing w aplikacji
- **Tailwind CSS** - Framework CSS
- **Axios** - HTTP client do komunikacji z API
- **PostCSS** - Przetwarzanie CSS

## Zmienne środowiskowe

Aplikacja obsługuje konfigurację poprzez zmienne środowiskowe zdefiniowane w pliku `.env`.

### Konfiguracja

1. **Pierwsza konfiguracja:**
   ```bash
   cp .env.template .env
   ```

2. **Edytuj plik `.env`** w głównym katalogu projektu:
   ```env
   # API Configuration
   VITE_API_URL=http://127.0.0.1:80
   ```

3. **Dostępne zmienne:**
   - `VITE_API_URL` - URL do backendu API (domyślnie: `http://127.0.0.1:80`)

### Użycie w kodzie

Zmienne są dostępne w całej aplikacji poprzez `import.meta.env`:

```javascript
// src/constants.js
export const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:80";

// W komponentach
import { API_URL } from '@/constants.js';
console.log(API_URL); // http://127.0.0.1:80
```

### Różne środowiska

**Development:**
```env
VITE_API_URL=http://127.0.0.1:80
```

**Production:**
```env
VITE_API_URL=https://ckziuguessr.pl
```

⚠️ **Ważne:** Plik `.env` zawiera wrażliwe dane i jest ignorowany przez Git (`.gitignore`). Nigdy nie commituj tego pliku!

Dla nowych developerów przygotowujesz plik `.env.template` z wartościami domyślnymi.

## Troubleshooting

**Port 5173 jest już w użyciu:**
```bash
npm run dev -- --port 3000
```

**Błędy przy budowaniu:**
```bash
# Wyczyść cache i ponów próbę
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Problemy z Vue Router (białe strony po nawigacji):**
Upewnij się, że webserver redirect'uje wszystkie nieznane trasy na `index.html` (patrz konfiguracja Nginx/Apache wyżej).

## Licencja

MIT

## Autor

Tymon Woźniak - [tymon.student@gmail.com](mailto:tymon.student@gmail.com)

