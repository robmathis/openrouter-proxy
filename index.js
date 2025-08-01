import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors());
app.use(express.json());

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

app.post('/generate-itinerary', async (req, res) => {
  const { destination, budget } = req.body;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a travel planner. Generate a short itinerary based on destination and budget.',
          },
          {
            role: 'user',
            content: `Destination: ${destination}. Budget: ${budget}.`,
          },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const itinerary = response.data.choices[0].message.content;
    res.json({ itinerary });
  } catch (error) {
    console.error('Error from OpenRouter:', error?.response?.data || error.message);
    res.status(500).json({ error: 'Failed to generate itinerary' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
