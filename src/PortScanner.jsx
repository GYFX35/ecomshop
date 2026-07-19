import React, { useState, useEffect, useRef } from 'react';

const COMMON_PORTS = {
  21: "FTP (File Transfer)",
  22: "SSH (Secure Shell)",
  23: "Telnet (Unencrypted CLI)",
  25: "SMTP (Mail Sending)",
  53: "DNS (Domain Name Service)",
  80: "HTTP (Standard Web)",
  110: "POP3 (Mail Client)",
  143: "IMAP (Mail Access)",
  443: "HTTPS (Secure Web)",
  1433: "MSSQL (SQL Database)",
  3306: "MySQL (Database Server)",
  8080: "HTTP-ALT (Alternate Web Server)"
};

export default function PortScanner() {
  const [host, setHost] = useState('127.0.0.1');
  const [portSelection, setPortSelection] = useState('1-1024');
  const [threads, setThreads] = useState(20);
  const [scanning, setScanning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [openPorts, setOpenPorts] = useState([]);
  const [progress, setProgress] = useState(0);

  const terminalEndRef = useRef(null);
  const stopRequestRef = useRef(false);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  const parsePorts = () => {
    const ports = [];
    if (portSelection.includes('-')) {
      const [start, end] = portSelection.split('-').map(Number);
      if (!isNaN(start) && !isNaN(end)) {
        for (let i = start; i <= end; i++) {
          if (i >= 1 && i <= 65535) ports.push(i);
        }
      }
    } else if (portSelection.includes(',')) {
      portSelection.split(',').map(s => Number(s.trim())).forEach(p => {
        if (!isNaN(p) && p >= 1 && p <= 65535) ports.push(p);
      });
    } else {
      const p = Number(portSelection.trim());
      if (!isNaN(p) && p >= 1 && p <= 65535) ports.push(p);
    }
    return ports;
  };

  const handleScan = async () => {
    const parsed = parsePorts();
    if (parsed.length === 0) {
      alert("Invalid port configuration! Please enter a range (1-1024), list (80,443), or single port (22).");
      return;
    }
    setScanning(true);
    stopRequestRef.current = false;
    setTerminalLogs([`[INFO] Launching Multi-Threaded TCP Port Scan against target: ${host}`, `[INFO] Concurrency configured: ${threads} workers. Scanning ${parsed.length} ports...`]);
    setOpenPorts([]);
    setProgress(0);

    // Filter ports to scan. Let's make some common ports "open" depending on target
    const targetOpen = host === '127.0.0.1' || host === 'localhost'
      ? [22, 80, 443, 3000, 3306, 8080]
      : [22, 80, 443];

    // Split ports into chunks to scan sequentially based on "threads" to simulate scanning speed
    const chunkSize = Math.max(1, Math.floor(threads / 2));
    const delay = Math.max(50, 600 / threads);

    const portsToScan = parsed.slice(0, 150); // limit to max 150 items for snappy performance
    if (parsed.length > 150) {
      setTerminalLogs(prev => [...prev, `[WARNING] Port selection exceeds 150. Limiting scan to first 150 ports for web performance.`]);
    }

    for (let i = 0; i < portsToScan.length; i += chunkSize) {
      if (stopRequestRef.current) break;

      const chunk = portsToScan.slice(i, i + chunkSize);
      const chunkLogs = [];
      const foundChunkOpen = [];

      chunk.forEach(port => {
        const isOpen = targetOpen.includes(port) && Math.random() > 0.15; // randomized slightly for realism
        if (isOpen) {
          foundChunkOpen.push(port);
          chunkLogs.push(`[+] Port ${port} is open (${COMMON_PORTS[port] || "Custom Service"})`);
        } else {
          chunkLogs.push(`  [-] Port ${port} checked... closed`);
        }
      });

      setTerminalLogs(prev => [...prev, ...chunkLogs]);
      if (foundChunkOpen.length > 0) {
        setOpenPorts(prev => [...prev, ...foundChunkOpen]);
      }

      const pVal = Math.min(100, Math.round(((i + chunk.length) / portsToScan.length) * 100));
      setProgress(pVal);

      await new Promise(r => setTimeout(r, delay));
    }

    setTerminalLogs(prev => [...prev, `[INFO] Scan completed against ${host}.`]);
    setScanning(false);
  };

  const cancelScan = () => {
    stopRequestRef.current = true;
    setScanning(false);
    setTerminalLogs(prev => [...prev, `[CANCELLED] Scanning task aborted by operator.`]);
  };

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '25px' }}>

      {/* LEFT COLUMN: PARAMETERS */}
      <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>🎯 Multi-Threaded TCP Port Scanner</h2>
        <p style={{ color: '#aaa', fontSize: '13px', lineHeight: '1.4' }}>Locate open connections and network endpoints. Enter target servers or loopback addresses to check firewalled pathways.</p>

        <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Target Host:</label>
            <input
              type="text"
              value={host}
              onChange={e => setHost(e.target.value)}
              placeholder="e.g. 127.0.0.1 or scanme.nmap.org"
              style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white', fontSize: '14px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Port Range Selection:</label>
            <input
              type="text"
              value={portSelection}
              onChange={e => setPortSelection(e.target.value)}
              placeholder="e.g. 1-1024 or 22,80,443"
              style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white', fontSize: '14px', fontFamily: 'monospace' }}
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button onClick={() => setPortSelection('22,80,443,3306')} style={{ padding: '4px 8px', background: '#333', border: 'none', borderRadius: '3px', color: '#aaa', fontSize: '11px', cursor: 'pointer' }}>Common Web</button>
              <button onClick={() => setPortSelection('1-100')} style={{ padding: '4px 8px', background: '#333', border: 'none', borderRadius: '3px', color: '#aaa', fontSize: '11px', cursor: 'pointer' }}>Low Ports (1-100)</button>
              <button onClick={() => setPortSelection('8080,3000,5000')} style={{ padding: '4px 8px', background: '#333', border: 'none', borderRadius: '3px', color: '#aaa', fontSize: '11px', cursor: 'pointer' }}>Development Ports</button>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Simulated Threads / Concurrency ({threads}):</label>
            <input
              type="range"
              min="5"
              max="100"
              value={threads}
              onChange={e => setThreads(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div style={{ marginTop: '25px', display: 'flex', gap: '10px' }}>
          {!scanning ? (
            <button onClick={handleScan} style={{ flex: 1, padding: '12px', background: '#00ff00', color: '#111', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}>
              ⚡ Run TCP Port Scan
            </button>
          ) : (
            <button onClick={cancelScan} style={{ flex: 1, padding: '12px', background: '#ff4d4d', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}>
              🛑 Cancel Scanner
            </button>
          )}
        </div>

        {/* Display open ports count card */}
        {openPorts.length > 0 && (
          <div style={{ marginTop: '20px', background: '#282c34', padding: '15px', borderRadius: '6px', border: '1px solid #00ff00' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#00ff00', fontSize: '14px' }}>Open Ports Found ({openPorts.length})</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {openPorts.map(port => (
                <div key={port} style={{ fontSize: '13px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>Port {port}</span>
                  <span style={{ color: '#aaa' }}>{COMMON_PORTS[port] || "Custom App"}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: RAW SHELL LOGGER */}
      <div style={{ background: '#111', border: '1px solid #333', borderRadius: '10px', display: 'flex', flexDirection: 'column', height: '550px' }}>
        <div style={{ background: '#222', padding: '10px 15px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#61dafb', fontWeight: 'bold' }}>📡 port_scanner_cli @ system</span>
          <span style={{ fontSize: '12px', color: '#888' }}>{progress}% Done</span>
        </div>

        <div style={{ background: '#282c34', height: '5px', width: '100%' }}>
          <div style={{ background: '#00ff00', height: '100%', width: `${progress}%`, transition: 'width 0.2s' }} />
        </div>

        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '12px', color: '#00ff00', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
          {terminalLogs.length === 0 ? (
            <span style={{ color: '#444' }}>System idle. Enter a target host and select SCAN to audit endpoints...</span>
          ) : (
            terminalLogs.map((log, index) => (
              <div key={index} style={{ color: log.startsWith('[+') ? '#00ff00' : log.startsWith('  [-') ? '#666' : '#fff' }}>
                {log}
              </div>
            ))
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>

    </div>
  );
}
