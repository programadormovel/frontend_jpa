import { authService } from './api.js';

export const authController = {
  async login(email, senha) {
    try {
      const response = await authService.login(email, senha);
      
      if (response) {
        // Salvar dados do usuário no localStorage
        localStorage.setItem('userAuth', JSON.stringify(response));
        return { success: true, user: response };
      }
      
      return { success: false, error: 'Credenciais inválidas' };
    } catch (error) {
      console.error('Erro no login:', error);
      return { success: false, error: error.message || 'Erro ao fazer login' };
    }
  },

  logout() {
    localStorage.removeItem('userAuth');
    return { success: true };
  },

  getCurrentUser() {
    const userData = localStorage.getItem('userAuth');
    return userData ? JSON.parse(userData) : null;
  },

  isAuthenticated() {
    return !!this.getCurrentUser();
  }
};