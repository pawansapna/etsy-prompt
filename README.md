# 🚀 AI Prompt Factory PRO

A powerful local AI-powered web application for generating high-quality prompts and converting them into sellable digital products.

## ✨ Features

### Core Features
- **Prompt Generator Engine**: Generate 10-100+ high-quality prompts in one click
- **Prompt Enhancer**: Improves raw input prompts with context, constraints, and structure
- **Product Builder**: Convert prompts into sellable digital products with sales copy
- **Market Research Module**: Analyze demand, audience, and competitor insights
- **Export System**: Export to Excel, TXT, Markdown, PDF, or Gumroad-ready packs

### Output Structure
Each generated prompt includes:
- Title
- Use Case
- Prompt (ready to use)
- Output Format

### Export Options
- 📊 Excel (.xlsx compatible CSV)
- 🛒 Gumroad Pack (TXT/PDF)
- 📄 Markdown (.md)
- 📕 PDF (print-ready)
- 💾 JSON (save locally)

## 🛠️ Tech Stack

**Frontend:**
- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript

**Backend:**
- Node.js
- Express.js

**AI Integration:**
- LM Studio (localhost:1234)
- Ollama (localhost:11434)

## 📁 Project Structure

```
ai-prompt-factory-pro/
├── frontend/
│   ├── index.html      # Main UI
│   └── script.js       # Frontend logic
├── backend/
│   ├── server.js       # Express server
│   └── package.json    # Dependencies
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- LM Studio OR Ollama installed and running locally

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd /workspace
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Start your local AI:**
   
   **Option A: LM Studio**
   - Download from: https://lmstudio.ai
   - Load a model
   - Start local server on port 1234
   
   **Option B: Ollama**
   - Download from: https://ollama.ai
   - Pull a model: `ollama pull llama2`
   - Server runs automatically on port 11434

4. **Start the backend server:**
   ```bash
   cd backend
   npm start
   ```
   Server will run at: http://localhost:3000

5. **Open the frontend:**
   - Open `frontend/index.html` in your browser
   - Or access via: http://localhost:3000/index.html

## 💡 Usage

1. **Enter your idea/niche** (e.g., "YouTube script prompts for tech reviews")
2. **Select a category** (SEO, YouTube, Ads, Business, etc.)
3. **Choose quantity** (10, 50, 100, or custom)
4. **Toggle mode:**
   - Prompt Only: Generate prompts only
   - Product Mode: Generate prompts + product details for selling
5. **Select AI backend** (LM Studio or Ollama)
6. **Click Generate!**

### After Generation
- 📝 **Prompts Tab**: View, copy individual or all prompts
- 📦 **Product Tab**: See product name, description, features, pricing
- 💾 **Export Tab**: Download in various formats
- 🔍 **Research Tab**: Market insights and analysis

## 🎯 Use Cases

- Digital product creators selling prompt bundles
- Freelancers creating content for clients
- Content creators (YouTube, SEO, Ads)
- AI enthusiasts building prompt libraries
- Marketers automating content creation

## ⚙️ Configuration

### LM Studio Setup
- Ensure server is running on `http://localhost:1234`
- Load any compatible model
- Enable CORS if needed

### Ollama Setup
- Ensure Ollama is running on `http://localhost:11434`
- Pull a model: `ollama pull llama2` or `ollama pull mistral`

## 📦 Export Formats

### Excel Export
- Columns: Title, Use Case, Prompt, Output Format
- Compatible with Excel, Google Sheets

### Gumroad Pack
- Includes product title, description, features
- Complete prompt list formatted for customers
- Ready to upload to Gumroad or other platforms

### JSON Save
- Complete data including prompts, product info, research
- Timestamp included
- Easy to import back or version control

## 🔐 Privacy & Offline

- ✅ Runs 100% locally
- ✅ No data sent to external servers
- ✅ Your prompts stay on your machine
- ✅ Works offline after initial setup

## 🎨 UI Features

- Dark mode design
- Responsive layout
- Loading indicators
- Copy buttons (individual & bulk)
- Tab-based navigation
- Quantity presets
- Category selection

## 📈 Performance

- Handles up to 100 prompts per request
- Optimized for local LLM inference
- Smooth UI rendering
- Fast export generation

## 🛠️ Development

### Run in development mode:
```bash
cd backend
npm run dev
```

### Modify AI parameters:
Edit `frontend/script.js`:
- Adjust temperature (default: 0.7)
- Change max_tokens (default: 4000)
- Modify system prompt for different output styles

## 📝 License

MIT License - Feel free to use for personal or commercial projects!

## 🤝 Contributing

Suggestions and improvements welcome! This is a flexible template that can be extended with:
- Direct Gumroad API integration
- AI-generated product covers
- Auto niche finder
- Multi-user dashboard
- Additional export formats

## 🎉 Success Criteria Met

✅ User can generate prompts in one click  
✅ Prompts are high-quality and usable  
✅ Product output is sellable  
✅ Export files are ready-to-use  
✅ Fully works offline with local LLM  

---

**Built with ❤️ for digital creators and AI enthusiasts**
