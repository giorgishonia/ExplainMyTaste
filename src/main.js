// Initialize Icons
lucide.createIcons();

// Configuration
if (typeof import.meta.env === 'undefined') {
    const msg = "Error: This project must be run with Vite. Please use 'npm run dev' and open the localhost URL.";
    console.error(msg);
    alert(msg);
    throw new Error(msg);
}
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const SYSTEM_PROMPT = `You are "The Taste Judge," a brutally honest, culturally obsessed Gen Z cultural critic.
Output ONLY valid JSON with keys: "why" (Why people like it), "says" (What it says about the user), "truth" (One uncomfortable truth).
Tone: Funny, slightly mean, "too real". No generic fluff.
Context: General cultural knowledge.`;

// DOM Elements
const form = document.getElementById('judge-form');
const input = document.getElementById('query-input');
const inputContainer = document.getElementById('input-container');
const loadingState = document.getElementById('loading-state');
const resultContainer = document.getElementById('result-container');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

// State Management
let isLoading = false;

// Helper: Update Loading Steps
const updateStep = (stepIndex) => {
    const steps = ['step-1', 'step-2', 'step-3'];
    steps.forEach((id, index) => {
        const el = document.getElementById(id);
        const icon = el.querySelector('.step-icon');

        if (index < stepIndex) {
            // Done
            el.className = 'step-item active text-green-400';
            icon.setAttribute('data-lucide', 'check-circle');
        } else if (index === stepIndex) {
            // Active
            el.className = 'step-item active text-green-400';
            icon.setAttribute('data-lucide', 'loader-2');
            icon.classList.add('animate-spin');
        } else {
            // Pending
            el.className = 'step-item';
            icon.setAttribute('data-lucide', 'circle');
            icon.classList.remove('animate-spin');
        }
    });
    lucide.createIcons();
};

// Helper: Sleep
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// Main Logic
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query || isLoading) return;

    // Reset UI
    isLoading = true;
    errorMessage.classList.add('hidden');
    resultContainer.classList.add('hidden');
    loadingState.classList.remove('hidden');
    inputContainer.classList.add('opacity-50', 'pointer-events-none');

    // Step 1: Scanning
    updateStep(0);
    await sleep(800); // Fake delay for effect

    // Step 2: Analyzing
    updateStep(1);

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: `Item: ${query}` }
                ],
                model: "llama-3.3-70b-versatile",
                temperature: 0.7,
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
            throw new Error("API Request Failed");
        }

        const data = await response.json();
        const content = JSON.parse(data.choices[0].message.content);

        // Step 3: Generating
        updateStep(2);
        await sleep(600); // Fake delay for suspense

        // Show Results
        document.getElementById('result-title').textContent = query;
        document.getElementById('result-why').textContent = content.why;
        document.getElementById('result-says').textContent = content.says;
        document.getElementById('result-truth').textContent = `"${content.truth}"`;

        loadingState.classList.add('hidden');
        resultContainer.classList.remove('hidden');

        // Scroll to result on mobile
        if (window.innerWidth < 768) {
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

    } catch (err) {
        console.error(err);
        errorText.textContent = "API Error. The key might be invalid or quota exceeded.";
        errorMessage.classList.remove('hidden');
        loadingState.classList.add('hidden');
    } finally {
        isLoading = false;
        inputContainer.classList.remove('opacity-50', 'pointer-events-none');
    }
});
