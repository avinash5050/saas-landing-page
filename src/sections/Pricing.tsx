'use client';

export function Pricing() {
  const pricingTiers = [
    {
      title: "Starter",
      price: "Free",
      description: "Perfect for individuals and small projects.",
      features: [
        "Basic analytics",
        "Community support",
        "1 GB storage",
      ],
      highlight: false,
    },
    {
      title: "Pro",
      price: "$29/mo",
      description: "Best for growing teams and small businesses.",
      features: [
        "Advanced analytics",
        "Priority support",
        "10 GB storage",
        "Custom domains",
      ],
      highlight: true,
    },
    {
      title: "Enterprise",
      price: "Contact Us",
      description: "Tailored solutions for large companies.",
      features: [
        "Unlimited usage",
        "Dedicated manager",
        "Premium integrations",
        "SLA + Compliance",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-100 px-4 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-12">Simple & Transparent Pricing</h2>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
        {pricingTiers.map((tier, index) => (
          <div
            key={index}
            className={`rounded-2xl p-8 shadow-lg bg-white ${
              tier.highlight ? 'border-4 border-blue-600' : 'border'
            }`}
          >
            <h3 className="text-2xl font-semibold text-gray-800">{tier.title}</h3>
            <p className="text-3xl font-bold my-4 text-blue-600">{tier.price}</p>
            <p className="text-gray-500 mb-6">{tier.description}</p>
            <ul className="space-y-2 mb-6">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-3 font-semibold rounded-xl ${
                tier.highlight
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {tier.price === "Contact Us" ? "Contact Sales" : "Choose Plan"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
