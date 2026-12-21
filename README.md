# GAME ONLINE — 51 playable browser games

## Games
### Offline
The original eight offline games are Runner Dash, Orbit Defender, Memory Match, Neon Snake, Reaction Test, Brick Breaker, Jungle Sprint and XO Tic-Tac-Toe.

Forty more playable mini-games are included:
- **Board and turn-based:** Connect Four, Gomoku, Reversi, Dots & Boxes, Mancala, Nim, Last Match, Rock Paper Scissors, Pig Dice and Mini Battleship.
- **Cards and words:** Higher or Lower, Number Detective, Blackjack, Code Breaker, Word Rescue, Word Scramble and Word Search.
- **Puzzles:** 2048, Sliding Tiles, Lights Out, Minefield, Mini Sudoku, Simon Sequence, Math Sprint, Next Number, Maze Escape, Box Pusher, Pixel Picture and Color Tubes.
- **Arcade and reaction:** Whack-a-Mole, Paddle Rally, Sky Hopper, Star Patrol, Meteor Dodge, Star Catcher, Target Hunt, Ten-Second Timer, Typing Dash, Color Focus and Grid Memory.

Every game screen includes original, self-contained SVG artwork that works offline.

### Online multiplayer (internet + WebSocket server required)
- Tic-Tac-Toe Duel — two players share a room and play server-validated turns.
- Live Arena — two players see each other's position in a shared room.
- Multiplayer Race — two players race by moving around the shared track.

The three multiplayer titles use a WebSocket room server. Players must enter the same room code. The server allows two players per room. A disconnected player is removed; the remaining player sees the disconnect state. Reconnect by joining the room again.

## Publish with GitHub Pages
- Create a GitHub repository and upload/push these project files to its `main` or `master` branch.
- In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
- The included workflow deploys the static site after each push. GitHub shows its public URL under **Settings → Pages**.
- A public repository is required for free GitHub Pages on GitHub Free. The site source will then also be public.
- GitHub Pages only hosts the browser site. The three online multiplayer games still need a separately hosted WebSocket server; the offline games work without it.

## Run on Windows 11
1. Install Node.js LTS from https://nodejs.org/.
2. Extract this ZIP.
3. Open the extracted `game-online-complete` folder.
4. Click File Explorer's address bar, type `cmd`, press Enter.
5. Run:
   ```bash
   npm install
   npm start
   ```
6. Open http://localhost:8080

## Play with a friend
- Both players must be able to reach the same hosted server.
- For local Wi-Fi testing, the second device can open `http://YOUR-PC-LAN-IP:8080` while on the same network (allow Node.js through Windows Firewall).
- For play over the public internet, deploy this Node.js app to a host that supports persistent WebSocket connections and set up HTTPS/WSS. Both players visit the same public URL.
- Enter the same room code, e.g. `FRIENDS`, and click JOIN ROOM.

## Offline behaviour
- First visit requires the site to load once while online.
- After the service worker caches the app, all 48 offline games remain playable without internet.
- Multiplayer cannot work without internet/server access. The browser reports offline and closes an active multiplayer socket.
- Do not open index.html directly with file://. Use the local server.

## Notes
This is a working starter project. The online games are small real-time browser games, not large commercial 3D titles. Live Arena and Multiplayer Race synchronize player positions through the server; Tic-Tac-Toe moves and turn validation happen on the server.
