export async function getAIResponse(text) {
  try {
    // In reality you’d call an AI API here
    return "Remember to pause, breathe, and take things one step at a time.";
  } catch {
    return "AI service unavailable. Please take care of yourself.";
  }
}