# Lynk

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_It_Now-brightgreen.svg)](https://lynk.debz.in)

Lynk is an open-source, ephemeral communication platform. It features end-to-end encrypted text chat, peer-to-peer voice channels, and screen sharing. It requires no database, stores no chat logs, and is designed to run efficiently on a single Node.js instance.

## Features

* **End-to-End Encrypted Chat:** Text messages are encrypted in the browser with AES-256-GCM. The key comes from a custom password, or from a random key carried in the invite link. Keys never touch the server. See [How encryption works](#how-encryption-works).
* **Peer-to-Peer Voice & Video Chat:** WebRTC mesh networking for direct, low-latency audio and video communication. Includes dynamic tiled video grids, pinning to focus on specific users, and local mute/deafen controls.
* **Live Screen Sharing:** Native display capture integrated directly into the WebRTC stream. Includes resolution quality selection, a floating mini-player UI, and full-screen support.
* **Hardware Management:** Built-in settings modal to hot-swap cameras, microphones, and speaker outputs on the fly. 
* **Ephemeral & Anonymous:** No user accounts, no database, and no persistent state. Once a room is empty, it ceases to exist.
* **Progressive Web App (PWA):** Fully installable on mobile and desktop with offline caching and a custom animated boot screen.
* **Glassmorphism UI:** Built with Tailwind CSS, featuring fully responsive light and dark modes.

## Tech Stack

* **Backend:** Node.js, Express, Socket.io
* **Frontend:** Vanilla JS, HTML5, Tailwind CSS
* **Protocols:** WebRTC (Voice/Video), WebSocket (Signaling/Text)
* **Security:** Web Crypto API (AES-256-GCM, PBKDF2-SHA-256)

## How encryption works

Every room has a secret that stays in the browser:

* **Rooms without a password:** the creator's browser generates a random 256-bit key and puts it in the invite link after the `#` (`/chat?room=123456#k=...`). Browsers never send that part of a URL to a server. Joining needs the whole link (open it, or paste it into the code field); the 6-digit code alone is not enough.
* **Password-protected rooms:** the secret is the password. Join with the code and the password.

The browser runs the secret through PBKDF2 (600,000 iterations) to get two separate values: the AES key, which it keeps, and an access token, which it sends to the server so the server can turn away anyone without the secret.

### What this does not protect

* **Weak passwords.** Whoever runs the server can try password guesses against the access token or the ciphertext. A long, unique password makes that impractical; a short or common one does not. Invite-link rooms are not guessable this way.
* **Metadata.** The server sees room codes, usernames, who is connected and when, typing indicators and message sizes.
* **A malicious server or script.** The server delivers the app's JavaScript, and the page loads some libraries from public CDNs. Anyone who can change that code can read the key. You are trusting whoever hosts the instance.
* **The invite link itself.** Anyone who gets the link can join and read, so share it only over a channel you trust.
* **Calls.** Voice, video and screen share use WebRTC's built-in transport encryption (a TURN relay may carry the packets but cannot read them). Call setup goes through the server, which is trusted not to tamper with it.

## Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v16 or higher recommended)
* A modern web browser

### Local Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/billumeownati/Lynk.git
   cd Lynk
   ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Start the server (runs on port 3000 by default):
   ```bash
   npm start
    ```
4. Open your browser and navigate to:
    ```plaintext
    http://localhost:3000
    ```

> **Note on WebRTC:** Browser security policies require WebRTC (microphone and screen sharing APIs) to run in a secure context. This means it will only work on `localhost` or over a valid `https://` connection.

## Deployment

Lynk is configured to run out-of-the-box on platforms like Render, Heroku, or Railway.

1. Connect your repository to your hosting provider.
2. Set the build command to `npm install`.
3. Set the start command to `npm start` (or `node server.js`).
4. Ensure the platform is routing web traffic to the port exposed by `process.env.PORT`.

*Note: If using free-tier hosting that spins down during inactivity, the included `index.html` loading screen will automatically poll the `/health` endpoint and route users to the app once the server wakes up.*

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the GNU General Public License v3.0 (GPL-3.0). See the [LICENSE](LICENSE) file for details.

---
*Maintained by BiLLuMiNaTi*
