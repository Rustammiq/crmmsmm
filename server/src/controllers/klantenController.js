import { v4 as uuidv4 } from 'uuid';

// Mock data - later vervangen door database
let klanten = [
  { id: '1', naam: 'Acme Corporation', email: 'contact@acme.com', telefoon: '+31 20 1234567', status: 'Actief', waarde: 125000, createdAt: '2024-01-15' },
  { id: '2', naam: 'TechStart BV', email: 'info@techstart.nl', telefoon: '+31 20 2345678', status: 'Actief', waarde: 89000, createdAt: '2024-01-20' },
  { id: '3', naam: 'Innovate Solutions', email: 'hello@innovate.nl', telefoon: '+31 20 3456789', status: 'Prospect', waarde: 45000, createdAt: '2024-02-01' },
];

export const getAllKlanten = (req, res) => {
  res.json(klanten);
};

export const getKlantById = (req, res) => {
  const { id } = req.params;
  const klant = klanten.find(k => k.id === id);
  
  if (!klant) {
    return res.status(404).json({ error: 'Klant niet gevonden' });
  }
  
  res.json(klant);
};

export const createKlant = (req, res) => {
  const { naam, email, telefoon, status, waarde } = req.body;
  
  const nieuweKlant = {
    id: uuidv4(),
    naam,
    email,
    telefoon: telefoon || '',
    status: status || 'Prospect',
    waarde: waarde || 0,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  klanten.push(nieuweKlant);
  res.status(201).json(nieuweKlant);
};

export const updateKlant = (req, res) => {
  const { id } = req.params;
  const { naam, email, telefoon, status, waarde } = req.body;
  
  const klantIndex = klanten.findIndex(k => k.id === id);
  
  if (klantIndex === -1) {
    return res.status(404).json({ error: 'Klant niet gevonden' });
  }
  
  klanten[klantIndex] = {
    ...klanten[klantIndex],
    naam: naam || klanten[klantIndex].naam,
    email: email || klanten[klantIndex].email,
    telefoon: telefoon || klanten[klantIndex].telefoon,
    status: status || klanten[klantIndex].status,
    waarde: waarde !== undefined ? waarde : klanten[klantIndex].waarde
  };
  
  res.json(klanten[klantIndex]);
};

export const deleteKlant = (req, res) => {
  const { id } = req.params;
  const klantIndex = klanten.findIndex(k => k.id === id);
  
  if (klantIndex === -1) {
    return res.status(404).json({ error: 'Klant niet gevonden' });
  }
  
  klanten = klanten.filter(k => k.id !== id);
  res.json({ message: 'Klant verwijderd' });
};

