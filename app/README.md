# Shadorum Mobile

Expo Router starter for an anonymous, topic-based group chat. The current moderation flow is a local UI demonstration only; connect it to a trusted moderation service before treating a message or score as authoritative.

## Run

```sh
npm install
npm start
```

Use Expo Go to scan the terminal QR code, or start a platform target with `npm run ios` or `npm run android`.

## Structure

- `app/`: Expo Router routes and navigation layout.
- `src/models/chat.ts`: topic room, moderation, message, and user state contracts.
- `src/data/mockChat.ts`: sample rooms, messages, and anonymous user state.
- `src/components/`: reusable room selector, message bubble, composer, and score display.

`ModerationMeta.severityScore` and `UserState.currentViolationScore` use a 0-100 scale. Messages and scores are held in local React state and reset when the app restarts.
