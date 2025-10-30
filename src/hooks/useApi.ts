import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { klantenAPI, leadsAPI, opportunitiesAPI, facturenAPI, contractenAPI, productenAPI, aiAgentsAPI } from '@/lib/api';

// Klanten hooks
export const useKlanten = () => {
  return useQuery({
    queryKey: ['klanten'],
    queryFn: () => klantenAPI.getAll(),
  });
};

export const useKlant = (id: string) => {
  return useQuery({
    queryKey: ['klanten', id],
    queryFn: () => klantenAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateKlant = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => klantenAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['klanten'] });
    },
  });
};

export const useUpdateKlant = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => klantenAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['klanten'] });
    },
  });
};

export const useDeleteKlant = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => klantenAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['klanten'] });
    },
  });
};

// Leads hooks
export const useLeads = () => {
  return useQuery({
    queryKey: ['leads'],
    queryFn: () => leadsAPI.getAll(),
  });
};

export const useCreateLead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => leadsAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

export const useUpdateLead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => leadsAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

export const useDeleteLead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => leadsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

// Opportunities hooks
export const useOpportunities = () => {
  return useQuery({
    queryKey: ['opportunities'],
    queryFn: () => opportunitiesAPI.getAll(),
  });
};

export const useCreateOpportunity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => opportunitiesAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities'] });
    },
  });
};

export const useUpdateOpportunity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => opportunitiesAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities'] });
    },
  });
};

export const useDeleteOpportunity = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => opportunitiesAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opportunities'] });
    },
  });
};

// Facturen hooks
export const useFacturen = () => {
  return useQuery({
    queryKey: ['facturen'],
    queryFn: () => facturenAPI.getAll(),
  });
};

export const useCreateFactuur = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => facturenAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facturen'] });
    },
  });
};

// Contracten hooks
export const useContracten = () => {
  return useQuery({
    queryKey: ['contracten'],
    queryFn: () => contractenAPI.getAll(),
  });
};

export const useCreateContract = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => contractenAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contracten'] });
    },
  });
};

// Producten hooks
export const useProducten = () => {
  return useQuery({
    queryKey: ['producten'],
    queryFn: () => productenAPI.getAll(),
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => productenAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['producten'] });
    },
  });
};

// AI Agents hooks
export const useAIAgents = () => {
  return useQuery({
    queryKey: ['ai-agents'],
    queryFn: () => aiAgentsAPI.getAll(),
  });
};

export const useAIAgent = (id: string) => {
  return useQuery({
    queryKey: ['ai-agents', id],
    queryFn: () => aiAgentsAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateAIAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => aiAgentsAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-agents'] });
    },
  });
};

export const useUpdateAIAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => aiAgentsAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-agents'] });
    },
  });
};

export const useDeleteAIAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => aiAgentsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-agents'] });
    },
  });
};

export const useChatWithAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, message, context }: { id: string; message: string; context?: string }) => 
      aiAgentsAPI.chat(id, message, context),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-agents'] });
    },
  });
};

export const useProcessTaskWithAgent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, task, data }: { id: string; task: string; data?: any }) => 
      aiAgentsAPI.processTask(id, task, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-agents'] });
    },
  });
};
