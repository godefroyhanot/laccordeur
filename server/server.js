const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Fonction de retry avec backoff exponentiel
async function retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, i);
        console.log(`Tentative ${i + 1} échouée, retry dans ${delay}ms`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
}

// Middleware
app.use(cors());
app.use(express.json());

// Initialisation de l'API Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Route de correction
app.post('/api/correct', async (req, res) => {
  try {
    const { text } = req.body;

    // Validation
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Texte invalide' });
    }

    if (text.length > 2000) {
      return res.status(400).json({ error: 'Texte trop long (maximum 2000 caractères)' });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({ error: 'Le texte ne peut pas être vide' });
    }

    // Construction du prompt système
    const systemPrompt = `Tu es un professeur de français expert et bienveillant. Ta tâche est de corriger le texte suivant. Tu dois impérativement renvoyer la réponse au format JSON (sans Markdown) respectant cette structure exacte :

{
  "corrected_text": "Le texte entièrement corrigé ici…",
  "explanations": [
    {
      "error": "Le mot ou segment fautif original",
      "correction": "La correction apportée",
      "rule": "L'explication pédagogique simple de la règle (grammaire/syntaxe)."
    }
  ]
}

Si aucune faute n'est trouvée, le tableau 'explanations' doit être vide.

Texte à corriger :
${text}`;

    // Appel à l'API Gemini avec retry
    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
    const result = await retryWithBackoff(() => model.generateContent(systemPrompt));
    const response = await result.response;
    const responseText = response.text();

    // Nettoyage de la réponse
    const cleanedText = responseText.replace(/```json\n?|\n?```/g, '').trim();
    
    // Parse du JSON
    let parsedResponse;
    try {
      parsedResponse = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('Erreur de parsing JSON:', cleanedText);
      return res.status(500).json({ error: 'Réponse invalide de l\'IA' });
    }

    // Validation de la structure
    if (!parsedResponse.corrected_text || !Array.isArray(parsedResponse.explanations)) {
      return res.status(500).json({ error: 'Structure de réponse invalide' });
    }

    // Envoi de la réponse
    res.json(parsedResponse);

  } catch (error) {
    console.error('Erreur serveur:', error);
    res.status(500).json({ 
      error: 'Service momentanément indisponible. Veuillez réessayer plus tard.' 
    });
  }
});

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Serveur opérationnel' });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});