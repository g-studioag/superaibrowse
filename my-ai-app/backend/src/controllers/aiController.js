const History = require('../models/History');

// @desc    Get AI response
// @route   POST /api/ai
// @access  Private
exports.getAiResponse = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const userId = req.user.id;

    // --- AI API Call Placeholder ---
    // In a real application, you would make a call to an external AI API here.
    // For example, using node-fetch or axios to call the OpenAI API.
    //
    // const aiApiResponse = await fetch('https://api.openai.com/v1/completions', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${process.env.AI_API_KEY}`
    //   },
    //   body: JSON.stringify({
    //     model: "text-davinci-003",
    //     prompt: prompt,
    //     max_tokens: 150
    //   })
    // });
    // const aiData = await aiApiResponse.json();
    // const aiResponseText = aiData.choices[0].text.trim();
    //
    // For now, we'll just simulate a response.
    const aiResponseText = `This is a simulated AI response to your prompt: "${prompt}"`;
    // --- End of Placeholder ---

    // Save the interaction to history
    await History.create({
      user: userId,
      prompt,
      response: aiResponseText,
    });

    res.status(200).json({
      success: true,
      data: aiResponseText,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};
