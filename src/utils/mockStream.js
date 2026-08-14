import responsesData from '../../responses.json';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function listScenarios() {
  return responsesData.scenarios.map(({ id, prompt }) => ({ id, prompt }));
}

export function getScenario(id) {
  const s = responsesData.scenarios.find((x) => x.id === id);
  if (!s) {
    // Default fallback to 'plain' or 'refusal' if query is unmatched
    return responsesData.scenarios.find((x) => x.id === 'plain');
  }
  return s;
}

// Find closest scenario based on prompt match or fallback
export function matchScenario(promptText) {
  const textLower = promptText.toLowerCase();

  if (textLower.includes('walkthrough') || textLower.includes('midterm solution') || textLower.includes('midterm solutions')) {
    return getScenario('error-midstream');
  }
  if (
    textLower.includes('exam') ||
    textLower.includes('grade') ||
    textLower.includes('midterm') ||
    textLower.includes('final') ||
    textLower.includes('schedule') ||
    textLower.includes('syllabus') ||
    textLower.includes('score') ||
    textLower.includes('mark') ||
    textLower.includes('assignment') ||
    textLower.includes('homework') ||
    textLower.includes('office hour')
  ) {
    return getScenario('refusal');
  }
  if (textLower.includes('code') || textLower.includes('implement') || textLower.includes('python')) {
    return getScenario('code');
  }
  if (textLower.includes('sigmoid') || textLower.includes('0.25') || textLower.includes('derivative') || textLower.includes('formula') || textLower.includes('math')) {
    return getScenario('math');
  }
  if (textLower.includes('table') || textLower.includes('regularization') || textLower.includes('l1') || textLower.includes('l2') || textLower.includes('compare')) {
    return getScenario('table');
  }
  if (textLower.includes('backpropagation') || textLower.includes('chain rule') || textLower.includes('everything') || textLower.includes('deep')) {
    return getScenario('long');
  }
  if (textLower.includes('summarise') || textLower.includes('summary') || textLower.includes('whole course') || textLower.includes('overview')) {
    return getScenario('slow');
  }
  
  return getScenario('plain');
}

function chunkify(text) {
  const chunks = [];
  let i = 0;
  let seed = 1337;
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

  while (i < text.length) {
    const size = 2 + Math.floor(next() * 6); // 2–7 characters
    chunks.push(text.slice(i, i + size));
    i += size;
  }
  return chunks;
}

export async function* streamResponse(scenarioOrId, opts = {}) {
  const { signal, speed = 1 } = opts;
  const scenario = typeof scenarioOrId === 'string' ? getScenario(scenarioOrId) : scenarioOrId;
  const chunks = chunkify(scenario.text);

  await sleep(scenario.first_token_delay_ms * speed);
  if (signal?.aborted) return;

  if (scenario.error && scenario.fails_before_first_token) {
    throw new Error(scenario.error);
  }

  for (const chunk of chunks) {
    if (signal?.aborted) return;
    yield chunk;
    await sleep(scenario.chunk_delay_ms * speed);
  }

  if (scenario.error) {
    throw new Error(scenario.error);
  }
}
