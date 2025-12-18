import { Check } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$499',
      description: 'Perfect for small businesses and personal projects',
      icon: '/assets/pricing-starter-icon.jpg',
      features: [
        '1-3 pages',
        'Mobile responsive design',
        'Contact form integration',
        'Fast delivery (5-7 days)',
        'Basic SEO setup',
        '30 days of support',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$1,299',
      description: 'Ideal for growing businesses that need more features',
      icon: '/assets/pricing-professional-icon.jpg',
      features: [
        '5-7 pages',
        'Mobile responsive design',
        'Advanced SEO optimization',
        'Performance optimization',
        'Free revisions (2 rounds)',
        'Google Analytics setup',
        'Social media integration',
        '60 days of support',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '$2,999',
      description: 'For businesses requiring advanced functionality',
      icon: '/assets/pricing-premium-icon.jpg',
      features: [
        'Unlimited pages',
        'E-commerce functionality',
        'Booking/scheduling systems',
        'Custom integrations',
        'Advanced animations',
        'Priority delivery',
        'Unlimited revisions',
        'Ongoing support (3 months)',
        'Training & documentation',
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Choose the perfect plan for your business. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`bg-slate-800 border-slate-700 card-hover relative ${
                  plan.popular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-violet-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="mb-6">
                    <img
                      src={plan.icon}
                      alt={plan.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 mb-6 text-sm">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-400 ml-2">one-time</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-slate-300">
                        <Check className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    Get Started
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-2">
                What's included in the pricing?
              </h3>
              <p className="text-slate-400">
                All plans include design, development, mobile responsiveness, and basic SEO. Higher tiers offer more pages, features, and support.
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-2">
                How long does it take to build a website?
              </h3>
              <p className="text-slate-400">
                Starter: 5-7 days, Professional: 10-14 days, Premium: 14-21 days. Timeline depends on complexity and revision rounds.
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-2">
                Do you offer payment plans?
              </h3>
              <p className="text-slate-400">
                Yes! We offer flexible payment plans. 50% upfront, 50% upon completion. Contact us to discuss custom arrangements.
              </p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <h3 className="text-xl font-semibold text-white mb-2">
                What if I need changes after launch?
              </h3>
              <p className="text-slate-400">
                All plans include post-launch support. We're here to help with updates, fixes, and improvements during your support period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Let's discuss your project and find the perfect solution for your needs.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}