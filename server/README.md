# Backend Server

Deze directory bevat de Express backend server voor de CRM applicatie.

## Setup

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

De server draait standaard op `http://localhost:3001`

## API Endpoints

### Klanten
- `GET /api/klanten` - Alle klanten ophalen
- `GET /api/klanten/:id` - Klant ophalen
- `POST /api/klanten` - Nieuwe klant aanmaken
- `PUT /api/klanten/:id` - Klant updaten
- `DELETE /api/klanten/:id` - Klant verwijderen

### Leads
- `GET /api/leads` - Alle leads ophalen
- `GET /api/leads/:id` - Lead ophalen
- `POST /api/leads` - Nieuwe lead aanmaken
- `PUT /api/leads/:id` - Lead updaten
- `DELETE /api/leads/:id` - Lead verwijderen

### Opportunities
- `GET /api/opportunities` - Alle opportunities ophalen
- `GET /api/opportunities/:id` - Opportunity ophalen
- `POST /api/opportunities` - Nieuwe opportunity aanmaken
- `PUT /api/opportunities/:id` - Opportunity updaten
- `DELETE /api/opportunities/:id` - Opportunity verwijderen

### Facturen
- `GET /api/facturen` - Alle facturen ophalen
- `GET /api/facturen/:id` - Factuur ophalen
- `POST /api/facturen` - Nieuwe factuur aanmaken
- `PUT /api/facturen/:id` - Factuur updaten
- `DELETE /api/facturen/:id` - Factuur verwijderen

### Contracten
- `GET /api/contracten` - Alle contracten ophalen
- `GET /api/contracten/:id` - Contract ophalen
- `POST /api/contracten` - Nieuw contract aanmaken
- `PUT /api/contracten/:id` - Contract updaten
- `DELETE /api/contracten/:id` - Contract verwijderen

### Producten
- `GET /api/producten` - Alle producten ophalen
- `GET /api/producten/:id` - Product ophalen
- `POST /api/producten` - Nieuw product aanmaken
- `PUT /api/producten/:id` - Product updaten
- `DELETE /api/producten/:id` - Product verwijderen

## Data Structure

Momenteel gebruikt de server in-memory data (mock data). Dit wordt later vervangen door een database.

## Development

- `npm run dev` - Start development server met auto-reload
- `npm start` - Start production server

