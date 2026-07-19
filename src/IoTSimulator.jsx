import React, { useState, useEffect, useRef } from 'react';

export default function IoTSimulator() {
  const [profiles, setProfiles] = useState([
    { id: "device_01", sensors: { temperature: true, humidity: true, gps: false, status: true, counter: true } },
    { id: "device_02", sensors: { temperature: false, humidity: false, gps: true, status: false, counter: true } }
  ]);
  const [newId, setNewId] = useState('');
  const [intervalSec, setIntervalSec] = useState(3);
  const [numMessages, setNumMessages] = useState(10);
  const [outputType, setOutputType] = useState('console');
  const [httpUrl, setHttpUrl] = useState('http://localhost:8080/api/data');

  const [isRunning, setIsRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([]);

  // Counters and GPS states for stateful simulation
  const deviceStatesRef = useRef({});
  const intervalIdRef = useRef(null);
  const logsEndRef = useRef(null);

  // Auto-scroll logs
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLogs]);

  // Generate unique ID helper
  const addProfile = () => {
    const id = newId.trim() || `device_${Math.floor(Math.random() * 1000)}`;
    if (profiles.some(p => p.id === id)) {
      alert("Device ID already exists!");
      return;
    }
    setProfiles([...profiles, {
      id,
      sensors: { temperature: true, humidity: true, gps: false, status: false, counter: true }
    }]);
    setNewId('');
  };

  const removeProfile = (id) => {
    setProfiles(profiles.filter(p => p.id !== id));
  };

  const toggleSensor = (profileId, sensorKey) => {
    setProfiles(profiles.map(p => {
      if (p.id === profileId) {
        return {
          ...p,
          sensors: { ...p.sensors, [sensorKey]: !p.sensors[sensorKey] }
        };
      }
      return p;
    }));
  };

  const startSimulation = () => {
    if (profiles.length === 0) {
      alert("Please define at least one device profile!");
      return;
    }
    setIsRunning(true);
    setTerminalLogs([`[INFO] Starting Generic IoT Simulation (Interval: ${intervalSec}s, Batches: ${numMessages === 0 ? 'Infinite' : numMessages})`]);

    // Initialize stateful devices (counters starting at 0, base coordinates for GPS)
    const initialStates = {};
    profiles.forEach(p => {
      initialStates[p.id] = {
        counter: 0,
        gps: {
          latitude: 34.0522 + (Math.random() - 0.5) * 0.1,
          longitude: -118.2437 + (Math.random() - 0.5) * 0.1
        }
      };
    });
    deviceStatesRef.current = initialStates;

    let batchCount = 0;

    const generateBatch = () => {
      batchCount++;
      const timestamp = new Date().toISOString();
      const logsToAppend = [];

      profiles.forEach(p => {
        const payload = {
          deviceId: p.id,
          timestamp
        };

        const state = deviceStatesRef.current[p.id];

        if (p.sensors.temperature) {
          payload.temperature_celsius = parseFloat((-10.0 + Math.random() * 50.0).toFixed(1));
        }
        if (p.sensors.humidity) {
          payload.humidity_percent = parseFloat((20.0 + Math.random() * 60.0).toFixed(1));
        }
        if (p.sensors.gps) {
          // GPS Random walk
          state.gps.latitude += (Math.random() - 0.5) * 0.005;
          state.gps.longitude += (Math.random() - 0.5) * 0.005;
          payload.location = {
            latitude: parseFloat(state.gps.latitude.toFixed(6)),
            longitude: parseFloat(state.gps.longitude.toFixed(6))
          };
        }
        if (p.sensors.status) {
          payload.active_status = Math.random() > 0.4;
        }
        if (p.sensors.counter) {
          state.counter += 1;
          payload.event_count = state.counter;
        }

        // Output destination formatting
        if (outputType === 'console') {
          logsToAppend.push(`[${timestamp}] [CONSOLE OUT] Device: ${p.id}\n${JSON.stringify(payload, null, 2)}`);
        } else {
          logsToAppend.push(`[${timestamp}] [HTTP POST to ${httpUrl}]\nPAYLOAD:\n${JSON.stringify(payload, null, 2)}\nRESPONSE: Status 200 OK (Simulated Connection)`);
        }
      });

      setTerminalLogs(prev => [...prev, ...logsToAppend]);

      if (numMessages > 0 && batchCount >= numMessages) {
        stopSimulation();
        setTerminalLogs(prev => [...prev, `[INFO] Simulation completed successfully after ${batchCount} batches.`]);
      }
    };

    // Run first batch immediately
    generateBatch();

    const intervalId = setInterval(generateBatch, intervalSec * 1000);
    intervalIdRef.current = intervalId;
  };

  const stopSimulation = () => {
    setIsRunning(false);
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (intervalIdRef.current) clearInterval(intervalIdRef.current);
    };
  }, []);

  return (
    <div style={{ color: 'white', textAlign: 'left', padding: '20px', maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '25px' }}>

      {/* LEFT COLUMN: CONTROLS */}
      <div style={{ background: '#1c1e22', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#61dafb' }}>📟 Generic IoT Data Simulator</h2>
        <p style={{ color: '#aaa', fontSize: '13px', lineHeight: '1.4' }}>Simulate stateful IoT sensors (Temperature, GPS Random Walk, Counter logs) and verify console structures or test mock HTTP API POST endpoints.</p>

        {/* Profile Configuration */}
        <div style={{ marginTop: '20px', borderTop: '1px solid #444', paddingTop: '15px' }}>
          <h3 style={{ fontSize: '15px', color: '#fff', margin: '0 0 10px 0' }}>Configure Device Profiles</h3>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input
              type="text"
              value={newId}
              onChange={e => setNewId(e.target.value)}
              placeholder="e.g. thermostat_01"
              style={{ flex: 1, padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white' }}
            />
            <button onClick={addProfile} style={{ background: '#61dafb', border: 'none', color: '#111', fontWeight: 'bold', padding: '0 15px', borderRadius: '4px', cursor: 'pointer' }}>+ Add</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '200px', overflowY: 'auto', marginBottom: '15px', paddingRight: '5px' }}>
            {profiles.map(p => (
              <div key={p.id} style={{ background: '#282c34', padding: '10px', borderRadius: '6px', border: '1px solid #444', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '13px', color: '#61dafb' }}>{p.id}</strong>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '5px', flexWrap: 'wrap' }}>
                    {Object.keys(p.sensors).map(sensorKey => (
                      <label key={sensorKey} style={{ fontSize: '11px', color: p.sensors[sensorKey] ? '#00ff00' : '#888', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <input
                          type="checkbox"
                          checked={p.sensors[sensorKey]}
                          onChange={() => toggleSensor(p.id, sensorKey)}
                          style={{ margin: 0 }}
                        />
                        {sensorKey}
                      </label>
                    ))}
                  </div>
                </div>
                <button onClick={() => removeProfile(p.id)} style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '12px' }}>Remove</button>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div style={{ marginTop: '15px', borderTop: '1px solid #444', paddingTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Simulate Interval (seconds):</label>
            <input
              type="number"
              min="1"
              max="60"
              value={intervalSec}
              onChange={e => setIntervalSec(Number(e.target.value))}
              style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Number of Batches (0 for Infinite):</label>
            <input
              type="number"
              min="0"
              value={numMessages}
              onChange={e => setNumMessages(Number(e.target.value))}
              style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Output Publisher:</label>
            <select
              value={outputType}
              onChange={e => setOutputType(e.target.value)}
              style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white' }}
            >
              <option value="console">Console Stream (UI Logs)</option>
              <option value="http">HTTP POST Payload (Simulated REST API)</option>
            </select>
          </div>

          {outputType === 'http' && (
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px' }}>Target API URL:</label>
              <input
                type="text"
                value={httpUrl}
                onChange={e => setHttpUrl(e.target.value)}
                style={{ width: '100%', padding: '8px', background: '#282c34', border: '1px solid #444', borderRadius: '4px', color: 'white' }}
              />
            </div>
          )}
        </div>

        <div style={{ marginTop: '20px' }}>
          {!isRunning ? (
            <button onClick={startSimulation} style={{ width: '100%', padding: '12px', background: '#00ff00', color: '#111', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}>
              ⚡ Start Simulation
            </button>
          ) : (
            <button onClick={stopSimulation} style={{ width: '100%', padding: '12px', background: '#ff4d4d', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}>
              🛑 Stop Simulation
            </button>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: TERMINAL CONSOLE */}
      <div style={{ background: '#111', border: '1px solid #333', borderRadius: '10px', display: 'flex', flexDirection: 'column', height: '600px' }}>
        <div style={{ background: '#222', padding: '10px 15px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#61dafb', fontWeight: 'bold' }}>📡 iot_simulator_shell @ system</span>
          <button onClick={() => setTerminalLogs([])} style={{ background: '#333', border: 'none', color: '#aaa', fontSize: '11px', padding: '3px 8px', borderRadius: '3px', cursor: 'pointer' }}>Clear</button>
        </div>

        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '13px', color: '#00ff00', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
          {terminalLogs.length === 0 ? (
            <span style={{ color: '#444' }}>System idle. Ready to initiate IoT simulation stream...</span>
          ) : (
            terminalLogs.map((log, index) => (
              <div key={index} style={{ borderBottom: '1px solid #1a1a1a', paddingBottom: '10px', marginBottom: '10px' }}>
                {log}
              </div>
            ))
          )}
          <div ref={logsEndRef} />
        </div>
      </div>

    </div>
  );
}
