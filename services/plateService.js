const fs = require("fs");
const path = require("path");
const openaiModel = require("../models/openaiModel");

exports.extractVehicleNumber = async (imageFilePath) => {
  const absolutePath = path.resolve(imageFilePath);
  const imageBuffer = fs.readFileSync(absolutePath);
  const base64Image = imageBuffer.toString("base64");

  const prompt = `
You are a vehicle number plate OCR assistant.
Read the vehicle registration number from the image.

Rules:
1. Return only valid plate text if visible.
2. If multiple plates appear, return the most prominent one.
3. If uncertain, return the best guess and confidence.
4. Also normalize spacing and dashes.
5. Respond in strict JSON format:
{
  "plate_number": "",
  "normalized_plate_number": "",
  "confidence": "",
  "country_hint": "",
  "notes": ""
}
`;

  const resultText = await openaiModel.readImageWithOpenAI(base64Image, prompt);

  let parsed;
  try {
    parsed = JSON.parse(resultText);
  } catch (e) {
    parsed = {
      plate_number: resultText,
      normalized_plate_number: resultText,
      confidence: "unknown",
      country_hint: "unknown",
      notes: "Model did not return valid JSON"
    };
  }

  return parsed;
};