import React, { useState } from 'react';

// Client-side heuristics matching social_media_analyzer/scam_detector.py & heuristics.py
const LEGITIMATE_DOMAINS = {
  general: ["google.com", "global-security-platform.com"],
  general_web: [
    "wikipedia.org", "yahoo.com", "live.com", "microsoft.com",
    "apple.com", "netflix.com", "twitch.tv", "ebay.com", "github.com"
  ],
  facebook: ["facebook.com", "fb.com", "messenger.com"],
  paypal: ["paypal.com", "paypal.me"],
  stripe: ["stripe.com"],
  banks: ["bankofamerica.com", "chase.com", "wellsfargo.com", "citibank.com"]
};

const URGENCY_KEYWORDS = [
  "urgent", "immediate action required", "act now", "limited time",
  "account suspended", "account will be closed", "final warning",
  "security alert", "unusual activity detected", "important notification",
  "don't delay", "expires soon", "offer ends today", "last chance",
  "your subscription will be cancelled", "payment declined"
];

const SENSITIVE_INFO_KEYWORDS = [
  "verify your password", "confirm your password", "update your password",
  "password", "username", "login details", "credentials",
  "social security number", "ssn",
  "bank account", "account number", "routing number", "credit card number",
  "cvv", "pin number", "mother's maiden name", "security question",
  "confirm your details", "update your information", "verify your account",
  "provide your details", "personal information"
];

const TOO_GOOD_TO_BE_TRUE_KEYWORDS = [
  "you have won", "you've won", "congratulations you won", "winner", "prize",
  "free gift", "claim your reward", "lottery", "sweepstakes",
  "guaranteed", "risk-free", "earn money fast", "work from home easy",
  "investment opportunity", "high return", "get rich quick",
  "inheritance", "unclaimed funds", "nigerian prince",
  "free followers", "pro account for free", "verified badge",
  "forex", "fx trading", "guaranteed profit", "trading signal"
];

const GENERIC_GREETINGS = [
  "dear customer", "dear user", "dear valued customer", "dear account holder",
  "dear friend", "hello sir/madam", "greetings"
];

const TECH_SUPPORT_SCAM_KEYWORDS = [
  "microsoft support", "windows support", "apple support",
  "virus detected", "malware found", "your computer is infected",
  "call immediately", "technician", "remote access", "ip address compromised"
];

const PAYMENT_KEYWORDS = [
  "payment", "invoice", "bill", "outstanding balance", "transfer funds",
  "wire transfer", "gift card", "cryptocurrency", "bitcoin", "western union", "moneygram",
  "urgent payment needed", "settle your account", "paypal", "stripe"
];

const SUSPICIOUS_TLDS = [
  'xyz', 'top', 'loan', 'club', 'work', 'online', 'biz', 'info',
  'icu', 'gq', 'cf', 'tk', 'ml', 'link', 'click', 'site', 'live', 'buzz'
];

