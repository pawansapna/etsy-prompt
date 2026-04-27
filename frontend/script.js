// Global state
let currentMode = 'prompt';
let currentQuantity = 10;
let generatedPrompts = [];
let productData = {};
let researchData = {};

// Initialize quantity buttons
document.querySelectorAll('.qty-btn').forEach(btn => {
    if (btn.dataset.qty == 10) {
        btn.classList.add('bg-blue-600');
    }
});

// Set quantity from preset buttons
function setQuantity(qty) {
    currentQuantity = qty;
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.classList.remove('bg-blue-600');
        if (parseInt(btn.dataset.qty) === qty) {
            btn.classList.add('bg-blue-600');
        }
    });
    document.getElementById('customQty').value = '';
}

// Set custom quantity
function setCustomQuantity(value) {
    if (value && value > 0) {
        currentQuantity = parseInt(value);
        document.querySelectorAll('.qty-btn').forEach(btn => {
            btn.classList.remove('bg-blue-600');
        });
    }
}

// Set mode (prompt or product)
function setMode(mode) {
    currentMode = mode;
    const promptBtn = document.getElementById('promptModeBtn');
    const productBtn = document.getElementById('productModeBtn');
    
    if (mode === 'prompt') {
        promptBtn.classList.add('bg-blue-600');
        productBtn.classList.remove('bg-blue-600');
    } else {
        productBtn.classList.add('bg-blue-600');
        promptBtn.classList.remove('bg-blue-600');
    }
}

// Switch tabs
function switchTab(tabName) {
    // Hide all content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('[id^="tab-"]').forEach(tab => {
        tab.classList.remove('tab-active');
        tab.classList.add('text-gray-400');
    });
    
    // Show selected content
    document.getElementById(`content-${tabName}`).classList.remove('hidden');
    
    // Add active class to selected tab
    const activeTab = document.getElementById(`tab-${tabName}`);
    activeTab.classList.add('tab-active');
    activeTab.classList.remove('text-gray-400');
}

// Generate prompts
async function generatePrompts() {
    const idea = document.getElementById('ideaInput').value.trim();
    const category = document.getElementById('categorySelect').value;
    const apiType = document.getElementById('apiSelect').value;
    
    if (!idea) {
        alert('Please enter an idea or niche');
        return;
    }
    
    // Show loading
    document.getElementById('loadingSection').classList.remove('hidden');
    document.getElementById('outputSection').classList.add('hidden');
    document.getElementById('generateBtn').disabled = true;
    document.getElementById('generateBtn').innerHTML = '<span>⏳ Generating...</span>';
    
    try {
        // Build system prompt
        const systemPrompt = buildSystemPrompt();
        
        // Build user prompt
        const userPrompt = buildUserPrompt(idea, category);
        
        // Call AI API
        let response;
        if (apiType === 'lmstudio') {
            response = await callLMStudio(systemPrompt, userPrompt);
        } else {
            response = await callOllama(systemPrompt, userPrompt);
        }
        
        // Parse response
        const parsedData = parseAIResponse(response, idea, category);
        
        // Store data
        generatedPrompts = parsedData.prompts;
        productData = parsedData.product || {};
        researchData = parsedData.research || {};
        
        // Display results
        displayPrompts(generatedPrompts);
        displayProduct(productData);
        displayResearch(researchData);
        
        // Show output section
        document.getElementById('loadingSection').classList.add('hidden');
        document.getElementById('outputSection').classList.remove('hidden');
        document.getElementById('promptCount').textContent = generatedPrompts.length;
        
        // Switch to prompts tab
        switchTab('prompts');
        
    } catch (error) {
        console.error('Error generating prompts:', error);
        alert('Error generating prompts: ' + error.message);
        document.getElementById('loadingSection').classList.add('hidden');
    } finally {
        document.getElementById('generateBtn').disabled = false;
        document.getElementById('generateBtn').innerHTML = '<span>⚡ Generate Prompts</span>';
    }
}

// Build system prompt
function buildSystemPrompt() {
    let prompt = `You are an expert AI Prompt Engineer and Digital Product Creator.

Your job:
- Generate high-quality, actionable prompts
- Avoid generic outputs
- Include context, constraints, and format
- Make prompts usable without editing

${currentMode === 'product' ? `
If product mode is enabled:
- Create product name
- Write high-converting description
- Suggest pricing
- Format as a sellable bundle
` : ''}

Each prompt must include:
1. Title
2. Use Case
3. Prompt
4. Output Format

Respond in JSON format with the following structure:
{
    "prompts": [
        {
            "title": "Prompt title",
            "useCase": "Use case description",
            "prompt": "The actual prompt text",
            "outputFormat": "Expected output format"
        }
    ],
    ${currentMode === 'product' ? `
    "product": {
        "name": "Product name",
        "description": "Sales copy description",
        "features": ["feature1", "feature2"],
        "targetAudience": "Target audience description",
        "pricing": "$XX.XX"
    },
    ` : ''}
    "research": {
        "demand": "Low/Medium/High",
        "audience": "Target audience details",
        "useCases": ["use case 1", "use case 2"],
        "competitors": "Competitor insights"
    }
}`;

    return prompt;
}

