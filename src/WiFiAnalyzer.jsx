import React, { useState, useEffect, useRef } from 'react';

const MOCK_WIFI_NETWORKS = [
  { ssid: "Enterprise_Sec_Secure", signal: 94, dbm: -41, channel: 6, band: "2.4 GHz", security: "WPA3 Enterprise" },
  { ssid: "HomeNetwork_Guest", signal: 82, dbm: -52, channel: 11, band: "2.4 GHz", security: "WPA2 Personal" },
  { ssid: "CoffeeShop_Free_Wifi", signal: 45, dbm: -75, channel: 1, band: "2.4 GHz", security: "Open (Unsecured)" },
  { ssid: "SmartTV_Direct_4G", signal: 60, dbm: -67, channel: 36, band: "5 GHz", security: "WPA2" },
  { ssid: "Neighbor_Comcast_Bridge", signal: 35, dbm: -80, channel: 11, band: "2.4 GHz", security: "WPA2" },
  { ssid: "Netgear_HighSpeed_5G", signal: 88, dbm: -48, channel: 149, band: "5 GHz", security: "WPA3" }
];

export default function WiFiAnalyzer() {
  const [scanning, setScanning] = useState(false);
  const [networks, setNetworks] = useState(MOCK_WIFI_NETWORKS);
  const [selectedTab, setSelectedTab] = useState('networks');

  // Signal monitor state
  const [monitoring, setMonitoring] = useState(false);
  const [currentSignal, setCurrentSignal] = useState(88);
  const [signalHistory, setSignalHistory] = useState([85, 88, 86, 89, 87, 88]);
  const monitorIntervalId = useRef(null);

  const triggerScan = () => {
    setScanning(true);
    setTimeout(() => {
      // Slightly randomize signal values on rescanning for high-fidelity realism
      const randomized = MOCK_WIFI_NETWORKS.map(net => {
        const delta = Math.floor((Math.random() - 0.5) * 8);
        const newSig = Math.max(15, Math.min(100, net.signal + delta));
        return {
          ...net,
          signal: newSig,
          dbm: newSig - 100
        };
      });
      setNetworks(randomized);
      setScanning(false);
    }, 900);
  };

  const startMonitor = () => {
    setMonitoring(true);
    monitorIntervalId.current = setInterval(() => {
      setCurrentSignal(prev => {
        const delta = Math.floor((Math.random() - 0.5) * 6);
        const nextSig = Math.max(40, Math.min(100, prev + delta));
        setSignalHistory(hist => [...hist.slice(1), nextSig]);
        return nextSig;
      });
    }, 1500);
  };

  const stopMonitor = () => {
    setMonitoring(false);
    if (monitorIntervalId.current) {
      clearInterval(monitorIntervalId.current);
      monitorIntervalId.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (monitorIntervalId.current) clearInterval(monitorIntervalId.current);
    };
  }, []);

  // Compute channel density for 2.4 GHz channels
  const channelsCount = {};
  networks.forEach(n => {
    if (n.band === "2.4 GHz") {
      channelsCount[n.channel] = (channelsCount[n.channel] || 0) + 1;
    }
  });

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>

      <div style={{ borderBottom: '2px solid #61dafb', paddingBottom: '15px', marginBottom: '25px' }}>
        <h2 style={{ margin: 0, color: '#61dafb' }}>📡 Wi-Fi Environment & Channel Congestion Analyzer</h2>
        <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Audit wireless environments. Track nearby access points, evaluate band congestion curves, and monitor real-time connection telemetry.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '25px' }}>

        {/* LEFT COLUMN: NAVIGATION & MONITORS */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '15px', color: '#fff' }}>Diagnostic Dashboard</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <button
              onClick={() => setSelectedTab('networks')}
              style={{ padding: '10px 15px', background: selectedTab === 'networks' ? '#61dafb' : '#282c34', color: selectedTab === 'networks' ? '#111' : '#fff', border: '1px solid #444', borderRadius: '5px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}
            >
              📶 Airspace Scan ({networks.length} APs)
            </button>

            <button
              onClick={() => setSelectedTab('channels')}
              style={{ padding: '10px 15px', background: selectedTab === 'channels' ? '#61dafb' : '#282c34', color: selectedTab === 'channels' ? '#111' : '#fff', border: '1px solid #444', borderRadius: '5px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}
            >
              📊 Channel Congestion Graph
            </button>

            <button
              onClick={() => setSelectedTab('monitor')}
              style={{ padding: '10px 15px', background: selectedTab === 'monitor' ? '#61dafb' : '#282c34', color: selectedTab === 'monitor' ? '#111' : '#fff', border: '1px solid #444', borderRadius: '5px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}
            >
              📈 Active Connection Telemetry
            </button>
          </div>

          <button
            onClick={triggerScan}
            disabled={scanning}
            style={{ width: '100%', padding: '12px', background: '#00ff00', color: '#111', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' }}
          >
            {scanning ? 'Broadcasting Probe Requests...' : '⚡ Scan Nearby Airspace'}
          </button>
        </div>

        {/* RIGHT COLUMN: MAIN RESULTS */}
        <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333', minHeight: '400px' }}>

          {scanning && (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '80px 0' }}>
              <span style={{ fontSize: '48px', display: 'block', animation: 'spin 2s linear infinite', marginBottom: '20px' }}>🧭</span>
              <strong style={{ color: '#61dafb' }}>Simulating nmcli / iw airspace capture...</strong>
            </div>
          )}

          {!scanning && selectedTab === 'networks' && (
            <div>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#61dafb' }}>Available Networks Scan Results</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {networks.map((net, idx) => (
                  <div key={idx} style={{ background: '#282c34', padding: '12px 15px', borderRadius: '6px', border: '1px solid #444', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '14px' }}>{net.ssid}</strong>
                        <span style={{ fontSize: '11px', background: '#1c1e22', padding: '1px 6px', borderRadius: '3px', color: '#aaa' }}>{net.band}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>
                        Channel: <strong>{net.channel}</strong> | Protocol: <span style={{ color: net.security.includes('Open') ? '#ff4d4d' : '#00ff00' }}>{net.security}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '15px', fontWeight: 'bold', color: net.signal > 75 ? '#00ff00' : net.signal > 50 ? '#ffb900' : '#ff4d4d' }}>{net.signal}%</span>
                      <div style={{ fontSize: '11px', color: '#888' }}>{net.dbm} dBm</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!scanning && selectedTab === 'channels' && (
            <div>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#61dafb' }}>2.4 GHz Band Channel Interference</h3>
              <p style={{ color: '#aaa', fontSize: '13px', margin: '0 0 20px 0' }}>Standard 2.4 GHz operates on overlapping channels. Only channels 1, 6, and 11 offer clean isolation. High AP concentration on a single channel degrades network speeds.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(channel => {
                  const count = channelsCount[channel] || 0;
                  const isCleanChannel = [1, 6, 11].includes(channel);
                  return (
                    <div key={channel} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{ width: '80px', fontFamily: 'monospace', fontSize: '13px', color: isCleanChannel ? '#00ff00' : '#888' }}>
                        CH {channel} {isCleanChannel && "⭐"}
                      </span>
                      <div style={{ flex: 1, background: '#282c34', height: '12px', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ background: count > 1 ? '#ff4d4d' : count === 1 ? '#ffb900' : '#61dafb', height: '100%', width: `${count * 30}%`, transition: 'width 0.3s' }} />
                      </div>
                      <span style={{ fontSize: '12px', width: '40px', textAlign: 'right', color: count > 0 ? '#fff' : '#666' }}>{count} AP</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {!scanning && selectedTab === 'monitor' && (
            <div>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', color: '#61dafb' }}>Live Signal Tracking Telemetry</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', background: '#282c34', padding: '15px', borderRadius: '8px', border: '1px solid #444', marginBottom: '20px' }}>
                <div style={{ textAlign: 'center', borderRight: '1px solid #444' }}>
                  <span style={{ fontSize: '12px', color: '#888' }}>Current Quality</span>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#00ff00', marginTop: '5px' }}>{currentSignal}%</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#888' }}>Calculated RSSI</span>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#00ff00', marginTop: '5px' }}>{currentSignal - 100} dBm</div>
                </div>
              </div>

              {/* Graphical History of Signal Strength */}
              <div style={{ background: '#111', border: '1px solid #333', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <span style={{ fontSize: '11px', color: '#888', display: 'block', marginBottom: '10px' }}>ROLLING SIGNAL GRAPH (LAST 6 SAMPLE INTERVALS)</span>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '100px', paddingTop: '10px' }}>
                  {signalHistory.map((val, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30px' }}>
                      <span style={{ fontSize: '10px', color: '#00ff00', marginBottom: '4px' }}>{val}%</span>
                      <div style={{ background: '#00ff00', width: '100%', height: `${val}px`, borderRadius: '3px 3px 0 0' }} />
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                {!monitoring ? (
                  <button onClick={startMonitor} style={{ flex: 1, padding: '10px', background: '#61dafb', color: '#111', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    🟢 Start Live Monitoring
                  </button>
                ) : (
                  <button onClick={stopMonitor} style={{ flex: 1, padding: '10px', background: '#ff4d4d', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    🔴 Pause Diagnostics
                  </button>
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
