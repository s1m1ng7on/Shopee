# Shopee

Shopee is a mobile app with an ASP.NET Core Web API backend.

## Tech Stack

- **Mobile:** React Native (Expo)
- **Backend:** ASP.NET Core Web API (C#)

## Project Structure

```text
shopee/
├── api/
│   ├── ProjectFAPI/       # Web API (startup project)
│   ├── Shopee.Data/       # Data layer
│   ├── Shopee.Services/   # Business logic
│   └── api.slnx           # Solution file
├── mobile/                # Expo app
├── package.json           # Root scripts
└── README.md
```

## Requirements

- [.NET SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/)
- Expo Go on your phone (or an Android/iOS emulator)

## Getting Started

### 1. Install dependencies

```bash
cd mobile
npm install
```

### 2. Configure the API address

In the mobile app, create a `.env.local` file in the `mobile/` folder and set `EXPO_PUBLIC_API_URL` to your computer's local IP and port `5180`, not `localhost`:

```text
EXPO_PUBLIC_API_URL=http://192.168.1.x:5180
```

The phone and the computer must be on the same Wi-Fi network.

### 3. Run

Start both the API and the app:

```bash
npm run dev
```

Or run them separately:

```bash
npm run api   # starts the Web API
npm run app   # starts Expo
```

Alternatively, you can open `api/api.slnx` in Visual Studio, set `ProjectFAPI` as the startup project, and press F5 to run the API.

## Scripts

| Command       | Description         |
| :------------ | :------------------ |
| `npm run api` | Start the Web API   |
| `npm run app` | Start the Expo app  |
| `npm run dev` | Start both together |

## Status

In development.
