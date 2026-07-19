import React, { useState } from 'react';

const SENSATIONALIST_KEYWORDS = [
  "shocking", "bombshell", "secret", "cover-up",
  "miracle", "cure", "unbelievable", "outrageous",
  "conspiracy", "hidden truth", "what they don't want you to know", "fake news"
];

const CLICKBAIT_PATTERNS = [
  "you won't believe", "will shock you", "number \\d+ will amaze you",
  "this one weird trick", "doctors hate him", "the truth about",
  "scientists baffled", "what happened next", "secret to",
  "completely changed my life", "instant results", "limited time offer"
];

function FakeContentAnalyzer() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const extractNamedEntities = (rawText) => {
    const orgs = new Set();
    const persons = new Set();
    const properNounRegex = /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\b/g;
    const matches = rawText.match(properNounRegex) || [];
    const commonWords = ["The", "A", "And", "Or", "But", "If", "Of", "In", "On", "At", "By", "To", "With", "For"];

    matches.forEach(m => {
      if (commonWords.includes(m) || m.length < 3) return;
      if (/\b(Group|Company|Corporation|Corp|Inc|Association|Society|University|Agency|Administration|News|Times|Herald|Post|Tribune|Journal|Network|Senate|Congress|White House|Pentagon|NASA|EU|UN|WHO|FBI|CIA)\b/i.test(m)) {
        orgs.add(m);
      } else {
        persons.add(m);
      }
    });

    return {
      organizations: Array.from(orgs).slice(0, 5),
      persons: Array.from(persons).slice(0, 5)
    };
  };

  const handleAnalyze = () => {
    if (!text.trim()) {
      alert("Please paste some text content to analyze!");
      return;
    }
    setLoading(true);

    setTimeout(() => {
      const textLower = text.toLowerCase();
      let score = 0.0;
      const indicators_found = [];

      // 1. Sensationalist Keywords
      SENSATIONALIST_KEYWORDS.forEach(keyword => {
        if (textLower.includes(keyword)) {
          score += 1.0;
          indicators_found.push(`Found sensationalist keyword: '${keyword}'`);
        }
      });

      // 2. Clickbait Patterns
      CLICKBAIT_PATTERNS.forEach(pattern => {
        const regex = new RegExp(pattern, "i");
        if (regex.test(text)) {
          score += 1.5;
          indicators_found.push(`Found clickbait headline hook: '${pattern.replace('\\d+', '#')}'`);
        }
      });

      // 3. Excessive Punctuation
      if (/!!|!!\?|\?{2,}/.test(text)) {
        score += 1.0;
        indicators_found.push("Excessive punctuation usage detected (e.g., '!!', '???', '!!?'), commonly used to manufacture urgency.");
      }

      // 4. All Caps Words
      const allCapsWords = text.match(/\b[A-Z]{4,}\b/g) || [];
      if (allCapsWords.length >= 2) {
        score += 1.0;
        indicators_found.push(`Suspicious formatting: Multiple fully capitalized keywords detected: ${allCapsWords.slice(0, 3).join(', ')}...`);
      }

      const entities = extractNamedEntities(text);

      setResult({
        score: parseFloat(score.toFixed(2)),
        indicators_found,
        named_entities: entities,
        assessment: score > 5.0 ? "High suspicion" : score >= 3.0 ? "Moderate suspicion" : "Low suspicion"
      });
      setLoading(false);
    }, 450);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'left', background: '#1c1e22', borderRadius: '10px', border: '1px solid #333' }}>
      <h2 style={{ color: '#61dafb', borderBottom: '1px solid #444', paddingBottom: '10px' }}>🕵️ Client-Side Fake Content Verifier</h2>
      <p style={{ color: '#aaa' }}>Screen text copy for hyperbole, clickbait sensationalism, and manufactured outrage. Run standard verification regex scanners on posts, threads, or articles to verify validity.</p>

      <div style={{ marginBottom: '20px' }}>
        <textarea
          rows="10"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste content here (headlines, viral claims, etc.)..."
          style={{ width: '100%', padding: '12px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontSize: '14px', fontFamily: 'monospace', resize: 'vertical' }}
        />
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading || !text.trim()}
        style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}
      >
        {loading ? 'Evaluating Claims...' : '⚡ Verify Content'}
      </button>

      {result && (
        <div style={{ marginTop: '25px', padding: '20px', background: '#282c34', borderRadius: '8px', border: '1px solid #444' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Verification Report</h3>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', borderLeft: '4px solid #61dafb' }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Suspicion Score</span>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: result.score > 4.5 ? '#ff4d4d' : result.score >= 2.5 ? '#ffb900' : '#00ff00' }}>
                {result.score}
              </div>
            </div>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', flex: 1 }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Safety Assessment</span>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>{result.assessment}</div>
            </div>
          </div>

          <h4 style={{ margin: '0 0 8px 0', color: '#fff' }}>Heuristic Risks Identified ({result.indicators_found.length}):</h4>
          {result.indicators_found.length === 0 ? (
            <p style={{ color: '#00ff00', margin: 0 }}>✓ Content conforms to standard journalistic patterns. Minimal manipulation markers found.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#eee', lineHeight: '1.6' }}>
              {result.indicators_found.map((indicator, index) => (
                <li key={index} style={{ marginBottom: '4px' }}>{indicator}</li>
              ))}
            </ul>
          )}

          {result.named_entities && (result.named_entities.organizations.length > 0 || result.named_entities.persons.length > 0) && (
            <div style={{ marginTop: '20px', borderTop: '1px solid #444', paddingTop: '15px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Entities Mentioned:</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#ccc' }}>
                {result.named_entities.organizations.length > 0 && (
                  <div>
                    <strong>Organizations:</strong> {result.named_entities.organizations.join(', ')}
                  </div>
                )}
                {result.named_entities.persons.length > 0 && (
                  <div>
                    <strong>People/Subjects:</strong> {result.named_entities.persons.join(', ')}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FakeContentAnalyzer;
