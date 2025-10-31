# 🌱 FarmNet Kenya

**Empowering Kenyan Farmers Through Technology**

FarmNet Kenya is an agricultural platform that connects farmers, investors, suppliers, and buyers across Kenya. Our mission is to modernize agriculture through technology, providing farmers with access to funding, markets, and resources while enabling sustainable agricultural growth.

## 🚀 Features

### 🤖 AI-Powered Chat Assistant
- **Bilingual Support**: Chat in English or Kiswahili
- **Context-Aware Responses**: Specialized guidance for different crops (beans, maize, coffee, etc.)
- **Real-time Market Prices**: Current KES pricing and market information
- **Investment Guidance**: Connect with investors and funding opportunities
- **M-PESA Integration**: Seamless payment solutions for Kenyan farmers

### 👥 Multi-Role Platform
- **Farmers**: Create investment proposals, manage farms, track expenses
- **Investors**: Browse and fund agricultural projects, monitor returns
- **Suppliers**: List agricultural products, manage inventory
- **Buyers**: Purchase fresh produce, track orders

### 📱 Key Integrations
- **M-PESA Payments**: Direct integration with Kenya's mobile money platform
- **Agricultural Seasons**: Timing guidance for Masika and Vuli seasons
- **Market Data**: Real-time pricing from NCPB and private buyers
- **Weather & Crop Information**: Localized agricultural guidance

## 🛠️ Technology Stack

- **Frontend**: React + TypeScript + Vite
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Chat System**: n8n workflows with LangChain AI agents
- **AI Models**: Groq (GPT-OSS-20B) with Pinecone vector database
- **Markdown Rendering**: react-markdown with GitHub Flavored Markdown
- **State Management**: React Context API

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone git@github.com:Collinsemmanuel/FarmNet.git

# Navigate to project directory
cd FarmNet

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 🤖 Chat Assistant Setup

### n8n Workflow Configuration

1. **Import Workflow**: Use `farmnetbio-fixed.json` in your n8n instance
2. **Configure Credentials**:
   - Groq API key
   - Pinecone API key
   - Google Gemini API key
   - Cohere API key

3. **Chat Trigger URL**: `https://n8n.ndovu.guru/webhook/c1f8d15b-e096-47f8-922e-a7484ebbc25c/chat`

### Key Features of the Chat Assistant

#### Bean Farmer Example Response:
```
Sawa! Bean farming ni business poa. Let me help you...

### 1. Bean Varieties in Kenya
- **Red haricot**: Most popular variety
- **Yellow beans**: Good market demand
- **Climbing beans**: Higher yields per acre

### 2. Market Prices
- **NCPB**: KES 60-80/kg
- **Private buyers**: KES 70-120/kg

### 3. Next Steps
1. **Get soil test** - Helps you tailor fertilizer
2. **Register your farm** - Access to buyers and market data
3. **Set up M-PESA** - For quick payments

**Questions:**
- How many acres do you have?
- Which county are you farming in?
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── chat-widget.tsx      # Main chat component
│   │   └── ...                  # Other UI components
│   └── layout/
├── pages/
│   ├── farmer/                  # Farmer dashboard pages
│   ├── investor/                # Investor pages
│   ├── supplier/                # Supplier pages
│   └── buyer/                   # Buyer pages
├── hooks/
│   └── use-chat-context.tsx     # Chat context management
└── lib/
    └── utils.ts                 # Utility functions

# n8n Configuration Files
├── farmnetbio-fixed.json        # Main n8n workflow
├── chat-widget-integration.md   # Integration guide
└── test-webhook.html            # Chat testing tool
```

## 🌍 Kenya-Specific Features

### Agricultural Seasons
- **Masika (Long Rains)**: March-May - main planting season
- **Vuli (Short Rains)**: October-December - second planting

### Payment Integration
- **M-PESA** primary payment method
- **Bank transfers**: KCB, Equity, Co-op Bank
- **Platform fees**: 2% on sales, 1.5% investment management

### Regional Crop Focus
- **Rift Valley**: Maize, wheat, tea, dairy
- **Central**: Coffee, tea, horticulture
- **Eastern**: Mangoes, green grams, drought-resistant crops
- **Western**: Sugarcane, maize, bananas
- **Coast**: Cashew nuts, coconuts, cassava

## 🧪 Testing

### Chat Widget Testing
Use `test-webhook.html` to test chat functionality:
1. Open the file in a browser
2. Test webhook connectivity
3. Send test messages
4. Verify response formatting

### Test Messages
- "Hello" - General greeting
- "I am a farmer of beans" - Context-specific response
- "I need investment for my farm" - Investment guidance

## 🚀 Deployment

### Environment Variables
Create `.env` file with:
```env
VITE_N8N_CHAT_URL=https://n8n.ndovu.guru/webhook/c1f8d15b-e096-47f8-922e-a7484ebbc25c/chat
VITE_APP_NAME=FarmNet Kenya
```

### Build and Deploy
```bash
npm run build
# Deploy dist/ folder to your hosting platform
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- **Email**: support@farmnetkenya.co.ke
- **Chat**: Use the built-in chat widget
- **Issues**: GitHub Issues

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Weather API integration
- [ ] Crop disease detection
- [ ] Marketplace expansion
- [ ] Multi-language support (Swahili, Kikuyu, Luo)
- [ ] Offline mode for rural areas

---

**Made with ❤️ for Kenyan farmers**

*Karibu FarmNet Kenya! 🌱*
