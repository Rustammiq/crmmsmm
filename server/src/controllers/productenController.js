import { v4 as uuidv4 } from 'uuid';

let producten = [
  { id: '1', naam: 'Website Ontwikkeling', categorie: 'Diensten', prijs: 5000, beschrijving: 'Volledige website ontwikkeling', voorraad: null },
  { id: '2', naam: 'Software Licentie', categorie: 'Software', prijs: 299, beschrijving: 'Jaarlijkse software licentie', voorraad: 100 },
  { id: '3', naam: 'Consulting Uur', categorie: 'Diensten', prijs: 150, beschrijving: 'Consulting per uur', voorraad: null },
];

export const getAllProducten = (req, res) => {
  res.json(producten);
};

export const getProductById = (req, res) => {
  const { id } = req.params;
  const product = producten.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({ error: 'Product niet gevonden' });
  }
  
  res.json(product);
};

export const createProduct = (req, res) => {
  const { naam, categorie, prijs, beschrijving, voorraad } = req.body;
  
  const nieuwProduct = {
    id: uuidv4(),
    naam,
    categorie: categorie || 'Overig',
    prijs: prijs || 0,
    beschrijving: beschrijving || '',
    voorraad: voorraad !== undefined ? voorraad : null
  };
  
  producten.push(nieuwProduct);
  res.status(201).json(nieuwProduct);
};

export const updateProduct = (req, res) => {
  const { id } = req.params;
  const { naam, categorie, prijs, beschrijving, voorraad } = req.body;
  
  const productIndex = producten.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product niet gevonden' });
  }
  
  producten[productIndex] = {
    ...producten[productIndex],
    naam: naam || producten[productIndex].naam,
    categorie: categorie || producten[productIndex].categorie,
    prijs: prijs !== undefined ? prijs : producten[productIndex].prijs,
    beschrijving: beschrijving !== undefined ? beschrijving : producten[productIndex].beschrijving,
    voorraad: voorraad !== undefined ? voorraad : producten[productIndex].voorraad
  };
  
  res.json(producten[productIndex]);
};

export const deleteProduct = (req, res) => {
  const { id } = req.params;
  const productIndex = producten.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product niet gevonden' });
  }
  
  producten = producten.filter(p => p.id !== id);
  res.json({ message: 'Product verwijderd' });
};

