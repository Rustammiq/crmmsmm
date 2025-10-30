import { v4 as uuidv4 } from 'uuid';

let leads = [
  { id: '1', naam: 'John Doe', email: 'john@example.com', bedrijf: 'Startup Inc', status: 'Nieuw', waarde: 15000, createdAt: '2024-01-10' },
  { id: '2', naam: 'Jane Smith', email: 'jane@example.com', bedrijf: 'Tech Corp', status: 'In behandeling', waarde: 25000, createdAt: '2024-01-15' },
  { id: '3', naam: 'Bob Johnson', email: 'bob@example.com', bedrijf: 'Innovate Ltd', status: 'Gekwalificeerd', waarde: 35000, createdAt: '2024-01-20' },
];

export const getAllLeads = (req, res) => {
  res.json(leads);
};

export const getLeadById = (req, res) => {
  const { id } = req.params;
  const lead = leads.find(l => l.id === id);
  
  if (!lead) {
    return res.status(404).json({ error: 'Lead niet gevonden' });
  }
  
  res.json(lead);
};

export const createLead = (req, res) => {
  const { naam, email, bedrijf, status, waarde } = req.body;
  
  const nieuweLead = {
    id: uuidv4(),
    naam,
    email,
    bedrijf: bedrijf || '',
    status: status || 'Nieuw',
    waarde: waarde || 0,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  leads.push(nieuweLead);
  res.status(201).json(nieuweLead);
};

export const updateLead = (req, res) => {
  const { id } = req.params;
  const { naam, email, bedrijf, status, waarde } = req.body;
  
  const leadIndex = leads.findIndex(l => l.id === id);
  
  if (leadIndex === -1) {
    return res.status(404).json({ error: 'Lead niet gevonden' });
  }
  
  leads[leadIndex] = {
    ...leads[leadIndex],
    naam: naam || leads[leadIndex].naam,
    email: email || leads[leadIndex].email,
    bedrijf: bedrijf || leads[leadIndex].bedrijf,
    status: status || leads[leadIndex].status,
    waarde: waarde !== undefined ? waarde : leads[leadIndex].waarde
  };
  
  res.json(leads[leadIndex]);
};

export const deleteLead = (req, res) => {
  const { id } = req.params;
  const leadIndex = leads.findIndex(l => l.id === id);
  
  if (leadIndex === -1) {
    return res.status(404).json({ error: 'Lead niet gevonden' });
  }
  
  leads = leads.filter(l => l.id !== id);
  res.json({ message: 'Lead verwijderd' });
};

