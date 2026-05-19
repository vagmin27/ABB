import React from 'react';
import './HybridStatusWidget.css';

const HybridStatusWidget = ({ mode = 'AI' }) => {
  const isAI = mode === 'AI';
  const isRuleEngine = mode === 'RuleEngine';
  const isManual = mode === 'Manual';

  return (
    <div className={`hybrid-status glass-card ${isAI ? 'glow-ai' : isRuleEngine ? 'glow-rule' : 'glow-manual'}`}>
      <div className="status-indicator">
        <div className={`dot ${isAI ? 'dot-ai' : isRuleEngine ? 'dot-rule' : 'dot-manual'}`}></div>
        <span className="status-text">{isAI ? 'AI MODE' : isRuleEngine ? 'SAFE MODE (RULES)' : 'MANUAL OVERRIDE'}</span>
      </div>
    </div>
  );
};

export default HybridStatusWidget;
