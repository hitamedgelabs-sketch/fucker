import { useState } from 'react';

const unitConfigs = {
  PIECE: { label: 'pieces', type: 'stepper', step: 1 },
  GRAM: { label: 'grams', type: 'numeric', helper: 'Enter grams (1000g = 1kg)' },
  KILOGRAM: { label: 'kilograms', type: 'numeric', helper: 'Enter kilograms (1kg = 1000g)' },
  LITER: { label: 'milliliters', type: 'numeric', helper: 'Enter milliliters (1000ml = 1L)' },
};

const QuantityInput = ({ unit, onChange }) => {
  const config = unitConfigs[unit] ?? unitConfigs.PIECE;
  const [value, setValue] = useState(config.type === 'stepper' ? 1 : '');

  const update = (next) => {
    setValue(next);
    onChange?.(next);
  };

  if (config.type === 'stepper') {
    return (
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => update(Math.max(1, value - 1))}
          className="h-8 w-8 rounded-full border border-slate-700 text-lg text-slate-100 hover:border-primary"
        >
          −
        </button>
        <span className="min-w-[2ch] text-center text-lg font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => update(value + 1)}
          className="h-8 w-8 rounded-full border border-slate-700 text-lg text-slate-100 hover:border-primary"
        >
          +
        </button>
        <span className="text-sm text-slate-400">{config.label}</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <input
        value={value}
        onChange={(event) => update(event.target.value)}
        type="number"
        min="0"
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm outline-none focus:border-primary"
        placeholder={`Enter ${config.label}`}
      />
      {config.helper && <p className="mt-1 text-xs text-slate-400">{config.helper}</p>}
    </div>
  );
};

export default QuantityInput;
