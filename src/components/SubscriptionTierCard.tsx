import { SubscriptionTier } from '@/types';

interface SubscriptionTierCardProps {
  tier: SubscriptionTier;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

const tierLimits = {
  free: { products: 5, analytics: false },
  starter: { products: 25, analytics: 'basic' },
  growth: { products: 100, analytics: 'full' },
  pro: { products: Infinity, analytics: 'full' },
  enterprise: { products: Infinity, analytics: 'full', custom: true },
};

export default function SubscriptionTierCard({
  tier,
  name,
  price,
  features,
  popular = false,
}: SubscriptionTierCardProps) {
  const limits = tierLimits[tier];

  return (
    <div
      className={`rounded-lg p-6 border-2 ${
        popular ? 'border-accent bg-surface' : 'border-gray-200 bg-white'
      }`}
    >
      {popular && (
        <span className="bg-accent text-primary text-xs font-semibold px-2 py-1 rounded">
          Most Popular
        </span>
      )}
      
      <div className="mt-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <div className="mt-2 flex items-baseline">
          <span className="text-3xl font-bold">
            {price === 0 ? '€0' : `€${price}`}
          </span>
          {price > 0 && <span className="text-gray-500 ml-1">/month</span>}
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg
              className="w-5 h-5 text-green-500 mr-2 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`mt-6 w-full py-2 rounded transition-colors ${
          popular
            ? 'bg-accent text-primary hover:bg-accent-light'
            : 'bg-primary text-white hover:bg-primary-light'
        }`}
      >
        {price === 0 ? 'Get Started Free' : 'Subscribe'}
      </button>
    </div>
  );
}
