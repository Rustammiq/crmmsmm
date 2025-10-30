import { v4 as uuidv4 } from 'uuid';

let facturen = [
  { id: '1', nummer: 'INV-2024-001', klant: 'Acme Corporation', bedrag: 12500, status: 'Betaald', datum: '2024-01-15', vervaldatum: '2024-02-15' },
  { id: '2', nummer: 'INV-2024-002', klant: 'TechStart BV', bedrag: 8900, status: 'Open', datum: '2024-01-20', vervaldatum: '2024-02-20' },
  { id: '3', nummer: 'INV-2024-003', klant: 'Innovate Solutions', bedrag: 4500, status: 'Overdue', datum: '2024-01-10', vervaldatum: '2024-02-10' },
];

export const getAllFacturen = (req, res) => {
  res.json(facturen);
};

export const getFactuurById = (req, res) => {
  const { id } = req.params;
  const factuur = facturen.find(f => f.id === id);
  
  if (!factuur) {
    return res.status(404).json({ error: 'Factuur niet gevonden' });
  }
  
  res.json(factuur);
};

export const createFactuur = (req, res) => {
  const { nummer, klant, bedrag, status, datum, vervaldatum } = req.body;
  
  const nieuweFactuur = {
    id: uuidv4(),
    nummer: nummer || `INV-${new Date().getFullYear()}-${String(facturen.length + 1).padStart(3, '0')}`,
    klant: klant || '',
    bedrag: bedrag || 0,
    status: status || 'Open',
    datum: datum || new Date().toISOString().split('T')[0],
    vervaldatum: vervaldatum || new Date().toISOString().split('T')[0]
  };
  
  facturen.push(nieuweFactuur);
  res.status(201).json(nieuweFactuur);
};

export const updateFactuur = (req, res) => {
  const { id } = req.params;
  const { nummer, klant, bedrag, status, datum, vervaldatum } = req.body;
  
  const factuurIndex = facturen.findIndex(f => f.id === id);
  
  if (factuurIndex === -1) {
    return res.status(404).json({ error: 'Factuur niet gevonden' });
  }
  
  facturen[factuurIndex] = {
    ...facturen[factuurIndex],
    nummer: nummer || facturen[factuurIndex].nummer,
    klant: klant || facturen[factuurIndex].klant,
    bedrag: bedrag !== undefined ? bedrag : facturen[factuurIndex].bedrag,
    status: status || facturen[factuurIndex].status,
    datum: datum || facturen[factuurIndex].datum,
    vervaldatum: vervaldatum || facturen[factuurIndex].vervaldatum
  };
  
  res.json(facturen[factuurIndex]);
};

export const deleteFactuur = (req, res) => {
  const { id } = req.params;
  const factuurIndex = facturen.findIndex(f => f.id === id);
  
  if (factuurIndex === -1) {
    return res.status(404).json({ error: 'Factuur niet gevonden' });
  }
  
  facturen = facturen.filter(f => f.id !== id);
  res.json({ message: 'Factuur verwijderd' });
};

