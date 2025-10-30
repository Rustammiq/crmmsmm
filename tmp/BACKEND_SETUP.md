# Backend Setup Instructies

## Stap 1: Backend dependencies installeren

```bash
cd server
npm install
```

## Stap 2: Environment variabelen

Maak een `.env` bestand in de `server/` directory met:

```
PORT=3001
NODE_ENV=development
```

## Stap 3: Backend server starten

```bash
cd server
npm run dev
```

De server draait nu op `http://localhost:3001`

## Stap 4: Frontend starten (in aparte terminal)

```bash
npm run dev
```

De frontend draait op `http://localhost:8080` en maakt automatisch verbinding met de backend via de proxy.

## Testen

Ga naar `http://localhost:3001/api/health` om te controleren of de backend werkt.

Je zou moeten zien: `{"status":"ok","message":"CRM API is running"}`

## API Endpoints

Alle endpoints zijn beschikbaar op `/api/[resource]`:
- `/api/klanten`
- `/api/leads`
- `/api/opportunities`
- `/api/facturen`
- `/api/contracten`
- `/api/producten`

Elke resource heeft:
- `GET /api/[resource]` - Alle items ophalen
- `GET /api/[resource]/:id` - Item ophalen
- `POST /api/[resource]` - Nieuw item aanmaken
- `PUT /api/[resource]/:id` - Item updaten
- `DELETE /api/[resource]/:id` - Item verwijderen

