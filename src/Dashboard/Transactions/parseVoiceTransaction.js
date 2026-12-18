import axios from 'axios';

// Step 1: Send recorded audio to Groq Whisper to turn voice into text
export const transcribeAudio = async (audioBlob) => {
    let fileName = 'voice.webm';
    if (audioBlob.type && audioBlob.type.includes('mp4')) {
        fileName = 'voice.mp4';
    }

    const formData = new FormData();
    formData.append('file', audioBlob, fileName);
    formData.append('model', 'whisper-large-v3-turbo');

    const response = await axios.post(
        'https://api.groq.com/openai/v1/audio/transcriptions',
        formData,
        {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
            },
        }
    );

    return response.data?.text?.trim() || '';
};

// Step 2: Send text to Groq AI to extract transaction fields as JSON
export const parseVoiceTransaction = async (text, categories) => {
    const today = new Date().toLocaleDateString('en-CA');
    const expenseCats = categories.filter(c => c.type === 'expense').map(c => c.name);
    const incomeCats = categories.filter(c => c.type === 'income').map(c => c.name);

    const prompt = `Extract transaction details from this user text: "${text}"
Today's date is ${today}.
Available expense categories: ${expenseCats.join(', ') || 'Other'}
Available income categories: ${incomeCats.join(', ') || 'Salary'}

Return ONLY a valid JSON object with these exact keys (no markdown, no extra text):
{
  "type": "expense" or "income",
  "amount": positive number,
  "category": closest matching category from the available list for that type,
  "date": "YYYY-MM-DD",
  "description": short clean note (2 to 5 words)
}`;

    const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        { model: 'openai/gpt-oss-120b', messages: [{ role: 'user', content: prompt }] },
        {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
        }
    );

    const rawText = response.data.choices[0]?.message?.content || '';
    const cleanJson = rawText.replaceAll('```json', '').replaceAll('```', '').trim();
    const parsed = JSON.parse(cleanJson);

    // Match type and category safely with the user's existing categories
    let type = 'expense';
    if (parsed.type === 'income') {
        type = 'income';
    }

    const validCategories = type === 'income' ? incomeCats : expenseCats;
    let matchedCategory = validCategories[0] || '';
    for (const cat of validCategories) {
        if (cat.toLowerCase() === String(parsed.category || '').toLowerCase()) {
            matchedCategory = cat;
            break;
        }
    }

    return {
        type,
        amount: parsed.amount ? String(parsed.amount) : '',
        category: matchedCategory,
        date: parsed.date || today,
        description: parsed.description || text,
    };
};
