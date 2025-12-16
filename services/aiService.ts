import { ChatMessage } from "../types";

export const sendMessageToAI = async (
  history: ChatMessage[],
  newMessage: string
): Promise<{ text: string; suggestions: string[] }> => {

  // --- REAL DEEPSEEK IMPLEMENTATION (via Backend Proxy) ---
  try {
    console.log("Chamando backend proxy...");

    // Usar URL relativa para funcionar tanto em dev quanto em produção
    const apiUrl = import.meta.env.DEV
      ? "http://localhost:3001/api/chat"
      : "/api/chat";

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        history: history,
        newMessage: newMessage
      })
    });

    console.log("Status da resposta:", response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Backend Error:", errorData);
      throw new Error(errorData.error || "Erro no servidor");
    }

    const data = await response.json();
    console.log("Resposta do backend:", data);

    return {
      text: data.text || "Desculpe, não entendi.",
      suggestions: data.suggestions || ["Agendar Visita", "Falar no WhatsApp"]
    };

  } catch (error) {
    console.error("Erro ao chamar backend:", error);
    return {
      text: "Estou com uma instabilidade momentânea na conexão. Mas não se preocupe, podemos agendar sua visita agora mesmo.",
      suggestions: ["Agendar Visita", "Tentar novamente"]
    };
  }
};