// Build user prompt
function buildUserPrompt(idea, category) {
    return `Generate ${currentQuantity} high-quality prompts for: "${idea}"
Category: ${category}

Make each prompt:
- Specific and actionable
- Include clear context and constraints
- Ready to use without editing
- Varied in approach and angle

${currentMode === 'product' ? 'Also create product details for selling these prompts as a digital product.' : ''}

Include market research data for this niche.`;
}

// Call LM Studio API
async function callLMStudio(systemPrompt, userPrompt) {
    const endpoint = 'http://localhost:1234/v1/chat/completions';
    
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'local-model',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 4000
        })
    });
    
    if (!response.ok) {
        throw new Error('LM Studio API error: ' + response.statusText);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

// Call Ollama API
async function callOllama(systemPrompt, userPrompt) {
    const endpoint = 'http://localhost:11434/api/generate';
    
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'llama2',
            prompt: `${systemPrompt}\n\nUser: ${userPrompt}`,
            stream: false
        })
    });
    
    if (!response.ok) {
        throw new Error('Ollama API error: ' + response.statusText);
    }
    
    const data = await response.json();
    return data.response;
}

// Parse AI response
function parseAIResponse(responseText, idea, category) {
    try {
        // Try to extract JSON from response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const jsonData = JSON.parse(jsonMatch[0]);
            return {
                prompts: jsonData.prompts || [],
                product: jsonData.product || {},
                research: jsonData.research || {}
            };
        }
    } catch (e) {
        console.log('Could not parse JSON, using fallback');
    }
    
    // Fallback: create sample structure
    return {
        prompts: createFallbackPrompts(idea, category),
        product: currentMode === 'product' ? createFallbackProduct(idea) : {},
        research: createFallbackResearch(idea, category)
    };
}

// Create fallback prompts (if JSON parsing fails)
function createFallbackPrompts(idea, category) {
    const prompts = [];
    for (let i = 1; i <= Math.min(currentQuantity, 5); i++) {
        prompts.push({
            title: `${idea} - Prompt ${i}`,
            useCase: `Use this prompt for ${category} related tasks`,
            prompt: `Create engaging content about ${idea}. Focus on quality, clarity, and audience engagement. Provide specific examples and actionable advice.`,
            outputFormat: 'Structured article or guide'
        });
    }
    return prompts;
}

// Create fallback product data
function createFallbackProduct(idea) {
    return {
        name: `Ultimate ${idea} Prompt Collection`,
        description: `A comprehensive collection of professionally crafted prompts for ${idea}. Perfect for creators, marketers, and businesses looking to leverage AI effectively.`,
        features: [
            `${currentQuantity}+ high-quality prompts`,
            'Ready-to-use templates',
            'Detailed use cases',
            'Output format guidelines'
        ],
        targetAudience: 'Content creators, marketers, freelancers, and business owners',
        pricing: '$19.99'
    };
}

// Create fallback research data
function createFallbackResearch(idea, category) {
    return {
        demand: 'Medium',
        audience: 'USA-focused creators and businesses in the ' + category + ' niche',
        useCases: ['Content creation', 'Marketing campaigns', 'Social media management'],
        competitors: 'Growing market with opportunities for specialized, high-quality prompt packs'
    };
}

