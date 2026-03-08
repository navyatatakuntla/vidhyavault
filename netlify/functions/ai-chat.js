// netlify/functions/ai-chat.js
// POST /.netlify/functions/ai-chat
// Proxies to Anthropic API — keeps ANTHROPIC_API_KEY on the server
// Falls back to mock AI if API key is not configured

// Mock AI responses for testing
function getMockAIResponse(messages) {
  const lastMessage = messages[messages.length - 1]?.content || "";
  const lowerMessage = lastMessage.toLowerCase();
  
  // Keywords and their responses
  const keywordMap = {
    // Study & Learning
    "study|learn|preparation|prepare": "Great question! For effective study, I recommend breaking your material into smaller chunks, using active recall, and spacing out your practice sessions over time. Try the Pomodoro technique: study for 25 minutes, then take a 5-minute break. Consistency is key!",
    
    // Data Structures & Lists
    "list|array|linked|queue|stack": "A list is a data structure that stores a collection of elements in a specific order. Common types include:\\n- Array: Fixed size, fast access\\n- Linked List: Dynamic size, sequential access\\n- ArrayList: Resizable array\\nLists are fundamental in programming for storing multiple items of the same type.",
    
    // Doubt/Confusion
    "doubt|confused|confusing|understand|explain": "I understand you're confused! Let me help clarify that concept for you. Can you tell me which specific part is giving you trouble? I'll break it down step by step to make it clearer.",
    
    // Exam & Testing
    "exam|test|question|quiz|paper": "Exam preparation is crucial! Here are my tips:\\n1. Review past papers\\n2. Focus on frequently asked concepts\\n3. Practice time management\\n4. Create summary notes\\n5. Get good sleep before the exam\\nWould you like tips on any specific subject?",
    
    // Notes
    "notes|note|notemaking": "Taking good notes is essential for learning! Try these methods:\\n- Cornell method: Divide page into notes and cues\\n- Mind mapping: Connect related ideas visually\\n- Outline method: Use hierarchical structure\\nGood notes help with retention and revision!",
    
    // Programming/Code
    "code|programming|python|java|javascript|function|variable": "Programming is about breaking problems into smaller steps. Remember:\\n- Write clear variable names\\n- Comment your code\\n- Test frequently\\n- Practice by doing projects\\nWhat programming language are you learning?",
    
    // Database
    "database|sql|table|query": "Databases store and manage data efficiently. SQL is used to query and manage relational databases. Key concepts include:\\n- Tables: Organize data in rows and columns\\n- Primary keys: Unique identifiers\\n- Relationships: Connect tables\\n- Queries: Retrieve specific data\\nWould you like help with SQL?",
    
    // Default
    "default": "That's a great question! I'm here to help you learn. Could you tell me more about what you're studying? I can provide references, examples, and tips tailored to your topic. What subject area are you interested in?",
  };
  
  // Find matching keyword and return response
  for (const [keywords, response] of Object.entries(keywordMap)) {
    if (keywords !== "default") {
      const keywordList = keywords.split("|");
      if (keywordList.some(key => lowerMessage.includes(key))) {
        return response;
      }
    }
  }
  
  // Return default if no match
  return keywordMap.default;
}

export async function handler(event) {
  const CORS = {
    "Access-Control-Allow-Origin":  "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: CORS, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch {
    return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  
  // ✅ MOCK MODE: If API key is not set, use mock AI
  if (!apiKey) {
    console.log("🤖 Using MOCK AI (no ANTHROPIC_API_KEY). Add key to Netlify env vars for real AI.");
    
    const mockAIResponse = getMockAIResponse(body.messages || []);
    
    // Format response as Server-Sent Events (SSE) for compatibility with frontend
    const sseResponse = `data: ${JSON.stringify({
      type: "content_block_start",
      content_block: { type: "text", text: "" }
    })}\n\n` +
    `data: ${JSON.stringify({
      type: "content_block_delta",
      delta: { type: "text_delta", text: mockAIResponse }
    })}\n\n` +
    `data: ${JSON.stringify({
      type: "message_stop"
    })}\n\n`;
    
    return {
      statusCode: 200,
      headers: {
        ...CORS,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
      },
      body: sseResponse,
    };
  }

  // ✅ REAL MODE: Use actual Anthropic API
  const payload = {
    model:      body.model      || "claude-haiku-4-5-20251001",
    max_tokens: Math.min(parseInt(body.max_tokens || 8000), 8000),
    stream:     true,
    messages:   body.messages   || [],
  };
  if (body.system) payload.system = body.system;

  // Forward to Anthropic and stream back
  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method:  "POST",
    headers: {
      "Content-Type":      "application/json",
      "x-api-key":         apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(payload),
  });

  // Read the full streamed response and pass it through
  // (Netlify Functions don't support true streaming, but we can buffer & return)
  const text = await upstream.text();

  return {
    statusCode: upstream.status,
    headers: {
      ...CORS,
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
    },
    body: text,
  };
}
