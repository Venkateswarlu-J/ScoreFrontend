import React, { useState, useEffect } from 'react';

const OVERS_OPTIONS = [
  { label: 'Super Over (1)', value: 1, icon: '⚡' },
  { label: '5 Overs', value: 5 },
  { label: '10 Overs', value: 10 },
  { label: '20 Overs', value: 20 },
  { label: '50 Overs', value: 50 },
  { label: 'Others', value: 'custom', icon: '✏️' },
];

const PRESET_VALUES = OVERS_OPTIONS
  .filter((o) => typeof o.value === 'number')
  .map((o) => o.value);

// ]=.9li.''
export function OversSelector({ value, onChange, showLabel = true }) {
  const isNonPresetValue = value === 'custom' || !PRESET_VALUES.includes(Number(value));
  const [customMode, setCustomMode] = useState(isNonPresetValue);
  const [customOvers, setCustomOvers] = useState(
    isNonPresetValue && value !== 'custom' ? String(value) : ''
  );

  // Sync only if parent externally sets a non-preset number (e.g., Play Again with 17 overs)
  useEffect(() => {
    if (value !== 'custom' && !PRESET_VALUES.includes(Number(value))) {
      setCustomMode(true);
      setCustomOvers(String(value));
    }
  }, [value]);

  const handleSelectOption = (optValue) => {
    if (optValue === 'custom') {
      setCustomMode(true);
      const parsed = parseInt(customOvers, 10);
      onChange(!Number.isNaN(parsed) && parsed >= 1 && parsed <= 100 ? parsed : 'custom');
    } else {
      setCustomMode(false);
      setCustomOvers('');
      onChange(optValue);
    }
  };

  const handleCustomInputChange = (e) => {
    const raw = e.target.value;
    setCustomOvers(raw);

    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 100) {
      onChange(parsed);
    } else {
      onChange('custom');
    }
  };

  return (
    <div className="space-y-4">
      {showLabel && (
        <label className="block text-sm font-semibold text-slate-200">
          Select Match Format
        </label>
      )}

      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {OVERS_OPTIONS.map((opt) => {
          const isSelected =
            opt.value === 'custom' ? customMode : !customMode && Number(value) === opt.value;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleSelectOption(opt.value)}
              className={`
                relative py-4 px-3 rounded-lg font-semibold transition-all duration-200
                text-sm md:text-base border-2
                ${
                  isSelected
                    ? 'bg-teal-500 text-white border-teal-400 shadow-lg shadow-teal-500/30 scale-105'
                    : 'bg-slate-700 text-slate-300 border-slate-600 hover:border-slate-500 hover:bg-slate-600'
                }
              `}
            >
              <div className="flex flex-col items-center gap-1">
                {opt.icon && <span className="text-xl">{opt.icon}</span>}
                <span>{opt.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {customMode && (
        <div className="pt-2">
          <label
            htmlFor="custom-overs-input"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Enter Custom Overs (1 – 100)
          </label>
          <input
            id="custom-overs-input"
            type="number"
            inputMode="numeric"
            min="1"
            max="100"
            step="1"
            value={customOvers}
            onChange={handleCustomInputChange}
            placeholder="e.g. 7, 12, 17"
            autoFocus
            className="w-full md:w-64 px-4 py-3 rounded-lg bg-slate-800 text-white border-2 border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-400 text-base font-semibold"
          />
        </div>
      )}
    </div>
  );
}

export { OVERS_OPTIONS };