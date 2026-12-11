import React, { useState, useEffect, useRef } from 'react';

const StopwatchTimer = () => {
  const [mode, setMode] = useState('stopwatch');
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [timerTime, setTimerTime] = useState(0);
  const [timerInput, setTimerInput] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const stopwatchRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning && !isPaused) {
      if (mode === 'stopwatch') {
        stopwatchRef.current = setInterval(() => {
          setStopwatchTime((prev) => prev + 10);
        }, 10);
      } else {
        timerRef.current = setInterval(() => {
          setTimerTime((prev) => {
            if (prev <= 0) {
              setIsRunning(false);
              return 0;
            }
            return prev - 10;
          });
        }, 10);
      }
    }

    return () => {
      clearInterval(stopwatchRef.current);
      clearInterval(timerRef.current);
    };
  }, [isRunning, isPaused, mode]);

  const startStopwatch = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseStopwatch = () => {
    setIsPaused(!isPaused);
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    setIsPaused(false);
    setStopwatchTime(0);
  };

  const startTimer = () => {
    const totalMs = (timerInput.hours * 3600 + timerInput.minutes * 60 + timerInput.seconds) * 1000;
    if (totalMs <= 0) return;
    setTimerTime(totalMs);
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsPaused(!isPaused);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimerTime(0);
  };

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10);

    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      centiseconds: centiseconds.toString().padStart(2, '0')
    };
  };

  const stopwatchDisplay = formatTime(stopwatchTime);
  const timerDisplay = formatTime(timerTime);

  return (
    <div className="tool-container">
      <h2 className="tool-title">⏱️ Stopwatch & Timer</h2>
      <p className="tool-description">Track time with a stopwatch and set countdown timers</p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        <button
          className={mode === 'stopwatch' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => { setMode('stopwatch'); resetStopwatch(); }}
          style={mode === 'stopwatch' ? { flex: 1 } : { flex: 1 }}
        >
          ⏱️ Stopwatch
        </button>
        <button
          className={mode === 'timer' ? 'btn-primary' : 'btn-secondary'}
          onClick={() => { setMode('timer'); resetTimer(); }}
          style={mode === 'timer' ? { flex: 1 } : { flex: 1 }}
        >
          ⏰ Timer
        </button>
      </div>

      <div style={{
        fontSize: '4rem',
        fontFamily: 'monospace',
        fontWeight: 700,
        textAlign: 'center',
        padding: '2rem',
        background: 'var(--bg-color)',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '2rem',
        letterSpacing: '0.1em'
      }}>
        {mode === 'stopwatch' ? (
          <span style={{ color: 'var(--primary-color)' }}>
            {stopwatchDisplay.hours}:{stopwatchDisplay.minutes}:{stopwatchDisplay.seconds}
            <span style={{ fontSize: '2rem', opacity: 0.7 }}>.{stopwatchDisplay.centiseconds}</span>
          </span>
        ) : (
          <span style={{ color: timerTime === 0 && isRunning ? 'var(--error)' : 'var(--warning)' }}>
            {timerDisplay.hours}:{timerDisplay.minutes}:{timerDisplay.seconds}
            <span style={{ fontSize: '2rem', opacity: 0.7 }}>.{timerDisplay.centiseconds}</span>
          </span>
        )}
      </div>

      {mode === 'timer' && !isRunning && (
        <div className="input-group">
          <label className="input-label">Set Timer Duration</label>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Hours</label>
              <input
                type="number"
                className="input-field"
                value={timerInput.hours}
                onChange={(e) => setTimerInput({ ...timerInput, hours: parseInt(e.target.value) || 0 })}
                min="0"
                max="23"
                style={{ width: '80px', textAlign: 'center' }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Minutes</label>
              <input
                type="number"
                className="input-field"
                value={timerInput.minutes}
                onChange={(e) => setTimerInput({ ...timerInput, minutes: parseInt(e.target.value) || 0 })}
                min="0"
                max="59"
                style={{ width: '80px', textAlign: 'center' }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>Seconds</label>
              <input
                type="number"
                className="input-field"
                value={timerInput.seconds}
                onChange={(e) => setTimerInput({ ...timerInput, seconds: parseInt(e.target.value) || 0 })}
                min="0"
                max="59"
                style={{ width: '80px', textAlign: 'center' }}
              />
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {!isRunning ? (
          <button className="btn-primary" onClick={mode === 'stopwatch' ? startStopwatch : startTimer}>
            ▶️ {mode === 'stopwatch' ? 'Start' : 'Set Timer'}
          </button>
        ) : (
          <button className="btn-primary" onClick={pauseStopwatch} style={{ background: 'var(--warning)', borderColor: 'var(--warning)' }}>
            {isPaused ? '▶️ Resume' : '⏸️ Pause'}
          </button>
        )}
        <button
          className="btn-secondary"
          onClick={mode === 'stopwatch' ? resetStopwatch : resetTimer}
        >
          🔄 Reset
        </button>
      </div>

      {mode === 'timer' && timerTime === 0 && isRunning && (
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'var(--error)',
          color: 'white',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center',
          fontSize: '1.2rem',
          fontWeight: 600
        }}>
          🔔 Timer finished!
        </div>
      )}
    </div>
  );
};

export default StopwatchTimer;
