// Arquivo de configuração do cliente Axios para comunicação com a API. Com ele, eu posso centralizar a configuração do Axios, incluindo a URL base da API, cabeçalhos padrão e interceptadores para tratamento de erros.

import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para tratamento de erros global. Com ele, eu posso capturar erros de resposta da API e tratá-los de forma consistente em toda a aplicação.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);

export { apiClient };
