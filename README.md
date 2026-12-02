# 🎬 CineMood

**Pick your mood. Find your movie.**

CineMood is a mood-based movie recommendation web app. The user signs in, tells the app how they are feeling, picks a genre, and gets live movie suggestions from TMDB.

---

## ✨ Features

- Email and password signup, login, and logout
- Three moods: Feeling Great, Just Okay, Feeling Low
- Separate pages for mood, genre, and movie results
- Live movies from the TMDB API
- Language filter: English, Hindi, Tamil, Malayalam, Korean
- Runtime filter: under 2 hours, 2.5 hours, 3 hours
- Movie details with trailer and streaming providers
- Watchlist and a "Surprise me" random pick
- Fallback posters, loading states, and error messages
- Responsive black-and-red design

## ⚙️ How It Works

### 1. Authentication
1. A new user signs up with name, email, and password.
2. The password is hashed with bcrypt before it is saved.
3. The user record is stored in the Turso (libSQL) database.
4. On login, the entered password is compared with the stored hash.
5. A valid login creates a session through Auth.js.
6. Movie pages are protected. A user who is not logged in is redirected to the login page.

### 2. Page Flow
1. `/login` and `/signup` handle account access.
2. `/mood` asks "How are you feeling?" with three mood cards.
3. `/mood/[mood]` shows only the genres for the chosen mood.
4. `/movies` shows the movie grid for the chosen mood and genre, with filters.

### 3. Mood → Genre Mapping

| Mood | Genres |
|---|---|
| Feeling Great | Action, Adventure, Animation, Comedy, Family, Fantasy, Music, Science Fiction |
| Just Okay | Crime, History, Mystery, Thriller, Western, Biography, Sport |
| Feeling Low | Drama, War, Horror, Disaster |

TMDB has no Biography, Sport, or Disaster genres. For these, the app first looks up a keyword ID, then fetches movies by keyword.

### 4. Fetching Movies
1. The browser asks the app's own server route for movies, sending genre, language, runtime, and page number.
2. The server route adds the secret TMDB token and calls the TMDB discover endpoint.
3. Runtime filtering uses a maximum runtime (120, 150, or 180 minutes).
4. The server returns only the data the page needs.
5. The token never reaches the browser.

### 5. Movie Details
1. Clicking a card opens a modal.
2. The app requests that movie's details from a second server route.
3. The server returns overview, runtime, trailer, and streaming providers.
4. If a poster is missing or fails to load, a fallback image with the title is shown.

### 6. Watchlist
Saved movies are kept so the user can reopen them and remove them later.

## 🛠️ Tech Stack

- Next.js (App Router) and React
- Tailwind CSS and lucide-react icons
- Auth.js (NextAuth v5) and bcryptjs
- Turso (libSQL) database
- TMDB API
- Fonts: Inter and Playfair Display

## 🚀 Running Locally

### 1. Install
```bash
npm install
```

### 2. Create `.env.local`
Copy `.env.example` to `.env.local` and fill in:

```env
TMDB_READ_ACCESS_TOKEN=your_tmdb_read_access_token
AUTH_SECRET=your_generated_secret
NEXTAUTH_SECRET=your_generated_secret
TURSO_DATABASE_URL=your_turso_database_url
TURSO_AUTH_TOKEN=your_turso_token
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
```

- **TMDB token:** use the long API Read Access Token from your TMDB account settings, not the short API key.
- **Turso token:** create it with Read & Write access.
- **Auth secret:** generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 3. Start
```bash
npm run dev
```
Open `http://localhost:3000`, create an account, and pick a mood.

### 4. Production build
```bash
npm run build
npm start
```

## 🔒 Security Notes

- `.env.local` is listed in `.gitignore` and must never be committed.
- All API tokens are used on the server only.
- Passwords are hashed and never stored as plain text.