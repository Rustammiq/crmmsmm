import { v4 as uuidv4 } from 'uuid';

let opportunities = [
  { id: '1', naam: 'Website Redesign', klant: 'Acme Corp', waarde: 45000, status: 'Open', waarschijnlijkheid: 75, verwachteSluiting: '2024-03-15' },
  { id: '2', naam: 'Software Implementatie', klant: 'TechStart BV', waarde: 78000, status: 'Open', waarschijnlijkheid: 60, verwachteSluiting: '2024-04-01' },
  { id: '3', naam: 'Consulting Project', klant: 'Innovate Solutions', waarde: 32000, status: 'Gewonnen', waarschijnlijkheid: 100, verwachteSluiting: '2024-02-28' },
];

export const getAllOpportunities = (req, res) => {
  res.json(opportunities);
};

export const getOpportunityById = (req, res) => {
  const { id } = req.params;
  const opportunity = opportunities.find(o => o.id === id);
  
  if (!opportunity) {
    return res.status(404).json({ error: 'Opportunity niet gevonden' });
  }
  
  res.json(opportunity);
};

export const createOpportunity = (req, res) => {
  const { naam, klant, waarde, status, waarschijnlijkheid, verwachteSluiting } = req.body;
  
  const nieuweOpportunity = {
    id: uuidv4(),
    naam,
    klant: klant || '',
    waarde: waarde || 0,
    status: status || 'Open',
    waarschijnlijkheid: waarschijnlijkheid || 0,
    verwachteSluiting: verwachteSluiting || new Date().toISOString().split('T')[0]
  };
  
  opportunities.push(nieuweOpportunity);
  res.status(201).json(nieuweOpportunity);
};

export const updateOpportunity = (req, res) => {
  const { id } = req.params;
  const { naam, klant, waarde, status, waarschijnlijkheid, verwachteSluiting } = req.body;
  
  const oppIndex = opportunities.findIndex(o => o.id === id);
  
  if (oppIndex === -1) {
    return res.status(404).json({ error: 'Opportunity niet gevonden' });
  }
  
  opportunities[oppIndex] = {
    ...opportunities[oppIndex],
    naam: naam || opportunities[oppIndex].naam,
    klant: klant || opportunities[oppIndex].klant,
    waarde: waarde !== undefined ? waarde : opportunities[oppIndex].waarde,
    status: status || opportunities[oppIndex].status,
    waarschijnlijkheid: waarschijnlijkheid !== undefined ? waarschijnlijkheid : opportunities[oppIndex].waarschijnlijkheid,
    verwachteSluiting: verwachteSluiting || opportunities[oppIndex].verwachteSluiting
  };
  
  res.json(opportunities[oppIndex]);
};

export const deleteOpportunity = (req, res) => {
  const { id } = req.params;
  const oppIndex = opportunities.findIndex(o => o.id === id);
  
  if (oppIndex === -1) {
    return res.status(404).json({ error: 'Opportunity niet gevonden' });
  }
  
  opportunities = opportunities.filter(o => o.id !== id);
  res.json({ message: 'Opportunity verwijderd' });
};

