import DashboardSidebar from '@/components/DashboardSidebar';
import SubscriptionTierCard from '@/components/SubscriptionTierCard';

export default function DashboardSubscriptionPage() {
  const tiers = [
    {
      tier: 'free' as const,
      name: 'Free',
      price: 0,
      features: [
        'Up to 5 products',
        'Basic profile',
        'Community access',
      ],
    },
    {
      tier: 'starter' as const,
      name: 'Starter',
      price: 29,
      features: [
        'Up to 25 products',
        'Basic analytics',
        'Priority support',
        'Verified badge',
      ],
    },
    {
      tier: 'growth' as const,
      name: 'Growth',
      price: 79,
      features: [
        'Up to 100 products',
        'Full analytics',
        'Priority support',
        'Verified badge',
        'Promotional features',
      ],
      popular: true,
    },
    {
      tier: 'pro' as const,
      name: 'Pro',
      price: 199,
      features: [
        'Unlimited products',
        'Full analytics',
        'Dedicated support',
        'Verified badge',
        'Promotional features',
        'API access',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-serif mb-2">Subscription</h1>
        <p className="text-gray-500 mb-8">Choose the plan that fits your needs</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((t) => (
            <SubscriptionTierCard
              key={t.tier}
              tier={t.tier}
              name={t.name}
              price={t.price}
              features={t.features}
              popular={t.popular}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
