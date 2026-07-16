import React, { useState, useEffect, useRef } from 'react';
import { Clock, AlarmClock, Timer, Play, Pause, RotateCcw, AlertCircle, Plus, Trash2 } from 'lucide-react';

const ClockWidget = () => {
  const [activeTab, setActiveTab] = useState('clock');

  // Time States
  const [time, setTime] = useState(new Date());

  // Alarm States
  const [alarms, setAlarms] = useState([]);
  const [alarmTime, setAlarmTime] = useState('');
  const [alarmLabel, setAlarmLabel] = useState('');
  const [activeAlarmsTriggered, setActiveAlarmsTriggered] = useState([]);

  // Stopwatch States
  const [isRunning, setIsRunning] = useState(false);
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [laps, setLaps] = useState([]);
  const stopwatchInterval = useRef(null);

  // Tick clock
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);

      // Check alarms
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const timeStr = `${currentHours}:${currentMinutes}`;

      alarms.forEach((alarm, index) => {
        if (alarm.time === timeStr && !alarm.triggered) {
          // Trigger alarm
          setActiveAlarmsTriggered((prev) => [...prev, alarm]);
          // Mark as triggered so it doesn't fire repeatedly during the same minute
          const updatedAlarms = [...alarms];
          updatedAlarms[index].triggered = true;
          setAlarms(updatedAlarms);
        }
      });

      // Reset triggered state if minute changed
      if (now.getSeconds() === 0) {
        setAlarms((prev) =>
          prev.map((alarm) => {
            if (alarm.time !== timeStr) {
              return { ...alarm, triggered: false };
            }
            return alarm;
          })
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [alarms]);

  // Stopwatch effect
  useEffect(() => {
    if (isRunning) {
      stopwatchInterval.current = setInterval(() => {
        setStopwatchTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(stopwatchInterval.current);
    }
    return () => clearInterval(stopwatchInterval.current);
  }, [isRunning]);

  // Stopwatch controls
  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleResetStopwatch = () => {
    setIsRunning(false);
    setStopwatchTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps((prevLaps) => [stopwatchTime, ...prevLaps]);
  };

  // Format Stopwatch time (ms to HH:MM:SS.CC)
  const formatStopwatch = (ms) => {
    const centiseconds = Math.floor((ms % 1000) / 10);
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor(ms / (1000 * 60 * 60));

    return `${hours > 0 ? String(hours).padStart(2, '0') + ':' : ''}${String(minutes).padStart(
      2,
      '0'
    )}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  // Alarm controls
  const handleAddAlarm = (e) => {
    e.preventDefault();
    if (!alarmTime) return;

    const newAlarm = {
      id: Date.now(),
      time: alarmTime,
      label: alarmLabel || 'Alarm',
      enabled: true,
      triggered: false,
    };

    setAlarms((prev) => [...prev, newAlarm].sort((a, b) => a.time.localeCompare(b.time)));
    setAlarmTime('');
    setAlarmLabel('');
  };

  const handleDeleteAlarm = (id) => {
    setAlarms((prev) => prev.filter((a) => a.id !== id));
  };

  const handleDismissAlarm = (id) => {
    setActiveAlarmsTriggered((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="clock-widget glass-panel">
      {/* Active alarms warning modal */}
      {activeAlarmsTriggered.length > 0 && (
        <div className="alarm-alert-overlay">
          <div className="alarm-alert-box glass-card">
            <AlertCircle className="alarm-alert-icon animate-pulse" size={48} />
            <h3>Alarm Triggered!</h3>
            {activeAlarmsTriggered.map((alarm) => (
              <div key={alarm.id} className="alarm-alert-item">
                <span className="alarm-alert-time">{alarm.time}</span> -{' '}
                <span className="alarm-alert-label">{alarm.label}</span>
                <button className="btn btn-primary" onClick={() => handleDismissAlarm(alarm.id)}>
                  Dismiss
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="clock-tabs">
        <button
          className={`clock-tab-btn ${activeTab === 'clock' ? 'active' : ''}`}
          onClick={() => setActiveTab('clock')}
        >
          <Clock size={16} /> Clock
        </button>
        <button
          className={`clock-tab-btn ${activeTab === 'alarm' ? 'active' : ''}`}
          onClick={() => setActiveTab('alarm')}
        >
          <AlarmClock size={16} /> Alarms
        </button>
        <button
          className={`clock-tab-btn ${activeTab === 'stopwatch' ? 'active' : ''}`}
          onClick={() => setActiveTab('stopwatch')}
        >
          <Timer size={16} /> Stopwatch
        </button>
      </div>

      <div className="clock-content">
        {/* TAB 1: Live Clock */}
        {activeTab === 'clock' && (
          <div className="tab-pane-clock">
            <div className="digital-time-display">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="digital-date-display">
              {time.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="timezone-display">
              <span className="timezone-tag">India Standard Time (IST)</span>
              <span className="timezone-offset">UTC +5:30</span>
            </div>
          </div>
        )}

        {/* TAB 2: Alarm */}
        {activeTab === 'alarm' && (
          <div className="tab-pane-alarm">
            <form onSubmit={handleAddAlarm} className="alarm-form">
              <div className="alarm-inputs">
                <input
                  type="time"
                  className="form-input alarm-input-time"
                  value={alarmTime}
                  onChange={(e) => setAlarmTime(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Alarm label (e.g., Wake up)"
                  className="form-input alarm-input-label"
                  value={alarmLabel}
                  onChange={(e) => setAlarmLabel(e.target.value)}
                />
                <button type="submit" className="btn btn-primary alarm-add-btn">
                  <Plus size={16} /> Add
                </button>
              </div>
            </form>

            <div className="alarms-list">
              {alarms.length === 0 ? (
                <div className="no-alarms">No alarms set. Set one above!</div>
              ) : (
                alarms.map((alarm) => (
                  <div key={alarm.id} className="alarm-item glass-panel">
                    <div className="alarm-item-details">
                      <span className="alarm-item-time">{alarm.time}</span>
                      <span className="alarm-item-label">{alarm.label}</span>
                    </div>
                    <button
                      className="alarm-delete-btn"
                      onClick={() => handleDeleteAlarm(alarm.id)}
                      aria-label="Delete alarm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Stopwatch */}
        {activeTab === 'stopwatch' && (
          <div className="tab-pane-stopwatch">
            <div className="stopwatch-display">{formatStopwatch(stopwatchTime)}</div>
            
            <div className="stopwatch-controls">
              <button
                className={`btn ${isRunning ? 'btn-secondary' : 'btn-primary'}`}
                onClick={handleStartPause}
              >
                {isRunning ? <Pause size={16} /> : <Play size={16} />}
                {isRunning ? 'Pause' : 'Start'}
              </button>
              
              <button
                className="btn btn-secondary"
                onClick={handleLap}
                disabled={!isRunning}
              >
                Lap
              </button>
              
              <button className="btn btn-secondary" onClick={handleResetStopwatch}>
                <RotateCcw size={16} /> Reset
              </button>
            </div>

            {laps.length > 0 && (
              <div className="stopwatch-laps">
                <h4>Laps</h4>
                <div className="laps-list-scroll">
                  {laps.map((lap, index) => (
                    <div key={index} className="lap-item">
                      <span className="lap-number">Lap {laps.length - index}</span>
                      <span className="lap-time">{formatStopwatch(lap)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .clock-widget {
          width: 100%;
          max-width: 450px;
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--glass-border);
          overflow: hidden;
          background: var(--glass-bg);
        }

        .clock-tabs {
          display: flex;
          border-bottom: 1px solid var(--glass-border);
          margin-bottom: 24px;
          gap: 6px;
        }

        .clock-tab-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-secondary);
          border-bottom: 2px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .clock-tab-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.02);
        }

        .clock-tab-btn.active {
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        .clock-content {
          min-height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* Clock Pane */
        .tab-pane-clock {
          text-align: center;
        }

        .digital-time-display {
          font-family: var(--font-heading);
          font-size: 2.8rem;
          font-weight: 700;
          color: var(--text-primary);
          text-shadow: 0 0 20px var(--glow-primary);
          letter-spacing: 0.05em;
          margin-bottom: 8px;
        }

        .digital-date-display {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }

        .timezone-display {
          display: inline-flex;
          flex-direction: column;
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.15);
          padding: 8px 16px;
          border-radius: var(--radius-md);
        }

        .timezone-tag {
          font-weight: 600;
          font-size: 0.8rem;
          color: var(--color-primary);
        }

        .timezone-offset {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Alarm Pane */
        .alarm-form {
          margin-bottom: 20px;
        }

        .alarm-inputs {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .alarm-input-time {
          font-family: var(--font-heading);
          font-size: 1.1rem;
        }

        .alarm-add-btn {
          width: 100%;
        }

        .alarms-list {
          max-height: 180px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-right: 4px;
        }

        .no-alarms {
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
          padding: 20px;
        }

        .alarm-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-radius: var(--radius-md);
          background: rgba(0, 0, 0, 0.15);
        }

        :root.light .alarm-item {
          background: rgba(255, 255, 255, 0.4);
        }

        .alarm-item-details {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .alarm-item-time {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .alarm-item-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .alarm-delete-btn {
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .alarm-delete-btn:hover {
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
        }

        /* Alarm Alert Overlay */
        .alarm-alert-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(6, 9, 19, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
          backdrop-filter: blur(8px);
        }

        .alarm-alert-box {
          text-align: center;
          max-width: 400px;
          width: 100%;
          border: 1px solid rgba(239, 68, 68, 0.3);
          box-shadow: 0 0 30px rgba(239, 68, 68, 0.2);
        }

        .alarm-alert-icon {
          color: #ef4444;
          margin-bottom: 16px;
        }

        .alarm-alert-item {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: center;
        }

        .alarm-alert-time {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .alarm-alert-label {
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        /* Stopwatch Pane */
        .tab-pane-stopwatch {
          text-align: center;
        }

        .stopwatch-display {
          font-family: var(--font-heading);
          font-size: 2.8rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
          letter-spacing: 0.05em;
        }

        .stopwatch-controls {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .stopwatch-laps {
          border-top: 1px solid var(--glass-border);
          padding-top: 15px;
          text-align: left;
        }

        .stopwatch-laps h4 {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 10px;
        }

        .laps-list-scroll {
          max-height: 120px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .lap-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          padding: 6px 12px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
        }

        :root.light .lap-item {
          background: rgba(0, 0, 0, 0.02);
        }

        .lap-number {
          color: var(--text-secondary);
          font-weight: 500;
        }

        .lap-time {
          font-family: monospace;
          color: var(--text-primary);
          font-weight: 600;
        }

        .animate-pulse {
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default ClockWidget;
