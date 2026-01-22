import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import DashboardHeader from './components/DashboardHeader';
import FinancialCharts from './components/FinancialCharts';
import NetworkActivity from './components/NetworkActivity';
import SystemHealth from './components/SystemHealth';
import Terminal from './components/Terminal';
import ChatInterface from './components/ChatInterface';
import SecurityMonitor from './components/SecurityMonitor'; // Keeping for logic if needed, or visual
import SecurityAlert from './components/SecurityAlert';
import ConfirmationModal from './components/ConfirmationModal';
import ProofOfAutonomy from './components/ProofOfAutonomy';
import HistoryModal from './components/HistoryModal';
import FailoverWidget from './components/FailoverWidget';
import ProtocolSidebar from './components/ProtocolSidebar';
import ProcessBar from './components/ProcessBar';
import './index.css';

function App() {
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("IDLE");
  const [balance, setBalance] = useState("0.9");
  const [lowBalanceWarning, setLowBalanceWarning] = useState(false);

  // Security State
  const [securityState, setSecurityState] = useState({
    identity: 'pending', policy: 'pending', whitelist: 'pending', solvency: 'pending'
  });

  // Execution State
  const [executionStep, setExecutionStep] = useState('idle');

  // Transaction History & Proofs
  const [transactionHistory, setTransactionHistory] = useState([]);
  const [selectedProof, setSelectedProof] = useState(null);
  const [showProof, setShowProof] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Modals
  const [alertData, setAlertData] = useState(null);
  const [confirmationData, setConfirmationData] = useState(null);

  useEffect(() => {
    const evtSource = new EventSource('/api/agent/stream');

    evtSource.onmessage = (event) => {
      if (!event.data) return;
      const parsed = JSON.parse(event.data);
      const { type, data } = parsed;

      if (['log', 'thought', 'tool_start', 'tool_end', 'response', 'error'].includes(type)) {
        setLogs(prev => [...prev, { type, data, timestamp: new Date().toISOString() }]);
      }

      // Handle Security Errors
      if (type === 'error' && (data.includes("SECURITY") || data.includes("POLICY") || data.includes("BLOCK"))) {
        setAlertData({ reason: data });
        setExecutionStep('idle');
        setStatus("BLOCKED");
      }

      // Handle Confirmation Request
      if (type === 'require_confirmation') {
        setConfirmationData(data);
        setStatus("WAITING FOR HUMAN");
      }

      if (type === 'status') setStatus(data);

      if (type === 'thought' && data.includes('Analyzing intent')) setExecutionStep('intent');
      if (type === 'security_update') setExecutionStep('security');
      if (type === 'tool_start' && data.name === 'send_payment') setExecutionStep('execution');

      if (type === 'security_update') {
        const { step, status } = data;
        setSecurityState(prev => ({ ...prev, [step]: status }));
      }

      if (type === 'transaction_success') {
        setExecutionStep('completed');
        // Add to history
        setTransactionHistory(prev => [data, ...prev]);
        // Show immediate proof
        setSelectedProof(data);
        setShowProof(true);
        fetchBalance();
      }

      if (logs.length > 100) setLogs(prev => prev.slice(1));
    };

    fetchBalance();
    const interval = setInterval(fetchBalance, 30000);

    return () => {
      evtSource.close();
      clearInterval(interval);
    };
  }, []);

  const fetchBalance = async () => {
    try {
      const res = await fetch('/api/treasury');
      const data = await res.json();
      setBalance(data.balance);
      setLowBalanceWarning(parseFloat(data.balance) < 1.0);
    } catch (e) {
      console.error("Balance sync failed");
    }
  };

  const handleRun = async (prompt) => {
    setSecurityState({ identity: 'pending', policy: 'pending', whitelist: 'pending', solvency: 'pending' });
    setExecutionStep('intent');
    setShowProof(false);
    setShowHistory(false);
    setAlertData(null);
    setConfirmationData(null);
    setStatus("BUSY");

    setLogs(prev => [...prev, { type: 'user', data: prompt, timestamp: new Date().toISOString() }]);
    await fetch('/api/agent/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
  };

  const handleConfirmTransaction = async (approved) => {
    if (!confirmationData) return;

    await fetch('/api/agent/confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: confirmationData.id, approved })
    });

    setConfirmationData(null);
    if (!approved) setStatus("CANCELLED");
  };

  const handleSelectFromHistory = (tx) => {
    setSelectedProof(tx);
    setShowHistory(false);
    setShowProof(true);
  };

  const togglePanicMode = async () => {
    // Determine new state (toggle)
    const newStatus = status === "BLOCKED" ? "IDLE" : "BLOCKED";
    setStatus(newStatus);

    // Call Backend
    const frozen = newStatus === "BLOCKED";
    if (frozen) {
      document.body.classList.add('lockdown-mode');
    } else {
      document.body.classList.remove('lockdown-mode');
    }

    try {
      await fetch('/api/freeze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frozen })
      });
    } catch (e) { console.error("Freeze failed", e); }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: '0', background: 'var(--root-bg)' }}>
      <div className="scan-overlay" />

      {/* Modals */}
      <FailoverWidget />
      {/* ProtocolSidebar moved to Command Panel */}
      <AnimatePresence>
        {confirmationData && (
          <ConfirmationModal
            key="confirmation"
            data={confirmationData}
            onConfirm={() => handleConfirmTransaction(true)}
            onCancel={() => handleConfirmTransaction(false)}
          />
        )}
        {alertData && <SecurityAlert key="alert" data={alertData} onClose={() => setAlertData(null)} />}
        {showProof && selectedProof && <ProofOfAutonomy key="proof" data={selectedProof} onClose={() => setShowProof(false)} />}
        {showHistory && <HistoryModal key="history" history={transactionHistory} onSelect={handleSelectFromHistory} onClose={() => setShowHistory(false)} />}
      </AnimatePresence>

      <DashboardHeader onToggleFreeze={togglePanicMode} />

      <main style={{
        flex: 1,
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gridTemplateRows: '280px 1fr',
        gap: '20px',
        overflow: 'hidden'
      }}>
        {/* TOP ROW: Analytics & Health */}
        <FinancialCharts />
        <NetworkActivity />
        <SystemHealth />

        {/* BOTTOM ROW: Execution & Communication */}
        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '20px', overflow: 'hidden' }}>

          {/* Security Protocols Area (New Left Panel) */}
          <div className="hud-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <ProtocolSidebar securityState={securityState} />
          </div>

          {/* Terminal / Logs Area */}
          <div className="hud-panel" style={{ flex: 1.5, display: 'flex', flexDirection: 'column' }}>
            <div className="hud-title">Execution Timeline</div>
            <ProcessBar step={executionStep} />
            <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
              <Terminal logs={logs} />
            </div>
          </div>

          {/* Chat / Control Area */}
          <div className="hud-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="hud-title">
              <span>Command Interface</span>
              <div style={{ flex: 1 }}></div>
              <button
                onClick={() => setShowHistory(true)}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--primary)',
                  color: 'var(--primary)',
                  fontSize: '0.7rem',
                  padding: '4px 8px',
                  marginRight: '10px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase'
                }}
              >
                History
              </button>
              <span style={{ color: status === 'BUSY' ? 'var(--warning)' : 'var(--success)' }}>
                {status}
              </span>
            </div>
            <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Visual Flair / Status Indicator */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: 0.5
                }}>
                  <div style={{
                    width: '2px', height: '40px', background: 'linear-gradient(to bottom, transparent, var(--primary))'
                  }} />
                  <div style={{
                    width: '60px', height: '1px', background: 'var(--primary)',
                    boxShadow: '0 0 10px var(--primary)'
                  }} />
                </div>
              </div>
              <ChatInterface onSend={handleRun} disabled={status === 'BUSY' || status.includes("CONNECT")} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
