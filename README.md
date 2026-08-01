# MultiAgentWorkflow

A single-page web application demonstrating a 3-agent workflow for researching, drafting, and reviewing the most influential video games.

## Files

- `index.html` - Single page app UI
- `style.css` - Visual styling for the page
- `app.js` - API integration and agent workflow logic

## How it works

1. **Agent 01** researches the most influential video games and returns up to 5 results.
2. **Agent 02** creates an editable draft based on the selected games.
3. **Agent 03** reviews the draft, fixes mistakes, and explains the reasoning.

## Usage

Open `index.html` directly in a browser.

If your browser enforces local file restrictions, use a local static server that does not require Python, such as VS Code Live Server.

- Endpoint URL: `https://vibe-proxy-gqv4.onrender.com/v1/chat/completions`
- Headers: `Content-Type: application/json`, `Authorization: Bearer sk-vibe-summer-2026`
- Request body:

```json
{
  "model": "class-chat-model",
  "messages": [
    { "role": "user", "content": "The user's message or prompt goes here" }
  ]
}
```

## Notes

- The app is built entirely with HTML, CSS, and JavaScript.
- No Python server is required.
- Edit the draft text directly in the page and then submit to Agent 03 for review.
