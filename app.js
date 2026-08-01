const apiEndpoint = 'https://vibe-proxy-gqv4.onrender.com/v1/chat/completions';
const apiKey = 'sk-vibe-summer-2026';

const researchStatus = document.getElementById('research-status');
const draftStatus = document.getElementById('draft-status');
const reviewStatus = document.getElementById('review-status');
const researchResult = document.getElementById('research-result');
const draftResult = document.getElementById('draft-result');
const selectedGames = document.getElementById('selected-games');

const btnResearch = document.getElementById('btn-research');
const btnDraft = document.getElementById('btn-draft');
const btnReview = document.getElementById('btn-review');

btnResearch.addEventListener('click', () => runResearch());
btnDraft.addEventListener('click', () => runDraft());
btnReview.addEventListener('click', () => runReview());

async function callAgent(content) {
  const body = {
    model: 'class-chat-model',
    messages: [
      { role: 'user', content },
    ],
  };

  const response = await fetch(apiEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const data = await response.json();
  if (!data?.choices?.length) {
    throw new Error('Unexpected API response format.');
  }

  return data.choices[0].message?.content || '';
}

function updateStatus(element, message, statusClass = '') {
  element.textContent = message;
  element.className = `status ${statusClass}`.trim();
}

async function runResearch() {
  updateStatus(researchStatus, 'Researching the most influential video games...', 'loading');
  researchResult.textContent = '';
  try {
    const prompt = `Agent 01: research and find the best most influential video games. Provide up to 5 results the user can choose from. Use highlights and bold text as needed. Keep the answer concise and limited to about 3 pages. Explain why each game made the list.`;
    const result = await callAgent(prompt);
    researchResult.textContent = result;
    updateStatus(researchStatus, 'Research complete. Paste the selected results into the draft section.', '');
  } catch (error) {
    updateStatus(researchStatus, error.message, 'error');
  }
}

async function runDraft() {
  const selection = selectedGames.value.trim();
  if (!selection) {
    updateStatus(draftStatus, 'Please paste your chosen games or selections first.', 'error');
    return;
  }

  updateStatus(draftStatus, 'Generating editable draft based on your selection...', 'loading');
  try {
    const prompt = `Agent 02: provide a draft for the selected games below. Include editable features the user can change, such as genre, release impact, unique mechanics, and historical influence. Use the selection as the base content and structure your draft so it can be adjusted easily.\n\nSelection:\n${selection}`;
    const result = await callAgent(prompt);
    draftResult.value = result;
    updateStatus(draftStatus, 'Draft generated. Edit it as needed, then submit to Agent 03 for review.', '');
  } catch (error) {
    updateStatus(draftStatus, error.message, 'error');
  }
}

async function runReview() {
  const draft = draftResult.value.trim();
  if (!draft) {
    updateStatus(reviewStatus, 'Please generate or paste a draft before review.', 'error');
    return;
  }

  updateStatus(reviewStatus, 'Reviewing the draft and checking for mistakes...', 'loading');
  try {
    const prompt = `Agent 03: review the draft below and fix any mistakes from the previous agents. Identify any inconsistencies, improve formatting, and say what you are thinking and doing as you correct the response.\n\nDraft to review:\n${draft}`;
    const result = await callAgent(prompt);
    document.getElementById('review-result').textContent = result;
    updateStatus(reviewStatus, 'Review complete. Agent 03 corrected and explained the changes.', '');
  } catch (error) {
    updateStatus(reviewStatus, error.message, 'error');
  }
}
