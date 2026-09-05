// On-device AI abstraction.
//
// Priority order:
//   1. Chrome's on-device Prompt API (window.LanguageModel / window.ai.languageModel)
//   2. Local grounded retrieval fallback (always available, always offline)
//
// This module NEVER pretends on-device AI is active when it isn't — callers
// receive an explicit `mode: 'on-device' | 'local'` so the UI can be honest
// about which one produced the answer.

import { getAnswer } from './retrieval';

const SYSTEM_PREAMBLE =
  'You are DHR Companion, an offline guide for tourists riding the Darjeeling ' +
  'Himalayan Railway. Answer briefly using ONLY the provided context. If the ' +
  'context does not cover the question, say you do not have that information ' +
  'yet. Never invent facts.';

let cachedSessionPromise = null;

function getLanguageModelApi() {
  return window.LanguageModel || window.ai?.languageModel || null;
}

async function createSession() {
  const LanguageModelApi = getLanguageModelApi();
  if (!LanguageModelApi) return null;

  try {
    const availability = LanguageModelApi.availability
      ? await LanguageModelApi.availability()
      : (await LanguageModelApi.capabilities?.())?.available;

    if (availability === 'no' || availability === 'unavailable') {
      return null;
    }

    if (!LanguageModelApi.create) return null;

    return await LanguageModelApi.create({
      initialPrompts: [{ role: 'system', content: SYSTEM_PREAMBLE }],
    });
  } catch {
    return null;
  }
}

function getSession() {
  if (!cachedSessionPromise) {
    cachedSessionPromise = createSession();
  }
  return cachedSessionPromise;
}

/**
 * Checks once (and caches) whether on-device AI is actually usable in this
 * browser. Safe to call from the UI to decide what badge to show.
 */
export async function checkOnDeviceAI() {
  const session = await getSession();
  return Boolean(session);
}

/**
 * Full pipeline: local retrieval grounds the answer; the on-device model (if
 * available) rephrases it naturally. Always resolves — never throws, never
 * leaves the user without an answer.
 */
export async function askDHR(question, locationContext = null) {
  const retrieval = getAnswer(question, locationContext);

  if (!retrieval.found) {
    return { ...retrieval, mode: 'local' };
  }

  const session = await getSession();
  if (!session) {
    return { ...retrieval, mode: 'local' };
  }

  try {
    const contextBlock = [
      `Topic: ${retrieval.topic.title}`,
      `Category: ${retrieval.topic.category}`,
      `Description: ${retrieval.topic.description}`,
      `Facts: ${retrieval.topic.facts.join(' | ')}`,
      locationContext ? `Rider's current location: ${locationContext.title}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const prompt = `${contextBlock}\n\nTourist question: ${question}\n\nAnswer in 2-4 short sentences using only the context above.`;
    const response = await session.prompt(prompt);

    return {
      ...retrieval,
      answer: response?.trim() || retrieval.answer,
      mode: 'on-device',
    };
  } catch {
    return { ...retrieval, mode: 'local' };
  }
}