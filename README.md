# Imposter Game (Pass-and-play)

A simple single-file web app where one player is the imposter and the rest are shown the same secret word. Players pass the phone around and tap "Next Player" to see their role. The imposter does not see the secret word and must pretend to know it.

Features:
- Enter number of players (minimum 3)
- Add optional custom words or use the default list
- Animated neon bubble background
- Red themed "YOU ARE THE IMPOSTER" view

How to run:
- Open `index.html` in your browser (double-click or right-click > Open with...)
- Or run a simple static server and visit http://localhost:8000

  # Windows (PowerShell)
  python -m http.server 8000

Notes:
- This is a small static app. You can customize the default words inside `app.js`.
- Click words in the list to remove a custom word before starting.
