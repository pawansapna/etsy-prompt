const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// LM Studio API endpoint
app.post('/api/lmstudio', async (req, res) => {
    try {
        const { systemPrompt, userPrompt } = req.body;
        
        const response = await axios.post('http://localhost:1234/v1/chat/completions', {
            model: 'local-model',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 4000
        });
        
        res.json({ content: response.data.choices[0].message.content });
    } catch (error) {
        console.error('LM Studio Error:', error.message);
        res.status(500).json({ error: 'Failed to connect to LM Studio' });
    }
});

// Ollama API endpoint
app.post('/api/ollama', async (req, res) => {
    try {
        const { systemPrompt, userPrompt } = req.body;
        
        const response = await axios.post('http://localhost:11434/api/generate', {
            model: 'llama2',
            prompt: `${systemPrompt}\n\nUser: ${userPrompt}`,
            stream: false
        });
        
        res.json({ content: response.data.response });
    } catch (error) {
        console.error('Ollama Error:', error.message);
        res.status(500).json({ error: 'Failed to connect to Ollama' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'AI Prompt Factory PRO backend is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 AI Prompt Factory PRO Backend`);
    console.log(`   Server running at http://localhost:${PORT}`);
    console.log(`   Frontend available at http://localhost:${PORT}/index.html`);
});
