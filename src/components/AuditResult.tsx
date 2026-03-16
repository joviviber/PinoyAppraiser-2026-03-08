import React from 'react';

interface Violation {
  policy: string;
  correction: string;
  reason: string;
}

interface AuditResultProps {
  result: {
    violations: Violation[];
    summary: string;
  } | null;
}

const AuditResult: React.FC<AuditResultProps> = ({ result }) => {
  if (!result) return null;

  return (
    <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-white">Audit Results</h2>
      <p className="mt-2 text-sm text-white/60">{result.summary}</p>

      <div className="mt-6 space-y-4">
        {result.violations.map((violation, index) => (
          <div key={index} className="bg-white/5 p-4 rounded-lg">
            <h3 className="font-semibold text-red-400">{violation.policy}</h3>
            <p className="mt-2 text-sm text-white/80">
              <span className="font-medium text-white">Correction:</span>
              <code className="ml-2 bg-black/20 px-1 py-0.5 rounded text-sm">{violation.correction}</code>
            </p>
            <p className="mt-2 text-xs text-white/60">{violation.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditResult;