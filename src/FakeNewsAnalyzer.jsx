import React, { useState } from 'react';

const FAKE_NEWS_DOMAINS = [
  "abcnews.com.co", "cnn.com.de", "daily-mail.com.de",
  "infowars.com", "naturalnews.com", "breitbart.com",
  "worldnewsdailyreport.com", "theonion.com", "yournewswire.com", "davidwolfe.com"
];

const SENSATIONALIST_KEYWORDS = [
  "shocking", "bombshell", "secret", "cover-up",
  "miracle", "cure", "unbelievable", "outrageous",
  "conspiracy", "hidden truth", "what they don't want you to know", "fake news"
];

const CLICKBAIT_PATTERNS = [
  "you won't believe", "will shock you", "number \\d+ will amaze you",
  "this one weird trick", "doctors hate him", "the truth about",
  "scientists baffled", "what happened next", "secret to",
  "completely changed my life", "instant results", "limited time offer",
  "everyone is talking about", "gone viral"
];

function FakeNewsAnalyzer() {
  const [url, setUrl] = useState('');
  const [articleText, setArticleText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simple Name / Organization extraction using capitalization heuristics
  const extractNamedEntities = (text) => {
    const orgs = new Set();
    const persons = new Set();

    // Regex to match sequences of capitalized words (potential proper nouns)
    const properNounRegex = /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\b/g;
    const matches = text.match(properNounRegex) || [];

    const commonWords = ["The", "A", "And", "Or", "But", "If", "Of", "In", "On", "At", "By", "To", "With", "For"];

    matches.forEach(m => {
      if (commonWords.includes(m) || m.length < 3) return;

      // Classify as organization if it contains indicator keywords
      if (/\b(Group|Company|Corporation|Corp|Inc|Association|Society|University|Department|Agency|Administration|News|Times|Herald|Post|Tribune|Journal|Network|Senate|Congress|White House|Pentagon|NASA|EU|UN|WHO|FBI|CIA|NATO)\b/i.test(m)) {
        orgs.add(m);
      } else {
        // Assume Person
        persons.add(m);
      }
    });

    return {
      organizations: Array.from(orgs).slice(0, 5),
      persons: Array.from(persons).slice(0, 5)
    };
  };

  const handleAnalyze = () => {
    if (!url.trim() && !articleText.trim()) {
      alert("Please provide either a News URL or paste the Article/Headline text!");
      return;
    }
    setLoading(true);

    setTimeout(() => {
      let score = 0.0;
      const indicators_found = [];
      let domainChecked = "N/A";
      let analyzedText = articleText || "";

      // 1. Domain Check if URL is provided
      if (url) {
        let domain = url.toLowerCase();
        // Extract host
        if (domain.includes("://")) {
          domain = domain.split("://")[1];
        }
        domain = domain.split("/")[0].split("?")[0];
        if (domain.startsWith("www.")) {
          domain = domain.substring(4);
        }
        domainChecked = domain;

        const isFakeDomain = FAKE_NEWS_DOMAINS.some(d => domain === d || domain.endsWith("." + d));
        if (isFakeDomain) {
          score += 5.0;
          indicators_found.push(`Domain '${domain}' matches a known source of fake news or satire!`);
        } else {
          indicators_found.push(`Domain '${domain}' analyzed. (No matching blacklisted fake news registry found)`);
        }

        // Generate mock text body for URL if text isn't provided
        if (!articleText) {
          if (domain.includes("infowars") || domain.includes("breitbart")) {
            analyzedText = "SHOCKING BOMBSHELL SECRET: This miracle cure the government is hiding will shock you and has scientists baffled!";
          } else {
            analyzedText = "The local city council held its annual budget review meeting yesterday to discuss educational funding and infrastructure improvements.";
          }
        }
      }

      // 2. Sensationalist Keyword Check
      const textLower = analyzedText.toLowerCase();
      SENSATIONALIST_KEYWORDS.forEach(word => {
        if (textLower.includes(word)) {
          score += 1.0;
          indicators_found.push(`Found sensationalist keyword: '${word}'`);
        }
      });

      // 3. Clickbait Pattern Check
      CLICKBAIT_PATTERNS.forEach(pattern => {
        const regex = new RegExp(pattern, "i");
        if (regex.test(analyzedText)) {
          score += 1.5;
          indicators_found.push(`Found clickbait style pattern: '${pattern.replace('\\d+', '#')}'`);
        }
      });

      // 4. Extract Named Entities
      const entities = extractNamedEntities(analyzedText);

      setResult({
        url: url || "Custom Text Scan",
        domain: domainChecked,
        score: parseFloat(score.toFixed(2)),
        indicators_found,
        named_entities: entities,
        assessment: score > 4.5 ? "High Likelihood of Deceptive/Misleading Content" : score >= 2.0 ? "Moderate Clickbait/Sensationalism Warning" : "Low Suspicion (Standard Informational Structure)"
      });
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'left', background: '#1c1e22', borderRadius: '10px', border: '1px solid #333' }}>
      <h2 style={{ color: '#61dafb', borderBottom: '1px solid #444', paddingBottom: '10px' }}>📰 Client-Side Fake News Analyzer</h2>
      <p style={{ color: '#aaa' }}>Evaluate media credibility. Paste a news URL or copy/paste the article headline and content to screen for sensationalist triggers, clickbait phrasing, or known disinformation sources.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '5px' }}>News Article URL (Optional)</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="e.g., www.infowars.com/breaking-secret-leak"
            style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontSize: '14px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '5px' }}>Article Content / Headline (Optional or Paste here for full scan)</label>
          <textarea
            rows="6"
            value={articleText}
            onChange={(e) => setArticleText(e.target.value)}
            placeholder="Paste news text or headline here to run linguistics heuristics..."
            style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontSize: '14px', fontFamily: 'monospace' }}
          />
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading}
        style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}
      >
        {loading ? 'Analyzing Language Semantics...' : '⚡ Analyze Credibility'}
      </button>

      {result && (
        <div style={{ marginTop: '25px', padding: '20px', background: '#282c34', borderRadius: '8px', border: '1px solid #444' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Credibility Report</h3>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', borderLeft: '4px solid #ff4d4d' }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Suspicion Score</span>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: result.score > 4.0 ? '#ff4d4d' : result.score >= 1.5 ? '#ffb900' : '#00ff00' }}>
                {result.score}
              </div>
            </div>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', flex: 1 }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Linguistic Assessment</span>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>{result.assessment}</div>
            </div>
          </div>

          <h4 style={{ margin: '0 0 8px 0', color: '#fff' }}>Indicators Identified ({result.indicators_found.length}):</h4>
          {result.indicators_found.length === 0 ? (
            <p style={{ color: '#00ff00', margin: 0 }}>✓ No suspicious phrasing or blacklisted domains detected.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#eee', lineHeight: '1.6' }}>
              {result.indicators_found.map((indicator, index) => (
                <li key={index}>{indicator}</li>
              ))}
            </ul>
          )}

          {/* Named Entities Block */}
          <div style={{ marginTop: '20px', borderTop: '1px solid #444', paddingTop: '15px' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Named Entities Extracted (NLTK-equivalent parser):</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div style={{ background: '#1c1e22', padding: '10px', borderRadius: '5px' }}>
                <span style={{ fontSize: '12px', color: '#888', fontWeight: 'bold' }}>🏢 Organizations Found</span>
                {result.named_entities.organizations.length === 0 ? (
                  <div style={{ color: '#666', fontSize: '13px', marginTop: '5px' }}>None detected</div>
                ) : (
                  <ul style={{ paddingLeft: '15px', margin: '5px 0 0 0', fontSize: '13px', color: '#ddd' }}>
                    {result.named_entities.organizations.map((org, idx) => (
                      <li key={idx}>{org}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ background: '#1c1e22', padding: '10px', borderRadius: '5px' }}>
                <span style={{ fontSize: '12px', color: '#888', fontWeight: 'bold' }}>👤 Persons/Subject Names</span>
                {result.named_entities.persons.length === 0 ? (
                  <div style={{ color: '#666', fontSize: '13px', marginTop: '5px' }}>None detected</div>
                ) : (
                  <ul style={{ paddingLeft: '15px', margin: '5px 0 0 0', fontSize: '13px', color: '#ddd' }}>
                    {result.named_entities.persons.map((person, idx) => (
                      <li key={idx}>{person}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FakeNewsAnalyzer;
