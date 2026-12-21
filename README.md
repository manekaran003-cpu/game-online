# GAME ONLINE — 11 playable browser games

## Games
### Offline (work after first site load/cache)
1. Runner Dash — avoid obstacles; arrow keys/A-D or drag on the play area.
2. Orbit Defender — catch energy orbs with your shield; arrow keys/A-D or drag.
3. Memory Match — match all eight pairs; tap/click cards.
4. Neon Snake — collect energy cells; use arrow keys/WASD or swipe.
5. Reaction Test — tap/click as soon as the button turns green.
6. Brick Breaker — control the paddle with arrow keys/A-D or pointer/touch.
7. Jungle Sprint — switch lanes and jump with arrow keys/Space, or swipe left/right/up; collect gems and avoid rocks.
8. XO Tic-Tac-Toe — two players take turns on one device; tap/click squares and get three in a row.

### Online multiplayer (internet + server required)
9. Tic-Tac-Toe Duel — two players share a room and play server-validated turns.
10. Live Arena — two players see each other's position in a shared room.
11. Multiplayer Race — two players race by moving around the shared track.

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
- After the service worker caches the app, the eight offline games remain playable without internet.
- Multiplayer cannot work without internet/server access. The browser reports offline and closes an active multiplayer socket.
- Do not open index.html directly with file://. Use the local server.

## Notes
This is a working starter project. The online games are small real-time browser games, not large commercial 3D titles. Live Arena and Multiplayer Race synchronize player positions through the server; Tic-Tac-Toe moves and turn validation happen on the server.
