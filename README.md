🎬 CineMood
Pick your mood. Find your movie.

CineMood is a mood-based movie recommendation web app. Tell it how you're feeling, choose a genre, and it fetches live movies from TMDB. Built for the relaxed afternoon after semester exams.

🔗 Live demo: https://your-app.vercel.app 📸 Screenshots: add images to a screenshots/ folder and link them here.

✨ Features
🔐 Email and password signup, login, and logout
😄 Three moods: Feeling Great, Just Okay, Feeling Low
🎭 Genres shown per mood, on separate pages
🎞️ Live movies from the TMDB API
🌐 Language filter: English, Hindi, Tamil, Malayalam, Korean
⏱️ Runtime filter: under 2 hours, 2.5 hours, 3 hours
▶️ Movie details with trailer and streaming providers
🔖 Watchlist
🎲 "Surprise me" random pick
🖼️ Fallback posters, loading states, and error handling
📱 Responsive black-and-red theme
🎭 Mood → Genres
Mood	Genres
😄 Feeling Great	Action, Adventure, Animation, Comedy, Family, Fantasy, Music, Science Fiction
😐 Just Okay	Crime, History, Mystery, Thriller, Western, Biography, Sport
😢 Feeling Low	Drama, War, Horror, Disaster
TMDB has no Biography, Sport, or Disaster genres, so these are fetched with keyword search.

🛠️ Tech Stack
Framework: Next.js (App Router), React
Styling: Tailwind CSS, lucide-react icons
Auth: Auth.js (NextAuth v5) with bcryptjs password hashing
Database: Turso (libSQL)
Movie data: TMDB API (called from server routes only)
Hosting: Vercel
🚀 Getting Started
1. Clone and install
bash
git clone https://github.com/YOUR_USERNAME/cinemood.git
cd cinemood
npm install
2. Get your keys
TMDB: create an account at themoviedb.org, then go to Settings → API and copy the API Read Access Token (the long one, not the short API key).
Turso: create a free database at turso.tech, then copy the database URL and create a token with Read & Write access.
Auth secret: generate one with:
bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
3. Create .env.local
Copy .env.example to .env.local and fill in the values:

env
TMDB_READ_ACCESS_TOKEN=your_tmdb_read_access_token
AUTH_SECRET=your_generated_secret
NEXTAUTH_SECRET=your_generated_secret
TURSO_DATABASE_URL=libsql://your-database-url
TURSO_AUTH_TOKEN=your_turso_token
AUTH_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
4. Run
bash
npm run dev
Open http://localhost:3000, create an account, and pick a mood.

5. Build for production
bash
npm run build
npm start
☁️ Deploying to Vercel
Push this repo to GitHub.
Import it at vercel.com → Add New → Project.
Add the environment variables above in Settings → Environment Variables. Set AUTH_URL and NEXTAUTH_URL to your Vercel link, and add AUTH_TRUST_HOST=true.
Deploy, then redeploy if you change any variable.
🔒 Security Notes
Never commit .env.local. It is already listed in .gitignore.
The TMDB token and Turso token are used on the server only.
Passwords are hashed with bcrypt and never stored as plain text.

