import { useEffect, useRef, useState } from 'react';
import { BookOpen, MessageCircleQuestion, Send, Sparkles } from 'lucide-react';
import { askDHR } from '../services/aiService';
import LocationBadge from '../components/LocationBadge';

const EXAMPLE_QUESTIONS = [
  'Why does the train loop here?',
  'What are Z-reverses?',
  'Why is Ghum important?',
  'Tell me about the B-Class steam locomotive.',
  'Why is DHR UNESCO heritage?',
];

function AskDHR({
  prefillQuestion,
  onPrefillConsumed,
  currentLocation,
  locationSource,
  outsideRoute = false,
  onAiStatusChange,
  t,
}) {
  const [query, setQuery] = useState('');
  const [conversation, setConversation] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (prefillQuestion) {
      setQuery(prefillQuestion);
      inputRef.current?.focus();
      onPrefillConsumed();
    }
  }, [prefillQuestion, onPrefillConsumed]);

  const askQuestion = async (text) => {
    const question = text.trim();
    if (!question || isThinking) return;

    setQuery('');
    setIsThinking(true);
    onAiStatusChange?.('preparing');
    const result = await askDHR(question, currentLocation);
    onAiStatusChange?.(result?.mode || 'local');
    setConversation((prev) => [...prev, { question, result }]);
    setIsThinking(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    askQuestion(query);
  };

  return (
    <div className="page ask-page">
      <div className="page-heading">
        <h1>{t('askDHR')}</h1>
        <p>{t('askPagePrompt')}</p>
      </div>

      {outsideRoute ? (
        <LocationBadge outsideRoute source="geo" t={t} />
      ) : (
        currentLocation && <LocationBadge location={currentLocation} source={locationSource} t={t} />
      )}

      <form className="ask-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="ask-input"
          placeholder={t('askPlaceholder')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Ask a question about the DHR"
        />
        <button
          type="submit"
          className="btn btn-primary ask-submit"
          disabled={!query.trim() || isThinking}
        >
          <Send size={18} aria-hidden="true" />
          {t('askDHR')}
        </button>
      </form>

      <div className="example-chips">
        {EXAMPLE_QUESTIONS.map((example) => (
          <button
            key={example}
            type="button"
            className="chip"
            onClick={() => askQuestion(example)}
            disabled={isThinking}
          >
            {example}
          </button>
        ))}
      </div>

      <div className="conversation">
        {isThinking && (
          <div className="thinking-indicator" role="status" aria-label="Thinking">
            <span className="thinking-dot" />
            <span className="thinking-dot" />
            <span className="thinking-dot" />
          </div>
        )}

        {conversation.length === 0 && !isThinking && (
          <div className="empty-state">
            <MessageCircleQuestion size={28} aria-hidden="true" />
            <p>{t('emptyAskPrompt')}</p>
          </div>
        )}

        {conversation
          .slice()
          .reverse()
          .map((entry, index) => (
            <article
              className="answer-card"
              key={`${entry.question}-${conversation.length - index}`}
            >
              <p className="answer-question">{entry.question}</p>

              {entry.result.found ? (
                <>
                  <span className="answer-topic">{entry.result.topic.title}</span>
                  <p className="answer-text">{entry.result.answer}</p>
                  {entry.result.facts.length > 0 && (
                    <ul className="fact-list">
                      {entry.result.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <p className="answer-text">{entry.result.answer}</p>
              )}

              <div
                className={`answer-footer ${
                  entry.result.mode === 'on-device' ? 'is-on-device' : ''
                }`}
              >
                {entry.result.mode === 'on-device' ? (
                  <Sparkles size={14} aria-hidden="true" />
                ) : (
                  <BookOpen size={14} aria-hidden="true" />
                )}
                <span>
                  {entry.result.mode === 'on-device' ? t('onDeviceMode') : t('localMode')}
                </span>
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}

export default AskDHR;