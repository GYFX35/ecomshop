import React, { useState } from 'react';

const SENSITIVE_PATTERNS = [
  { name: "AWS Access Key ID", regex: /AKIA[0-9A-Z]{16}/g, example: "AKIAIOSFODNN7EXAMPLE" },
  { name: "AWS Secret Access Key", regex: /[0-9a-zA-Z+/]{40}/g, example: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY" },
  { name: "Google API Key", regex: /AIzaSy[0-9A-Za-z-_]{33}/g, example: "AIzaSyAzX_8109FvNlk41mS9_A" },
  { name: "RSA/SSH Private Key Header", regex: /-----BEGIN (RSA|OPENSSH|DSA|EC)? PRIVATE KEY-----/g, example: "-----BEGIN RSA PRIVATE KEY-----" },
  { name: "Credit Card (Visa/Mastercard)", regex: /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14})\b/g, example: "4111222233334444" },
  { name: "US Social Security Number", regex: /\b\d{3}-\d{2}-\d{4}\b/g, example: "000-12-3456" }
];

export default function SensitiveDataScanner() {
  const [textToScan, setTextToScan] = useState('');
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState(null);
  const [customFileScanLogs, setCustomFileScanLogs] = useState([]);

  const runRegexScan = (content, sourceName = "Custom Input") => {
    const lines = content.split('\n');
    const detections = [];

    lines.forEach((lineText, idx) => {
      SENSITIVE_PATTERNS.forEach(pattern => {
        // Reset regex index for safety
        pattern.regex.lastIndex = 0;
        let match;
        while ((match = pattern.regex.exec(lineText)) !== null) {
          detections.push({
            file: sourceName,
            line: idx + 1,
            type: pattern.name,
            matchedText: match[0],
            redactedLine: lineText.replace(match[0], "[REDACTED_SECRET]")
          });
        }
      });
    });

    return detections;
  };

  const handleScanText = () => {
    if (!textToScan.trim()) {
      alert("Please paste some text/code content to scan!");
      return;
    }
    setScanning(true);
    setTimeout(() => {
      const detections = runRegexScan(textToScan, "Custom Text Input");
      setResults({
        source: "Pasted Text Block",
        detections
      });
      setScanning(false);
    }, 500);
  };

  const handleFolderScan = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setScanning(true);
    setCustomFileScanLogs([]);
    const allDetections = [];
    let filesProcessed = 0;

    const readAndScanFile = (file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        const fileDetections = runRegexScan(content, file.name);
        allDetections.push(...fileDetections);

        filesProcessed++;
        if (filesProcessed === files.length) {
          setResults({
            source: `${files.length} Local File(s) Uploaded`,
            detections: allDetections
          });
          setScanning(false);
        }
      };
      reader.onerror = () => {
        filesProcessed++;
        if (filesProcessed === files.length) {
          setResults({
            source: `${files.length} Local File(s) Uploaded`,
            detections: allDetections
          });
          setScanning(false);
        }
      };
      reader.readAsText(file);
    };

    // Process files
    Array.from(files).forEach(file => {
      readAndScanFile(file);
    });
  };

  const handleRedactText = () => {
    if (!textToScan.trim()) return;
    let redacted = textToScan;
    SENSITIVE_PATTERNS.forEach(pattern => {
      redacted = redacted.replace(pattern.regex, "[REDACTED_SECRET]");
    });
    setTextToScan(redacted);
    // Re-run scan to update results
    const detections = runRegexScan(redacted, "Custom Text Input");
    setResults({
      source: "Pasted Text Block (Redacted)",
      detections
    });
    alert("Local secrets redacted successfully! Copy clean block below.");
  };

  const triggerSampleLeak = () => {
    setTextToScan(`// Local dev secret test configurations
const aws_key_id = "AKIAIOSFODNN7EXAMPLE";
const aws_secret = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";
const google_key = "AIzaSyAzX_8109FvNlk41mS9_A";

// Production certificate configurations
const ssh_key_header = "-----BEGIN RSA PRIVATE KEY-----";
const billing_card = "4111222233334444";
`);
  };

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>

      <div style={{ borderBottom: '2px solid #61dafb', paddingBottom: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#61dafb' }}>🔍 Sensitive Data Scanner & Secret Audit Tool</h2>
        <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Scan local repository files, config files, or pasted scripts for private RSA credentials, GCP API keys, AWS credentials, and credit card patterns locally in your browser.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '25px' }}>

        {/* LEFT COLUMN: SOURCE INPUTS */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '15px', color: '#fff' }}>1. Paste Code / Configuration Script</h3>

          <div style={{ marginBottom: '15px' }}>
            <textarea
              rows="12"
              value={textToScan}
              onChange={e => setTextToScan(e.target.value)}
              placeholder="Paste custom strings or credentials configuration block here..."
              style={{ width: '100%', padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: 'white', fontFamily: 'monospace', fontSize: '12px' }}
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button onClick={triggerSampleLeak} style={{ padding: '6px 12px', background: '#333', border: 'none', borderRadius: '4px', color: '#61dafb', fontSize: '12px', cursor: 'pointer', fontWeight: 'bold' }}>
                Load Sample Leaky Code
              </button>
              {textToScan && (
                <button onClick={handleRedactText} style={{ padding: '6px 12px', background: '#ffb900', border: 'none', borderRadius: '4px', color: '#111', fontSize: '12px', cursor: 'pointer', fontWeight: 'bold' }}>
                  🧼 Redact Paste Block
                </button>
              )}
            </div>
          </div>

          <button
            onClick={handleScanText}
            disabled={scanning}
            style={{ width: '100%', padding: '10px', background: '#61dafb', color: '#111', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', marginBottom: '20px' }}
          >
            {scanning ? 'Running Regular Expressions...' : '⚡ Scan Text Input'}
          </button>

          <h3 style={{ margin: '0 0 15px 0', fontSize: '15px', color: '#fff', borderTop: '1px solid #333', paddingTop: '15px' }}>2. Scan Entire Local Folders / Directories</h3>
          <p style={{ color: '#888', fontSize: '12px', margin: '0 0 12px 0' }}>Scan local repository workspaces securely on-the-fly. No files are uploaded to servers; all processes compile strictly within your secure browser session.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* Folder selection input */}
            <label style={{ background: '#282c34', border: '1px dashed #555', padding: '15px', borderRadius: '6px', textAlign: 'center', cursor: 'pointer', display: 'block' }}>
              <span style={{ fontSize: '24px', display: 'block', marginBottom: '5px' }}>📂</span>
              <span style={{ fontSize: '12px', color: '#ccc' }}>Browse Folder to Scan Directory</span>
              <input
                type="file"
                webkitdirectory="true"
                directory="true"
                multiple
                onChange={handleFolderScan}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>

        {/* RIGHT COLUMN: SCAN RESULTS */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333', minHeight: '400px' }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '15px', color: '#fff' }}>Secret Exposure Report</h3>

          {scanning && (
            <div style={{ textAlign: 'center', padding: '50px 0', color: '#61dafb' }}>
              <span style={{ fontSize: '32px', display: 'block', marginBottom: '10px', animation: 'spin 1.5s linear infinite' }}>🔄</span>
              <strong>Parsing configurations against regular expression catalog...</strong>
            </div>
          )}

          {!scanning && !results && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#666', textAlign: 'center', paddingTop: '50px' }}>
              <span style={{ fontSize: '48px', marginBottom: '15px' }}>🛡️</span>
              <h4>No Active Audit Report</h4>
              <p style={{ maxWidth: '350px', fontSize: '13px', margin: 0 }}>Paste configs or browse a local workspace folder to analyze exposures instantly.</p>
            </div>
          )}

          {!scanning && results && (
            <div>
              <div style={{ borderBottom: '1px solid #333', paddingBottom: '10px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '13px', color: '#aaa' }}>Source: {results.source}</strong>
                <span style={{ padding: '3px 8px', borderRadius: '3px', fontWeight: 'bold', fontSize: '12px', background: results.detections.length > 0 ? '#ff4d4d' : '#00ff00', color: '#111' }}>
                  {results.detections.length > 0 ? `${results.detections.length} Exposure(s)` : "Clean"}
                </span>
              </div>

              {results.detections.length === 0 ? (
                <div style={{ background: 'rgba(0, 255, 0, 0.1)', border: '1px solid #00ff00', padding: '15px', borderRadius: '6px', color: '#00ff00', fontSize: '13px' }}>
                  ✓ Secure! No AWS, Google API keys, credit cards, or RSA private keys were found matching standard patterns.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '450px', overflowY: 'auto', paddingRight: '5px' }}>
                  {results.detections.map((det, idx) => (
                    <div key={idx} style={{ background: '#282c34', padding: '12px', borderRadius: '5px', border: '1px solid #ff4d4d' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #333', paddingBottom: '6px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#ff4d4d' }}>⚠️ {det.type}</span>
                        <span style={{ fontSize: '11px', color: '#888' }}>File: {det.file} (Line {det.line})</span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '5px' }}>Exposed Signature Fragment:</div>
                      <code style={{ background: '#111', padding: '3px 6px', borderRadius: '3px', color: '#ff4d4d', display: 'block', fontSize: '11px', wordBreak: 'break-all' }}>{det.matchedText}</code>

                      <div style={{ fontSize: '11px', color: '#888', marginTop: '8px' }}>Clean Redacted Code:</div>
                      <code style={{ background: '#111', padding: '3px 6px', borderRadius: '3px', color: '#00ff00', display: 'block', fontSize: '11px', wordBreak: 'break-all' }}>{det.redactedLine}</code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
