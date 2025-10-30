import fetch from 'node-fetch';

// Mock database
let aiAgents = [
  { 
    id: 1, 
    name: "Customer Service Agent", 
    status: "Actief", 
    tasks: 142, 
    type: "Chatbot", 
    iconName: "Bot",
    model: "microsoft/DialoGPT-medium",
    description: "Helpt klanten met vragen en problemen"
  },
  { 
    id: 2, 
    name: "Lead Qualification Agent", 
    status: "Actief", 
    tasks: 89, 
    type: "Automation", 
    iconName: "Target",
    model: "distilbert-base-uncased-finetuned-sst-2-english",
    description: "Kwalificeert leads automatisch"
  },
  { 
    id: 3, 
    name: "Email Response Agent", 
    status: "Actief", 
    tasks: 234, 
    type: "Email", 
    iconName: "Mail",
    model: "t5-small",
    description: "Genereert automatische email antwoorden"
  },
  { 
    id: 4, 
    name: "Data Analysis Agent", 
    status: "Inactief", 
    tasks: 0, 
    type: "Analysis", 
    iconName: "Brain",
    model: "deepset/roberta-base-squad2",
    description: "Analyseert data en geeft inzichten"
  }
];

// Hugging Face API helper
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models';
const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY || '';

async function callHuggingFaceAPI(model, inputs, parameters = {}) {
  try {
    const url = `${HUGGINGFACE_API_URL}/${model}`;
    const headers = {
      'Content-Type': 'application/json',
    };
    
    // Only add Authorization header if API key is provided
    if (HUGGINGFACE_API_KEY) {
      headers['Authorization'] = `Bearer ${HUGGINGFACE_API_KEY}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        inputs,
        parameters: {
          max_length: 200,
          ...parameters
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Hugging Face API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Hugging Face API error:', error);
    throw error;
  }
}

// Get all agents
export const getAll = async (req, res) => {
  try {
    res.json(aiAgents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get agent by ID
export const getById = async (req, res) => {
  try {
    const agent = aiAgents.find(a => a.id === parseInt(req.params.id));
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }
    res.json(agent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new agent
export const create = async (req, res) => {
  try {
    const { name, type, status, description, model } = req.body;
    
    const iconMap = {
      "Chatbot": "Bot",
      "Automation": "Target",
      "Email": "Mail",
      "Analysis": "Brain",
      "Workflow": "Workflow",
      "Data Processing": "FileSearch"
    };

    const defaultModels = {
      "Chatbot": "microsoft/DialoGPT-medium",
      "Automation": "distilbert-base-uncased-finetuned-sst-2-english",
      "Email": "t5-small",
      "Analysis": "deepset/roberta-base-squad2",
      "Workflow": "gpt2",
      "Data Processing": "distilbert-base-uncased"
    };

    const newAgent = {
      id: aiAgents.length > 0 ? Math.max(...aiAgents.map(a => a.id)) + 1 : 1,
      name: name || 'New Agent',
      type: type || 'Chatbot',
      status: status || 'Actief',
      tasks: 0,
      iconName: iconMap[type] || "Bot",
      model: model || defaultModels[type] || "gpt2",
      description: description || `${type} agent`
    };

    aiAgents.push(newAgent);
    res.status(201).json(newAgent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update agent
export const update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const agentIndex = aiAgents.findIndex(a => a.id === id);
    
    if (agentIndex === -1) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    aiAgents[agentIndex] = {
      ...aiAgents[agentIndex],
      ...req.body,
      id // Preserve ID
    };

    res.json(aiAgents[agentIndex]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete agent
export const delete = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const agentIndex = aiAgents.findIndex(a => a.id === id);
    
    if (agentIndex === -1) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    aiAgents.splice(agentIndex, 1);
    res.json({ message: 'Agent deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Chat with agent
export const chat = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const agent = aiAgents.find(a => a.id === id);
    
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    if (agent.status !== 'Actief') {
      return res.status(400).json({ error: 'Agent is not active' });
    }

    const { message, context } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Prepare input based on agent type
    let input = message;
    if (context) {
      input = `${context}\n\nUser: ${message}\nAssistant:`;
    }

    // Call Hugging Face API
    let response;
    try {
      const apiResponse = await callHuggingFaceAPI(agent.model, input);
      
      // Handle different response formats
      if (Array.isArray(apiResponse)) {
        response = apiResponse[0];
      } else if (apiResponse.generated_text) {
        response = apiResponse.generated_text;
      } else if (apiResponse[0]?.generated_text) {
        response = apiResponse[0].generated_text;
      } else {
        response = JSON.stringify(apiResponse);
      }

      // Extract text from response if it's an object
      if (typeof response === 'object') {
        if (response.generated_text) {
          response = response.generated_text;
        } else if (response.label) {
          response = response.label;
        } else {
          response = JSON.stringify(response);
        }
      }

      // Clean up response
      if (typeof response === 'string') {
        // Remove the input from response if it's included
        response = response.replace(input, '').trim();
        // Remove any trailing "Assistant:" or "User:" tags
        response = response.replace(/^(Assistant:|User:)\s*/i, '').trim();
      }

    } catch (apiError) {
      console.error('API Error:', apiError);
      // Fallback response if API fails
      response = `Sorry, I'm having trouble processing your request right now. Error: ${apiError.message}`;
    }

    // Update agent task count
    agent.tasks = (agent.tasks || 0) + 1;

    res.json({
      agentId: id,
      agentName: agent.name,
      response: response || 'I received your message.',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
};

// Process task with agent
export const processTask = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const agent = aiAgents.find(a => a.id === id);
    
    if (!agent) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    if (agent.status !== 'Actief') {
      return res.status(400).json({ error: 'Agent is not active' });
    }

    const { task, data } = req.body;
    
    if (!task) {
      return res.status(400).json({ error: 'Task is required' });
    }

    // Process task based on agent type
    let result;
    try {
      const input = `Task: ${task}\nData: ${JSON.stringify(data || {})}\nResult:`;
      const apiResponse = await callHuggingFaceAPI(agent.model, input);
      
      if (Array.isArray(apiResponse)) {
        result = apiResponse[0];
      } else {
        result = apiResponse;
      }

      // Update agent task count
      agent.tasks = (agent.tasks || 0) + 1;

      res.json({
        agentId: id,
        agentName: agent.name,
        task,
        result,
        timestamp: new Date().toISOString()
      });

    } catch (apiError) {
      console.error('API Error:', apiError);
      res.status(500).json({ 
        error: 'Failed to process task',
        message: apiError.message 
      });
    }

  } catch (error) {
    console.error('Process task error:', error);
    res.status(500).json({ error: error.message });
  }
};

export default {
  getAll,
  getById,
  create,
  update,
  delete,
  chat,
  processTask
};

