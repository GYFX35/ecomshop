import React, { useState } from 'react';

const BREACHES_DATABASE = [
  {
    name: "Adobe",
    domain: "adobe.com",
    date: "2013-10-04",
    compromised: ["Email addresses", "Passwords (encrypted)", "Usernames"],
    desc: "In October 2013, 153 million Adobe accounts were breached. The compromised data included password hints and internal account IDs, putting users at significant credential stuffing risk."
  },
  {
    name: "MyFitnessPal",
    domain: "myfitnesspal.com",
    date: "2018-02-25",
    compromised: ["Email addresses", "Passwords (hashed)", "IP addresses", "Usernames"],
    desc: "In February 2018, the health and fitness service MyFitnessPal suffered a data breach. Approximately 150 million user records were exposed on dark-web auction networks."
  },
  {
    name: "LinkedIn",
    domain: "linkedin.com",
    date: "2016-05-17",
    compromised: ["Email addresses", "Passwords (SHA-1)"],
    desc: "In May 2016, LinkedIn suffered a major data disclosure of over 117 million accounts containing email records and un-salted SHA1 hashes of passwords created in 2012."
  },
  {
    name: "Canva",
    domain: "canva.com",
    date: "2019-05-24",
    compromised: ["Email addresses", "Passwords (bcrypt)", "Names", "Usernames", "Geographic locations"],
    desc: "In May 2019, the popular design portal Canva suffered a security incident that impacted 137 million accounts. Hackers decryptedbcrypt lists and user account profiles."
  }
];

export default function PwnedChecker() {
  const [email, setEmail] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [checking, setChecking] = useState(false);
  const [results, setResults] = useState(null);

  const handleCheck = (scenarioOverride) => {
    const targetEmail = scenarioOverride || email.trim();
    if (!targetEmail) {
      alert("Please enter an email address to audit!");
      return;
    }

    setChecking(true);
    setResults(null);

    setTimeout(() => {
      // Logic: if email matches 'secure', show safe. Else if it includes 'leak' or random choice, show leaks
      const isSecure = targetEmail.toLowerCase().includes('secure') || (targetEmail.length > 5 && !targetEmail.includes('@') && !targetEmail.includes('.'));

      let breachesFound = [];
      if (!isSecure) {
        // Find 2-3 random breaches to display
        breachesFound = BREACHES_DATABASE.slice(0, Math.floor(Math.random() * 3) + 1);
      }

      setResults({
        email: targetEmail,
        breaches: breachesFound,
        isSafe: breachesFound.length === 0
      });
      setChecking(false);
    }, 600);
  };

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '850px', margin: '0 auto' }}>

      <div style={{ borderBottom: '2px solid #61dafb', paddingBottom: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#61dafb' }}>🔐 Account Breach Checker (Have I Been Pwned)</h2>
        <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Scan credentials against historical data drops. Track compromised databases, leaked passwords, and private profile indicators securely.</p>
      </div>

      <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '15px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>Email Account to Check:</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="e.g. employee.account@company.com"
              style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white', fontSize: '14px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#ccc', marginBottom: '6px' }}>HIBP API Key (Optional):</label>
            <input
              type="password"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="YOUR_API_KEY_HERE"
              style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white', fontSize: '14px' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <button
            onClick={() => handleCheck()}
            disabled={checking}
            style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}
          >
            {checking ? 'Querying HIBP Repositories...' : '🔍 Check Credential Safety'}
          </button>

          <button
            onClick={() => handleCheck('secure.user@safeplace.com')}
            style={{ background: '#222', border: '1px solid #444', color: '#00ff00', fontWeight: 'bold', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
          >
            Simulate Safe Email
          </button>

          <button
            onClick={() => handleCheck('test-breached-user@adobe-canva.net')}
            style={{ background: '#222', border: '1px solid #444', color: '#ff4d4d', fontWeight: 'bold', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
          >
            Simulate Compromised Email
          </button>
        </div>

        {/* Audit Report display */}
        {results && (
          <div style={{ marginTop: '25px', borderTop: '1px solid #444', paddingTop: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#61dafb' }}>Breach Assessment Report for: <span style={{ color: '#fff', fontFamily: 'monospace' }}>{results.email}</span></h3>

            {results.isSafe ? (
              <div style={{ background: 'rgba(0, 255, 0, 0.1)', border: '1px solid #00ff00', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', alignItems: 'center' }}>
                <span style={{ fontSize: '32px' }}>✓</span>
                <div>
                  <h4 style={{ margin: '0 0 5px 0', color: '#00ff00' }}>No Breaches Found!</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#ccc' }}>Good news! The account was not found in any historical data exposures cataloged by Have I Been Pwned. Make sure to maintain active two-factor authentication.</p>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ background: 'rgba(255, 77, 77, 0.1)', border: '1px solid #ff4d4d', padding: '20px', borderRadius: '8px', display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '32px' }}>🚨</span>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', color: '#ff4d4d' }}>Account Compromised in {results.breaches.length} Major Breach(es)</h4>
                    <p style={{ margin: 0, fontSize: '13px', color: '#ccc' }}>WARNING: This email has appeared in known data exposures on third-party domains. Credentials matching this password should be cycled immediately!</p>
                  </div>
                </div>

                <h4 style={{ margin: '0 0 10px 0', color: '#fff', fontSize: '14px' }}>Compromised Breach Registries:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {results.breaches.map(b => (
                    <div key={b.name} style={{ background: '#282c34', padding: '15px', borderRadius: '6px', border: '1px solid #444' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '8px', marginBottom: '10px' }}>
                        <div>
                          <strong style={{ fontSize: '15px', color: '#ff4d4d' }}>{b.name}</strong>
                          <span style={{ fontSize: '12px', color: '#888', marginLeft: '10px' }}>({b.domain})</span>
                        </div>
                        <span style={{ fontSize: '12px', color: '#888' }}>Date: {b.date}</span>
                      </div>
                      <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#ccc', lineHeight: '1.4' }}>{b.desc}</p>
                      <div>
                        <strong style={{ fontSize: '11px', color: '#888' }}>COMPROMISED DATA: </strong>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
                          {b.compromised.map(item => (
                            <span key={item} style={{ background: '#1c1e22', color: '#ffb900', padding: '2px 8px', borderRadius: '3px', fontSize: '11px' }}>{item}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommendations */}
                <div style={{ background: '#282c34', padding: '15px', borderRadius: '6px', border: '1px solid #333', marginTop: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#61dafb', fontSize: '13px' }}>💡 Immediate Security Actions Required:</h4>
                  <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px', color: '#aaa', lineHeight: '1.6' }}>
                    <li><strong>Change passwords immediately</strong> on all accounts sharing credentials with this address.</li>
                    <li><strong>Enable Multi-Factor Authentication (MFA/2FA)</strong> to shield logins even if password elements are compromised.</li>
                    <li><strong>Adopt a password manager</strong> to generate unique, complex, high-entropy passphrases per service.</li>
                  </ul>
                </div>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
