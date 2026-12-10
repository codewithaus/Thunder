# Orbit AI Chat — backend-aligned frontend

This folder contains your existing backend plus a frontend served by Express from `public/`.

## Run
1. Keep your own `.env` file in this folder (it is intentionally not included in this ZIP).
2. Install dependencies: `npm install`
3. Install nodemon if you want the dev script: `npm install -D nodemon`
4. Start: `npm run dev` or `npm start`
5. Open `http://localhost:3000` (use the port configured in `.env`).

## Frontend ↔ backend mapping
- Signup/login/logout/profile/delete account: `/user/*`
- Recent chats, create/load/delete chat: `/chat/*`
- Send and load messages: `/msg/*`
- New chats send the `model` string with the first message. Existing chats use their saved model.
- Model ID defaults to `openrouter/free`; the frontend passes the value to the backend. This is not a live model catalogue: your backend has no endpoint for listing available models, and OpenRouter free-model availability can change.

The frontend uses same-origin requests and the HTTP-only `token` cookie; no CORS setup is needed when using `http://localhost:3000`.
