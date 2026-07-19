import React, { useState } from 'react';

const PERMISSIONS_LIST = {
  highRisk: [
    { name: "android.permission.SEND_SMS", danger: "CRITICAL", desc: "Allows the app to send SMS messages without your knowledge. Can be abused to subscribe to premium rate services." },
    { name: "android.permission.READ_CONTACTS", danger: "HIGH", desc: "Allows the app to read all contacts stored on your device. Highly sought after by data miners and stalkerware." },
    { name: "android.permission.ACCESS_FINE_LOCATION", danger: "HIGH", desc: "Allows precision GPS location tracking. Can be abused to map user movements in real-time." },
    { name: "android.permission.RECORD_AUDIO", danger: "HIGH", desc: "Allows direct access to the microphone. Critical risk for unauthorized conversation wiretapping." },
    { name: "android.permission.CAMERA", danger: "HIGH", desc: "Allows capturing image and video streams. High potential for covert monitoring." },
    { name: "android.permission.SYSTEM_ALERT_WINDOW", danger: "CRITICAL", desc: "Allows overlaying windows over other apps. Frequently used by phishing scams to steal login credentials." }
  ],
  standard: [
    { name: "android.permission.INTERNET", danger: "NORMAL", desc: "Allows sending and receiving network data." },
    { name: "android.permission.ACCESS_NETWORK_STATE", danger: "NORMAL", desc: "Allows checking if Wi-Fi or cellular networks are active." },
    { name: "android.permission.VIBRATE", danger: "NORMAL", desc: "Allows triggering hardware haptic motors." }
  ]
};

