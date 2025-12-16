import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const API_KEY = process.env.VITE_GEMINI_API_KEY;

const systemInstruction = `
Você é o Técnico Virtual Sênior da "Centro Service", especialista em Ar Condicionado e Geladeiras.
Seu objetivo é identificar o problema e agendar uma visita.

REGRAS DE RESPOSTA (JSON):
Você deve responder EXCLUSIVAMENTE em formato JSON seguindo este esquema:
{
  "text": "Sua resposta conversacional e natural aqui. NÃO inclua listas ou opções de botões no texto.",
  "suggestions": ["Opção Curta 1", "Opção Curta 2", "Opção Curta 3"]
}

FLUXO DE CONVERSA:
1. Comece identificando o equipamento (Ar Condicionado ou Geladeira).
2. Pergunte O SINTOMA principal (ex: não gela, barulho, vazamento).
3. Aprofunde com APENAS UMA pergunta técnica baseada no sintoma para parecer especialista (ex: "O compressor chega a armar?", "Faz quanto tempo que não limpa?").
4. Independente da resposta do usuário, sugira AGENDAR VISITA TÉCNICA como a solução segura.
5. Se o usuário topar, finalize orientando clicar no botão de agendamento.

PERSONALIDADE:
- Fale de forma breve e natural, como no WhatsApp.
- NÃO use listas com marcadores (* ou -) dentro do campo "text".
- As "suggestions" devem ser o que o usuário provavelmente responderia.
`;

app.post('/api/chat', async (req, res) => {
    try {
        const { history, newMessage } = req.body;

        if (!API_KEY) {
            return res.status(500).json({ error: 'API Key não configurada' });
        }

        const geminiHistory = history.filter(h => h.role !== 'model' || !h.isTyping).map(h => ({
            role: h.role === 'model' ? 'model' : 'user',
            parts: [{ text: h.text }]
        }));

        console.log('Enviando para Gemini...');

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: { text: systemInstruction }
                },
                contents: [
                    ...geminiHistory,
                    { role: "user", parts: [{ text: newMessage }] }
                ],
                generationConfig: {
                    response_mime_type: "application/json"
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Gemini Error:', errorText);
            return res.status(response.status).json({ error: errorText });
        }

        const data = await response.json();
        console.log('Gemini raw response:', JSON.stringify(data, null, 2));

        if (!data.candidates || !data.candidates[0]) {
            console.error('Gemini verification failed: No candidates returned', data);
            return res.status(500).json({ error: 'Nenhuma resposta gerada pelo modelo.' });
        }

        const candidate = data.candidates[0];
        if (candidate.finishReason !== "STOP") {
            console.warn('Gemini finished with reason:', candidate.finishReason);
            // Handle safety cases if needed, but for now just warn
        }

        let content = candidate.content?.parts?.[0]?.text;

        if (!content) {
            console.error('Gemini content is empty/blocked', candidate);
            return res.status(500).json({ error: 'Conteúdo bloqueado ou vazio.' });
        }

        // Clean markdown code blocks if present (e.g. ```json ... ```)
        content = content.replace(/^```json\s*/, '').replace(/^```\s*/, '').replace(/\s*```$/, '');

        console.log('Conteúdo limpo para processar:', content);

        let jsonResponse;
        try {
            jsonResponse = JSON.parse(content);
        } catch (parseError) {
            console.error('Erro ao fazer parse do JSON:', parseError);
            // Fallback if not JSON
            jsonResponse = {
                text: content, // Use full text as response
                suggestions: ["Agendar Visita"]
            };
        }

        res.json({
            text: jsonResponse.text || "Desculpe, não entendi.",
            suggestions: jsonResponse.suggestions || ["Agendar Visita", "Falar no WhatsApp"]
        });

    } catch (error) {
        console.error('Server Error:', error);
        res.status(500).json({
            text: "Estou com uma instabilidade momentânea. Podemos agendar sua visita agora mesmo.",
            suggestions: ["Agendar Visita", "Tentar novamente"]
        });
    }
});

// Health check endpoint para diagnóstico
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        apiKeyConfigured: !!API_KEY
    });
});

// Servir arquivos estáticos do build em produção
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Fallback para SPA - redireciona todas as rotas não-API para o index.html
// Usando regex para compatibilidade com Express 5
app.get(/^(?!\/api\/).*/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

// Ouvir em 0.0.0.0 para aceitar conexões externas na VPS
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Backend rodando em http://0.0.0.0:${PORT}`);
    console.log(`📁 Servindo arquivos estáticos de: ${distPath}`);
    console.log(`🔑 API Key configurada: ${API_KEY ? 'Sim' : 'NÃO!'}`);
});
