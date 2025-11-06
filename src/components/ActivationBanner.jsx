import { formatCountdown } from '../utils/dateUtils.js';
import { ShieldExclamationIcon } from '@heroicons/react/24/outline';

const ActivationBanner = ({ activation }) => {
  if (!activation) return null;
  const { expiresAt, isExpired } = activation;
  const urgent = !isExpired && new Date(expiresAt) - new Date() < 1000 * 60 * 60 * 24 * 7;

  return (
    <div
      className={`border-b px-4 py-2 text-sm flex items-center gap-2 ${
        isExpired
          ? 'bg-rose-900/70 border-rose-700 text-rose-200'
          : urgent
          ? 'bg-amber-900/60 border-amber-700 text-amber-100'
          : 'bg-emerald-900/40 border-emerald-700 text-emerald-100'
      }`}
    >
      <ShieldExclamationIcon className="h-5 w-5" />
      <span>
        {isExpired
          ? 'Activation expired — contact your administrator to renew access.'
          : `Activation valid for ${formatCountdown(expiresAt)}.`}
      </span>
    </div>
  );
};

export default ActivationBanner;