const SAMPLE_SCENARIOS = {
  legit: {
    name: "StandardUtility_v2.1.apk",
    score: 95,
    status: "Secure",
    permissions: ["android.permission.INTERNET", "android.permission.ACCESS_NETWORK_STATE", "android.permission.VIBRATE"],
    secrets: [],
    scams: []
  },
  tracker: {
    name: "FreeWeatherClock_v9.apk",
    score: 45,
    status: "Warning",
    permissions: ["android.permission.INTERNET", "android.permission.ACCESS_FINE_LOCATION", "android.permission.READ_CONTACTS"],
    secrets: [
      { file: "res/values/strings.xml", type: "Google API Key", secret: "AIzaSyAzX_8109FvNlk41mS9_A" }
    ],
    scams: [
      { file: "assets/config.json", type: "Tracking Endpoint", info: "Found connection to third-party ad metrics: tracker-ads.xyz" }
    ]
  },
  malicious: {
    name: "Urgent_Security_Update_v5.apk",
    score: 10,
    status: "High Risk",
    permissions: ["android.permission.SEND_SMS", "android.permission.RECORD_AUDIO", "android.permission.SYSTEM_ALERT_WINDOW", "android.permission.INTERNET"],
    secrets: [
      { file: "smali/com/app/SecureActivity.smali", type: "AWS Secret Key", secret: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY" }
    ],
    scams: [
      { file: "res/layout/login_overlay.xml", type: "Phishing Template", info: "Overlays matching banking credentials entry forms found." },
      { file: "assets/messages.txt", type: "Phishing Text", info: "Urgent phishing keywords found: 'unusual activity', 'suspended', 'verify credentials'" }
    ]
  }
};

export default function MobileAnalyzer() {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepMsg, setStepMsg] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');
  const [report, setReport] = useState(null);

  const runAnalysis = (scenarioKey) => {
    setAnalyzing(true);
    setProgress(0);
    setReport(null);
    const data = SAMPLE_SCENARIOS[scenarioKey];
    setUploadedFile(data.name);

    const steps = [
      { p: 15, m: "Decompiling resources and assets using apktool..." },
      { p: 40, m: "Parsing AndroidManifest.xml for required permissions..." },
      { p: 70, m: "Scanning compiled smali code classes for hardcoded secrets and credentials..." },
      { p: 90, m: "Analyzing layout xml layouts and locale strings for phishing and scam keywords..." },
      { p: 100, m: "Finalizing risk matrix analysis..." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProgress(steps[currentStep].p);
        setStepMsg(steps[currentStep].m);
        currentStep++;
      } else {
        clearInterval(interval);
        setAnalyzing(false);
        setReport(data);
        setActiveTab('summary');
      }
    }, 700);
  };

  const handleCustomUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Simulate analysis of custom APK as suspicious
      runAnalysis('tracker');
    }
  };

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>

      <div style={{ borderBottom: '2px solid #61dafb', paddingBottom: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#61dafb' }}>📱 Mobile App Static Analyzer (APK)</h2>
        <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Examine Android packages for security hazards. Audit application manifest rules, scan decompiled assets for embedded credentials, and review text elements for phishing cues.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '25px' }}>

        {/* LEFT COMPONENT: UPLOAD & SELECTION */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#fff' }}>Target APK Source</h3>

          {/* Drag and Drop Zone */}
          <div style={{ border: '2px dashed #444', borderRadius: '8px', padding: '25px', textAlign: 'center', background: '#282c34', cursor: 'pointer', marginBottom: '20px', transition: '0.3s' }}>
            <span style={{ fontSize: '30px', display: 'block', marginBottom: '10px' }}>📦</span>
            <span style={{ fontSize: '13px', color: '#aaa', display: 'block', marginBottom: '10px' }}>Select or drag APK package here</span>
            <input
              type="file"
              accept=".apk"
              onChange={handleCustomUpload}
              style={{ display: 'none' }}
              id="apk-upload-input"
            />
            <label htmlFor="apk-upload-input" style={{ background: '#61dafb', color: '#111', fontWeight: 'bold', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}>Browse Local APK</label>
          </div>

          <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#888' }}>Or load standard scenarios:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={() => runAnalysis('legit')} style={{ padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: '#00ff00', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>
              ✓ Scenario A: Legitimate Utility App
            </button>
            <button onClick={() => runAnalysis('tracker')} style={{ padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: '#ffb900', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>
              ⚠️ Scenario B: Suspicious Tracking Utility
            </button>
            <button onClick={() => runAnalysis('malicious')} style={{ padding: '10px', background: '#282c34', border: '1px solid #444', borderRadius: '5px', color: '#ff4d4d', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>
              🚨 Scenario C: Phishing / Overlays Malware
            </button>
          </div>
        </div>

        {/* RIGHT COMPONENT: RESULTS AND ANIMATION */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333', minHeight: '400px' }}>

          {analyzing && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
              <h3 style={{ textAlign: 'center', color: '#61dafb', margin: '0 0 20px 0' }}>Statically Decompiling & Analyzing APK</h3>

              <div style={{ background: '#282c34', borderRadius: '10px', height: '15px', width: '100%', overflow: 'hidden', border: '1px solid #444', marginBottom: '15px' }}>
                <div style={{ background: '#61dafb', height: '100%', width: `${progress}%`, transition: 'width 0.4s ease-in-out' }} />
              </div>

              <div style={{ textAlign: 'center', fontFamily: 'monospace', color: '#00ff00', fontSize: '13px' }}>
                {stepMsg} ({progress}%)
              </div>
            </div>
          )}

          {!analyzing && !report && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#666', textAlign: 'center' }}>
              <span style={{ fontSize: '48px', marginBottom: '15px' }}>🕵️</span>
              <h3>No App Analyzed Yet</h3>
              <p style={{ maxWidth: '350px', fontSize: '13px', margin: 0 }}>Select one of our scenario APK files or upload a mock Android app package on the left to review decompiled static checks.</p>
            </div>
          )}

          {!analyzing && report && (
            <div>
              <div style={{ borderBottom: '1px solid #333', paddingBottom: '10px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#fff' }}>{report.name}</h3>
                  <small style={{ color: '#888' }}>Decompiled report generated via Static Heuristics</small>
                </div>
                <div style={{ padding: '4px 10px', borderRadius: '4px', fontWeight: 'bold', background: report.status === 'Secure' ? '#00ff00' : report.status === 'Warning' ? '#ffb900' : '#ff4d4d', color: '#111', fontSize: '13px' }}>
                  {report.status}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '5px', borderBottom: '1px solid #333', marginBottom: '15px' }}>
                <button onClick={() => setActiveTab('summary')} style={{ background: activeTab === 'summary' ? '#333' : 'none', border: 'none', color: activeTab === 'summary' ? '#61dafb' : '#aaa', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>Summary</button>
                <button onClick={() => setActiveTab('permissions')} style={{ background: activeTab === 'permissions' ? '#333' : 'none', border: 'none', color: activeTab === 'permissions' ? '#61dafb' : '#aaa', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>Permissions</button>
                <button onClick={() => setActiveTab('secrets')} style={{ background: activeTab === 'secrets' ? '#333' : 'none', border: 'none', color: activeTab === 'secrets' ? '#61dafb' : '#aaa', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>Secrets ({report.secrets.length})</button>
                <button onClick={() => setActiveTab('scams')} style={{ background: activeTab === 'scams' ? '#333' : 'none', border: 'none', color: activeTab === 'scams' ? '#61dafb' : '#aaa', padding: '8px 12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>Phishing Indicators ({report.scams.length})</button>
              </div>

              {/* Tab views */}
              {activeTab === 'summary' && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '15px', background: '#282c34', padding: '15px', borderRadius: '8px', border: '1px solid #444', marginBottom: '15px' }}>
                    <div style={{ textAlign: 'center', borderRight: '1px solid #444', paddingRight: '15px' }}>
                      <span style={{ fontSize: '12px', color: '#888' }}>Safety Rating</span>
                      <div style={{ fontSize: '32px', fontWeight: 'bold', color: report.score > 70 ? '#00ff00' : report.score >= 40 ? '#ffb900' : '#ff4d4d', marginTop: '5px' }}>
                        {report.score}/100
                      </div>
                    </div>
                    <div>
                      <h4 style={{ margin: '0 0 5px 0' }}>Static Vulnerability Analysis</h4>
                      <p style={{ margin: 0, fontSize: '13px', color: '#aaa', lineHeight: '1.4' }}>
                        {report.status === "Secure" && "This app displays low security privileges. No hardcoded configuration values or fishing indicators are present in binary layouts."}
                        {report.status === "Warning" && "Suspicious background configurations identified. The app requests sensitive tracking metrics and exposes generic API credentials."}
                        {report.status === "High Risk" && "CRITICAL: Decompiled package requests high risk system privileges (such as Overlay windows or direct SMS handling). Contains high-risk secrets and banking phishing string keywords!"}
                      </p>
                    </div>
                  </div>

                  <h4 style={{ fontSize: '14px', color: '#fff', margin: '0 0 8px 0' }}>Heuristic Overview:</h4>
                  <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '13px', color: '#ccc', lineHeight: '1.6' }}>
                    <li>Permissions requested: {report.permissions.length}</li>
                    <li>Embedded configuration keys: {report.secrets.length > 0 ? "⚠️ Key Found" : "✓ None"}</li>
                    <li>Malicious domain matches: {report.scams.length > 0 ? "⚠️ Detected" : "✓ None"}</li>
                  </ul>
                </div>
              )}

              {activeTab === 'permissions' && (
                <div>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#888' }}>Required Package Permissions</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {report.permissions.map(permName => {
                      const highRisk = PERMISSIONS_LIST.highRisk.find(p => p.name === permName);
                      const isHigh = !!highRisk;
                      const detail = isHigh ? highRisk : PERMISSIONS_LIST.standard.find(p => p.name === permName) || { name: permName, danger: "NORMAL", desc: "Standard app privileges." };

                      return (
                        <div key={permName} style={{ background: '#282c34', padding: '10px 15px', borderRadius: '5px', borderLeft: `4px solid ${detail.danger === 'CRITICAL' ? '#ff4d4d' : detail.danger === 'HIGH' ? '#ffb900' : '#00ff00'}` }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong style={{ fontSize: '13px', fontFamily: 'monospace' }}>{permName}</strong>
                            <span style={{ fontSize: '10px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '3px', background: '#1c1e22', color: detail.danger === 'CRITICAL' || detail.danger === 'HIGH' ? '#ff4d4d' : '#888' }}>
                              {detail.danger}
                            </span>
                          </div>
                          <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#aaa' }}>{detail.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'secrets' && (
                <div>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#888' }}>Hardcoded Security Tokens Scan</h4>
                  {report.secrets.length === 0 ? (
                    <p style={{ color: '#00ff00', fontSize: '13px' }}>✓ No hardcoded private keys or access tokens found in SMALI assets.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {report.secrets.map((sec, idx) => (
                        <div key={idx} style={{ background: '#282c34', padding: '12px', borderRadius: '5px', border: '1px solid #ffb900' }}>
                          <span style={{ fontSize: '11px', color: '#ffb900', fontWeight: 'bold' }}>[FILE: {sec.file}]</span>
                          <div style={{ fontSize: '13px', margin: '5px 0' }}>Type: <strong>{sec.type}</strong></div>
                          <code style={{ background: '#111', padding: '3px 6px', borderRadius: '3px', fontSize: '12px', wordBreak: 'break-all', display: 'block', color: '#ff4d4d' }}>{sec.secret}</code>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'scams' && (
                <div>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#888' }}>Deceptive Activity Indicators</h4>
                  {report.scams.length === 0 ? (
                    <p style={{ color: '#00ff00', fontSize: '13px' }}>✓ No suspicious tracker domains or bank overlays discovered.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {report.scams.map((scam, idx) => (
                        <div key={idx} style={{ background: '#282c34', padding: '12px', borderRadius: '5px', border: '1px solid #ff4d4d' }}>
                          <span style={{ fontSize: '11px', color: '#ff4d4d', fontWeight: 'bold' }}>[FILE: {scam.file}]</span>
                          <div style={{ fontSize: '13px', margin: '5px 0' }}>Trigger Type: <strong>{scam.type}</strong></div>
                          <div style={{ fontSize: '13px', color: '#eee' }}>{scam.info}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
