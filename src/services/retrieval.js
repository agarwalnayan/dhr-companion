// Fully client-side retrieval layer for DHR Companion.
//
// Flow: USER QUESTION -> normalize/tokenize -> score against dhrKnowledge
// (biased toward the rider's current location, if known) -> best match ->
// grounded answer.
//
// FUTURE ON-DEVICE AI HOOK:
// `generateAnswer()` is the single point that produces answer text from a
// matched topic. services/aiService.js wraps this: it uses this text as the
// fallback and, when available, asks an on-device model to phrase a natural
// answer grounded in the same retrieved topic. Nothing else needs to change.

import { dhrKnowledge } from '../data/dhrKnowledge';

const STOPWORDS = new Set([
  'the', 'is', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'why', 'what',
  'does', 'do', 'did', 'happened', 'tell', 'me', 'about', 'was', 'were',
  'are', 'this', 'that', 'it', 'here', 'and', 'for', 'with', 'special',
]);
const MIN_RETRIEVAL_SCORE = 8;

function normalizeQuery(query) {
  return query
    .toLowerCase()
    .replace(/[?.,!'"]/g, '')
    .trim();
}

function tokenize(query) {
  return normalizeQuery(query)
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOPWORDS.has(word));
}

function scoreEntry(entry, queryNormalized, queryTokens, locationId) {
  let score = 0;
  const titleLower = entry.title.toLowerCase();
  const descriptionLower = entry.description.toLowerCase();
  const categoryLower = entry.category.toLowerCase();

  if (queryNormalized.includes(titleLower)) {
    score += 8;
  }

  queryTokens.forEach((token) => {
    if (titleLower.includes(token)) {
      score += 3;
    }

    entry.keywords.forEach((keyword) => {
      const keywordLower = keyword.toLowerCase();
      if (keywordLower === token) {
        score += 5;
      } else if (keywordLower.includes(token) || token.includes(keywordLower)) {
        score += 2;
      }
    });

    if (descriptionLower.includes(token)) {
      score += 1;
    }

    if (categoryLower.includes(token)) {
      score += 1;
    }
  });

  if (locationId && entry.id === locationId) {
    score += 4;
  }

  return score;
}

/**
 * Returns the top-scoring knowledge entries for a free-text query.
 * options.locationId lets the caller bias results toward the rider's
 * current (demo or real) location.
 */
export function searchKnowledge(query, options = {}) {
  const { limit = 3, locationId = null } = options;
  const queryNormalized = normalizeQuery(query);
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) {
    return [];
  }

  return dhrKnowledge
    .map((entry) => ({
      entry,
      score: scoreEntry(entry, queryNormalized, queryTokens, locationId),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}

// Answer-generation stub. This is the piece aiService.js can enrich with an
// on-device model, using this text as the guaranteed offline fallback.
function generateAnswer(topic) {
  return topic.description;
}

/**
 * Full local retrieval pipeline: takes a raw question plus optional current
 * location context, and returns a structured answer object.
 */
export function getAnswer(query, locationContext = null) {
  const trimmed = query.trim();

  if (!trimmed) {
    return {
      found: false,
      topic: null,
      answer: 'Please type a question about the DHR.',
      facts: [],
      relatedTopics: [],
    };
  }

  const queryNormalized = normalizeQuery(trimmed);
  const queryTokens = tokenize(trimmed);
  const results = searchKnowledge(trimmed, {
    limit: 3,
    locationId: locationContext?.id ?? null,
  });

  if (results.length === 0) {
    return {
      found: false,
      topic: null,
      answer:
        'I don\u2019t have that in my on-device knowledge yet. Try asking about a station, the steam locomotives, the loops and reverses, or the railway\u2019s history.',
      facts: [],
      relatedTopics: [],
    };
  }

  const [best, ...related] = results;
  const bestScore = scoreEntry(best, queryNormalized, queryTokens, locationContext?.id ?? null);

  if (bestScore < MIN_RETRIEVAL_SCORE) {
    return {
      found: false,
      topic: null,
      answer:
        'I don\u2019t have that in my on-device knowledge yet. Try asking about a station, the steam locomotives, the loops and reverses, or the railway\u2019s history.',
      facts: [],
      relatedTopics: [],
    };
  }

  return {
    found: true,
    topic: best,
    answer: generateAnswer(best),
    facts: best.facts,
    relatedTopics: related,
  };
}