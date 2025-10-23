import axios from 'axios';

// Configuração da API para conectar com Spring Boot
const API_BASE_URL = 'http://localhost:8082/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await api.request({
      url: endpoint,
      ...options
    });
    return response.data;
  } catch (error) {
    console.error('Erro na API:', error);
    throw error.response?.data || error;
  }
};

// Serviços de autenticação
export const authService = {
  login: (email, senha) => {
    return apiRequest('/v1/usuarios/login', {
      method: 'POST',
      data: { email, senha },
    });
  },

  cadastro: async (userData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/v1/usuarios`, userData, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro no cadastro:', error);
      throw error.response?.data || error;
    }
  },
};

// Serviços de recursos
export const recursoService = {
  listar: () => {
    return apiRequest('/recursos');
  },

  listarAdmin: () => {
    return apiRequest('/recursos/admin');
  },

  criar: (recurso) => {
    return apiRequest('/recursos', {
      method: 'POST',
      data: recurso,
    });
  },

  atualizarStatus: (id, ativo) => {
    return apiRequest(`/recursos/${id}/status`, {
      method: 'PUT',
      data: { ativo },
    });
  },

  deletar: (id) => {
    return apiRequest(`/recursos/${id}`, {
      method: 'DELETE',
    });
  },
};

// Serviços de depoimentos
export const depoimentoService = {
  listar: () => {
    return apiRequest('/depoimentos');
  },

  listarAdmin: () => {
    return apiRequest('/depoimentos/admin');
  },

  listarPendentes: () => {
    return apiRequest('/depoimentos/pendentes');
  },

  criar: (depoimento) => {
    return apiRequest('/depoimentos', {
      method: 'POST',
      data: depoimento,
    });
  },

  aprovar: (id) => {
    return apiRequest(`/depoimentos/${id}/aprovar`, {
      method: 'PUT',
    });
  },

  alterarVisibilidade: (id, visivel) => {
    return apiRequest(`/depoimentos/${id}/visibilidade`, {
      method: 'PUT',
      data: { visivel },
    });
  },

  deletar: (id) => {
    return apiRequest(`/depoimentos/${id}`, {
      method: 'DELETE',
    });
  },
};

// Serviços de contatos
export const contatoService = {
  listar: () => {
    return apiRequest('/contatos');
  },

  listarNaoLidos: () => {
    return apiRequest('/contatos/nao-lidos');
  },

  contarNaoLidos: () => {
    return apiRequest('/contatos/count-nao-lidos');
  },

  criar: (contato) => {
    return apiRequest('/contatos', {
      method: 'POST',
      data: contato,
    });
  },

  marcarComoLido: (id, lido) => {
    return apiRequest(`/contatos/${id}/lido`, {
      method: 'PUT',
      data: { lido },
    });
  },
};

// Serviços de usuários
export const usuarioService = {
  listar: () => {
    return apiRequest('/usuarios');
  },

  alterarTipo: (id, tipo) => {
    return apiRequest(`/usuarios/${id}/tipo`, {
      method: 'PUT',
      data: { tipo },
    });
  },

  alterarStatus: (id, ativo) => {
    return apiRequest(`/usuarios/${id}/status`, {
      method: 'PUT',
      data: { ativo },
    });
  },
};