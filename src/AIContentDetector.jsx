import React, { useState } from 'react';

const AI_PHRASES = [
  "as an ai language model",
  "based on the information provided",
  "it is important to note that",
  "in conclusion",
  "furthermore",
  "moreover",
  "on the other hand",
  "at the end of the day",
  "it is worth mentioning",
  "provide a comprehensive overview",
  "the content provided",
  "can be summarized as",
  "let me know if you need any further assistance",
  "here is a summary of"
];

const COMMON_TYPOS = ['teh', 'receive', 'believe', 'occured', 'definately'];

function AIContentDetector() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!text.trim()) {
      alert("Please paste some text to analyze!");
      return;
    }
    setLoading(true);

    setTimeout(() => {
      const textLower = text.toLowerCase();
      let score = 0.0;
      const indicators_found = [];

      // 1. Known AI Phrases
      AI_PHRASES.forEach(phrase => {
        if (textLower.includes(phrase)) {
          score += 2.0;
          indicators_found.push(`Found AI-typical robotic phrase: "${phrase}"`);
        }
      });

      // 2. Robotic structure (numbered lists: e.g. "1. ", "2. ", "3. ")
      const listRegex = /\n\d+\.\s/g;
      const listMatches = text.match(listRegex) || [];
      if (listMatches.length >= 3) {
        score += 3.0;
        indicators_found.push(`Contains multiple numbered lists (${listMatches.length}), suggesting highly structured AI layout.`);
      }

      // 3. Lack of common human errors in long passages
      const words = textLower.split(/\s+/).filter(Boolean);
      if (words.length > 40) {
        const hasTypo = words.some(w => COMMON_TYPOS.includes(w));
        if (!hasTypo) {
          score += 1.5;
          indicators_found.push("Linguistic perfection: passage is highly polished with zero common human typos/orthographic slips.");
        }
      }

      // 4. Repetitive sentence starts
      const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
      if (sentences.length >= 5) {
        const starters = sentences.map(s => {
          const firstWord = s.split(/\s+/)[0];
          return firstWord ? firstWord.toLowerCase() : "";
        }).filter(Boolean);

        // Count occurrences of each starter
        const counts = {};
        let maxCount = 0;
        let mainStarter = "";
        starters.forEach(s => {
          counts[s] = (counts[s] || 0) + 1;
          if (counts[s] > maxCount) {
            maxCount = counts[s];
            mainStarter = s;
          }
        });

        const ratio = maxCount / sentences.length;
        if (ratio > 0.4) {
          score += 3.0;
          indicators_found.push(`Excessive starter repetition: ${Math.round(ratio * 100)}% of sentences start with the token "${mainStarter}".`);
        }
      }

      setResult({
        score: parseFloat(score.toFixed(2)),
        indicators_found,
        assessment: score > 7.0 ? "High likelihood (AI Generated)" : score >= 4.0 ? "Medium likelihood (AI Assisted/Polished)" : "Low likelihood (Human Written)"
      });
      setLoading(false);
    }, 450);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'left', background: '#1c1e22', borderRadius: '10px', border: '1px solid #333' }}>
      <h2 style={{ color: '#61dafb', borderBottom: '1px solid #444', paddingBottom: '10px' }}>🤖 Client-Side AI Content Detector</h2>
      <p style={{ color: '#aaa' }}>Detect synthetic copy. Paste any text below (product descriptions, reviews, blog posts, or emails) to check the structural and stylistic likelihood of generative AI origin (such as GPT models).</p>

      <div style={{ marginBottom: '20px' }}>
        <textarea
          rows="10"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste content here (at least 30-50 words recommended for accurate results)..."
          style={{ width: '100%', padding: '12px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontSize: '14px', fontFamily: 'monospace', resize: 'vertical' }}
        />
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading || !text.trim()}
        style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}
      >
        {loading ? 'Evaluating Text Perplexity...' : '⚡ Run AI Detector'}
      </button>

      {result && (
        <div style={{ marginTop: '25px', padding: '20px', background: '#282c34', borderRadius: '8px', border: '1px solid #444' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Detector Report</h3>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', borderLeft: '4px solid #61dafb' }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Robot Confidence</span>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: result.score > 6.0 ? '#ff4d4d' : result.score >= 3.5 ? '#ffb900' : '#00ff00' }}>
                {result.score}
              </div>
            </div>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', flex: 1 }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Source Assessment</span>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>{result.assessment}</div>
            </div>
          </div>

          <h4 style={{ margin: '0 0 8px 0', color: '#fff' }}>Heuristic Signals Found ({result.indicators_found.length}):</h4>
          {result.indicators_found.length === 0 ? (
            <p style={{ color: '#00ff00', margin: 0 }}>✓ Natural linguistic variation. Human authorship is highly probable.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#eee', lineHeight: '1.6' }}>
              {result.indicators_found.map((indicator, index) => (
                <li key={index} style={{ marginBottom: '4px' }}>{indicator}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default AIContentDetector;
