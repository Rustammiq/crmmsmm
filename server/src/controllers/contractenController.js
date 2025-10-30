import { v4 as uuidv4 } from 'uuid';

let contracten = [
  { id: '1', nummer: 'CON-2024-001', klant: 'Bouwbedrijf De Jong', bedrag: 125000, status: 'Actief', startDatum: '2024-01-15', eindDatum: '2025-01-15' },
  { id: '2', nummer: 'CON-2024-002', klant: 'Van der Berg Aannemers', bedrag: 89500, status: 'Actief', startDatum: '2024-01-12', eindDatum: '2025-01-12' },
  { id: '3', nummer: 'CON-2024-003', klant: 'Constructie Partners', bedrag: 45000, status: 'Verlopen', startDatum: '2023-01-10', eindDatum: '2024-01-10' },
];

export const getAllContracten = (req, res) => {
  res.json(contracten);
};

export const getContractById = (req, res) => {
  const { id } = req.params;
  const contract = contracten.find(c => c.id === id);
  
  if (!contract) {
    return res.status(404).json({ error: 'Contract niet gevonden' });
  }
  
  res.json(contract);
};

export const createContract = (req, res) => {
  const { nummer, klant, bedrag, status, startDatum, eindDatum } = req.body;
  
  const nieuwContract = {
    id: uuidv4(),
    nummer: nummer || `CON-${new Date().getFullYear()}-${String(contracten.length + 1).padStart(3, '0')}`,
    klant: klant || '',
    bedrag: bedrag || 0,
    status: status || 'Actief',
    startDatum: startDatum || new Date().toISOString().split('T')[0],
    eindDatum: eindDatum || new Date().toISOString().split('T')[0]
  };
  
  contracten.push(nieuwContract);
  res.status(201).json(nieuwContract);
};

export const updateContract = (req, res) => {
  const { id } = req.params;
  const { nummer, klant, bedrag, status, startDatum, eindDatum } = req.body;
  
  const contractIndex = contracten.findIndex(c => c.id === id);
  
  if (contractIndex === -1) {
    return res.status(404).json({ error: 'Contract niet gevonden' });
  }
  
  contracten[contractIndex] = {
    ...contracten[contractIndex],
    nummer: nummer || contracten[contractIndex].nummer,
    klant: klant || contracten[contractIndex].klant,
    bedrag: bedrag !== undefined ? bedrag : contracten[contractIndex].bedrag,
    status: status || contracten[contractIndex].status,
    startDatum: startDatum || contracten[contractIndex].startDatum,
    eindDatum: eindDatum || contracten[contractIndex].eindDatum
  };
  
  res.json(contracten[contractIndex]);
};

export const deleteContract = (req, res) => {
  const { id } = req.params;
  const contractIndex = contracten.findIndex(c => c.id === id);
  
  if (contractIndex === -1) {
    return res.status(404).json({ error: 'Contract niet gevonden' });
  }
  
  contracten = contracten.filter(c => c.id !== id);
  res.json({ message: 'Contract verwijderd' });
};