// Display prompts
function displayPrompts(prompts) {
    const container = document.getElementById('promptsList');
    container.innerHTML = '';
    
    prompts.forEach((prompt, index) => {
        const card = document.createElement('div');
        card.className = 'bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition';
        card.innerHTML = `
            <div class="flex justify-between items-start mb-3">
                <h3 class="text-lg font-bold text-blue-400">${escapeHtml(prompt.title)}</h3>
                <button onclick="copyPrompt(${index})" class="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">
                    📋 Copy
                </button>
            </div>
            <div class="mb-3">
                <span class="text-xs bg-blue-900 text-blue-300 px-2 py-1 rounded">Use Case</span>
                <p class="text-gray-300 mt-1">${escapeHtml(prompt.useCase)}</p>
            </div>
            <div class="mb-3">
                <span class="text-xs bg-purple-900 text-purple-300 px-2 py-1 rounded">Prompt</span>
                <div class="bg-gray-900 p-3 rounded mt-1 font-mono text-sm text-gray-300">${escapeHtml(prompt.prompt)}</div>
            </div>
            <div>
                <span class="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">Output Format</span>
                <p class="text-gray-300 mt-1">${escapeHtml(prompt.outputFormat)}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Display product details
function displayProduct(product) {
    if (!product || Object.keys(product).length === 0) {
        document.getElementById('content-product').innerHTML = '<p class="text-gray-400">Product mode was not enabled. Enable it to see product details.</p>';
        return;
    }
    
    document.getElementById('productName').textContent = product.name || 'Product Name';
    document.getElementById('productDescription').textContent = product.description || '';
    
    const featuresList = document.getElementById('productFeatures');
    featuresList.innerHTML = '';
    if (product.features && Array.isArray(product.features)) {
        product.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
    }
    
    document.getElementById('productAudience').textContent = product.targetAudience || '';
    document.getElementById('productPricing').textContent = product.pricing || '';
}

// Display research data
function displayResearch(research) {
    if (!research || Object.keys(research).length === 0) {
        document.getElementById('researchContent').innerHTML = '<p class="text-gray-400">No research data available.</p>';
        return;
    }
    
    document.getElementById('researchDemand').textContent = research.demand || 'N/A';
    document.getElementById('researchAudience').textContent = research.audience || '';
    
    const useCasesList = document.getElementById('researchUseCases');
    useCasesList.innerHTML = '';
    if (research.useCases && Array.isArray(research.useCases)) {
        research.useCases.forEach(useCase => {
            const li = document.createElement('li');
            li.textContent = useCase;
            useCasesList.appendChild(li);
        });
    }
    
    document.getElementById('researchCompetitors').textContent = research.competitors || '';
}

// Copy individual prompt
function copyPrompt(index) {
    const prompt = generatedPrompts[index];
    const text = `${prompt.title}\n\nUse Case: ${prompt.useCase}\n\nPrompt: ${prompt.prompt}\n\nOutput Format: ${prompt.outputFormat}`;
    navigator.clipboard.writeText(text).then(() => {
        alert('Prompt copied to clipboard!');
    });
}

// Copy all prompts
function copyAllPrompts() {
    const text = generatedPrompts.map((p, i) => 
        `${i + 1}. ${p.title}\n   Use Case: ${p.useCase}\n   Prompt: ${p.prompt}\n   Output: ${p.outputFormat}`
    ).join('\n\n');
    
    navigator.clipboard.writeText(text).then(() => {
        alert('All prompts copied to clipboard!');
    });
}

// Save prompts as JSON
function savePromptsJSON() {
    const data = {
        prompts: generatedPrompts,
        product: productData,
        research: researchData,
        exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompts-export.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Export to Excel (CSV format)
function exportExcel() {
    const headers = ['Title', 'Use Case', 'Prompt', 'Output Format'];
    const rows = generatedPrompts.map(p => [
        p.title,
        p.useCase,
        p.prompt,
        p.outputFormat
    ]);
    
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompts.xlsx.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// Export Gumroad pack
function exportGumroadPack() {
    let content = `${productData.name || 'Prompt Collection'}\n`;
    content += `${'='.repeat(50)}\n\n`;
    content += `${productData.description || ''}\n\n`;
    content += `Features:\n`;
    if (productData.features) {
        productData.features.forEach(f => content += `- ${f}\n`);
    }
    content += `\nTarget Audience: ${productData.targetAudience || 'N/A'}\n`;
    content += `Price: ${productData.pricing || 'N/A'}\n\n`;
    content += `${'='.repeat(50)}\n\n`;
    content += `PROMPTS (${generatedPrompts.length} total)\n`;
    content += `${'='.repeat(50)}\n\n`;
    
    generatedPrompts.forEach((p, i) => {
        content += `${i + 1}. ${p.title}\n`;
        content += `   Use Case: ${p.useCase}\n`;
        content += `   Prompt: ${p.prompt}\n`;
        content += `   Output: ${p.outputFormat}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gumroad-pack.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// Export Markdown
function exportMarkdown() {
    let content = `# ${productData.name || 'Prompt Collection'}\n\n`;
    content += `${productData.description || ''}\n\n`;
    content += `## Features\n\n`;
    if (productData.features) {
        productData.features.forEach(f => content += `- ${f}\n`);
    }
    content += `\n## Pricing: ${productData.pricing || 'N/A'}\n\n`;
    content += `---\n\n`;
    content += `## Prompts\n\n`;
    
    generatedPrompts.forEach((p, i) => {
        content += `### ${i + 1}. ${p.title}\n\n`;
        content += `**Use Case:** ${p.useCase}\n\n`;
        content += `\`\`\`\n${p.prompt}\n\`\`\`\n\n`;
        content += `**Output Format:** ${p.outputFormat}\n\n`;
        content += `---\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompts.md';
    a.click();
    URL.revokeObjectURL(url);
}

// Export PDF (generates HTML for printing)
function exportPDF() {
    const printWindow = window.open('', '_blank');
    let content = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${productData.name || 'Prompt Collection'}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                h1 { color: #3b82f6; }
                .prompt { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
                .title { font-weight: bold; color: #3b82f6; }
                .label { font-size: 12px; color: #666; }
                .prompt-text { background: #f5f5f5; padding: 10px; margin: 5px 0; font-family: monospace; }
            </style>
        </head>
        <body>
            <h1>${productData.name || 'Prompt Collection'}</h1>
            <p>${productData.description || ''}</p>
            <p><strong>Price:</strong> ${productData.pricing || 'N/A'}</p>
            <hr>
    `;
    
    generatedPrompts.forEach((p, i) => {
        content += `
            <div class="prompt">
                <div class="title">${i + 1}. ${p.title}</div>
                <div class="label">Use Case: ${p.useCase}</div>
                <div class="prompt-text">${p.prompt}</div>
                <div class="label">Output Format: ${p.outputFormat}</div>
            </div>
        `;
    });
    
    content += `
        </body>
        </html>
    `;
    
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
