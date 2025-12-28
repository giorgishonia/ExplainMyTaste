# ExplainMyTaste

A Gen Z cultural critic app that analyzes your taste in media and brands with brutally honest insights.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory with your Groq API key:
```
VITE_GROQ_API_KEY=your_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Environment Variables

- `VITE_GROQ_API_KEY` - Your Groq API key (required)

**Important:** Never commit your `.env` file to version control. It's already in `.gitignore`.