const FINANCIAL_ADDRESS_PATTERNS = {
  "BTC": /\b(1[a-km-zA-HJ-NP-Z1-9]{25,34}|3[a-km-zA-HJ-NP-Z1-9]{25,34}|bc1[a-zA-HJ-NP-Z0-9]{25,90})\b/i,
  "ETH": /\b(0x[a-fA-F0-9]{40})\b/i,
  "IBAN": /\b([A-Z]{2}\d{2}[A-Z0-9]{11,30})\b/i,
  "SWIFT_BIC": /\b([A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?)\b/i
};

const PHONE_NUMBER_PATTERN = /(\+?\d{1,3}[-.\s]?)?(\(?\d{2,4}\)?[-.\s]?)?(\d{3,4}[-.\s]?\d{3,4})/g;

// Simple URL detection regex
const URL_PATTERN = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

function ScamAnalyzer() {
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
      const urls_analyzed = [];

      // 1. Keyword Checks
      const keywordChecks = [
        { name: "Urgency Pressure", list: URGENCY_KEYWORDS, weight: 1.5 },
        { name: "Sensitive Info Request", list: SENSITIVE_INFO_KEYWORDS, weight: 2.5 },
        { name: "Too Good To Be True Offer", list: TOO_GOOD_TO_BE_TRUE_KEYWORDS, weight: 2.0 },
        { name: "Generic Greeting", list: GENERIC_GREETINGS, weight: 0.5 },
        { name: "Tech Support Scam", list: TECH_SUPPORT_SCAM_KEYWORDS, weight: 2.0 },
        { name: "Payment/Financial Demand", list: PAYMENT_KEYWORDS, weight: 1.5 }
      ];

      keywordChecks.forEach(category => {
        let count = 0;
        category.list.forEach(kw => {
          if (textLower.includes(kw)) {
            count++;
            if (count <= 1) { // flag once per category
              indicators_found.push(`Presence of '${category.name}' keyword: '${kw}'`);
              score += category.weight;
            }
          }
        });
      });

      // 2. Financial Address Patterns
      Object.entries(FINANCIAL_ADDRESS_PATTERNS).forEach(([idName, regex]) => {
        const match = text.match(regex);
        if (match) {
          indicators_found.push(`Potential ${idName} identifier found: ${match[0].substring(0, 8)}...`);
          score += 2.5;
        }
      });

      // 3. Phone Number Detection
      if (PHONE_NUMBER_PATTERN.test(text)) {
        indicators_found.push("Unsolicited contact phone number detected.");
        score += 1.0;
      }

      // 4. URL Heuristic Check
      const detectedUrls = text.match(URL_PATTERN);
      if (detectedUrls) {
        detectedUrls.forEach(urlStr => {
          let isSuspicious = false;
          let reason = "Clean domain or unrecognized pattern.";

          const lowerUrl = urlStr.toLowerCase();

          // Check for suspicious TLDs
          const tldMatch = SUSPICIOUS_TLDS.some(tld => lowerUrl.includes(`.${tld}/`) || lowerUrl.endsWith(`.${tld}`));
          if (tldMatch) {
            isSuspicious = true;
            reason = "URL uses a potentially suspicious generic TLD.";
            score += 2.0;
          }

          // Check impersonation of major services
          const services = ["facebook", "paypal", "stripe", "chase", "bankofamerica"];
          services.forEach(service => {
            if (lowerUrl.includes(service)) {
              // check if it's actually the official domain
              const isLegit = LEGITIMATE_DOMAINS[service]?.some(ld => lowerUrl.includes(ld));
              if (!isLegit) {
                isSuspicious = true;
                reason = `URL contains legitimate service name '${service}' but is not an official domain!`;
                score += 3.0;
              }
            }
          });

          if (isSuspicious) {
            indicators_found.push(`Suspicious URL detected: ${urlStr} (${reason})`);
          }
          urls_analyzed.push({ url: urlStr, is_suspicious: isSuspicious, reason });
        });
      }

      setResult({
        score: parseFloat(score.toFixed(2)),
        indicators_found,
        urls_analyzed,
        summary: score > 6.0 ? "CRITICAL RISK: Highly likely to be a scam/phishing message!" : score >= 3.0 ? "WARNING: Potential deceptive indicators detected. Exercise extreme caution." : "SECURE: No major scam indicators found."
      });
      setLoading(false);
    }, 400);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'left', background: '#1c1e22', borderRadius: '10px', border: '1px solid #333' }}>
      <h2 style={{ color: '#61dafb', borderBottom: '1px solid #444', paddingBottom: '10px' }}>🛡️ Client-Side Scam Analyzer</h2>
      <p style={{ color: '#aaa' }}>Paste a message, email, or suspicious message body to scan for phishing, emergency urgency words, unsolicited support channels, or unauthorized billing addresses.</p>

      <div style={{ marginBottom: '20px' }}>
        <textarea
          rows="8"
          style={{ width: '100%', padding: '12px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontFamily: 'monospace', fontSize: '14px', resize: 'vertical' }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., Dear Customer, your account has been suspended! Please immediately click on security-update.xyz to verify your password and credentials..."
        />
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading}
        style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}
      >
        {loading ? 'Analyzing Heuristics...' : '⚡ Analyze Message'}
      </button>

      {result && (
        <div style={{ marginTop: '25px', padding: '20px', background: '#282c34', borderRadius: '8px', border: '1px solid #444' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>Analysis Results</h3>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', borderLeft: '4px solid #61dafb' }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Threat Score</span>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: result.score > 5.0 ? '#ff4d4d' : result.score >= 2.5 ? '#ffb900' : '#00ff00' }}>
                {result.score}
              </div>
            </div>
            <div style={{ background: '#1c1e22', padding: '10px 15px', borderRadius: '5px', flex: 1 }}>
              <span style={{ fontSize: '12px', color: '#888' }}>Verdict</span>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>{result.summary}</div>
            </div>
          </div>

          <h4 style={{ margin: '0 0 8px 0', color: '#fff' }}>Indicators Found ({result.indicators_found.length}):</h4>
          {result.indicators_found.length === 0 ? (
            <p style={{ color: '#00ff00', margin: 0 }}>✓ No suspicious indicators found in the text.</p>
          ) : (
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#eee', lineHeight: '1.6' }}>
              {result.indicators_found.map((indicator, index) => (
                <li key={index} style={{ marginBottom: '4px' }}>{indicator}</li>
              ))}
            </ul>
          )}

          {result.urls_analyzed.length > 0 && (
            <div style={{ marginTop: '15px', borderTop: '1px solid #444', paddingTop: '15px' }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#fff' }}>URLs Evaluated:</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {result.urls_analyzed.map((item, index) => (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: '#1c1e22', borderRadius: '4px', fontSize: '13px' }}>
                    <span style={{ fontFamily: 'monospace', color: '#61dafb', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>{item.url}</span>
                    <span style={{ fontWeight: 'bold', color: item.is_suspicious ? '#ff4d4d' : '#00ff00' }}>
                      {item.is_suspicious ? '⚠️ Suspicious' : '✓ Clean'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ScamAnalyzer;
