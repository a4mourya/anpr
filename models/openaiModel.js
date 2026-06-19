require("dotenv").config();
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
console.log("API KEY:", process.env.OPENAI_API_KEY);
exports.readImageWithOpenAI = async (base64Image, prompt) => {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: prompt
          },
          {
            type: "input_image",
            image_url: `data:image/jpeg;base64,${base64Image}`,
            detail: "high"
          }
        ]
      }
    ]
  });

  return response.output_text;
};