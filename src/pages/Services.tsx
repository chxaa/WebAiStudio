import { Code, ShoppingCart, FileText, Briefcase, Palette, Wrench, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: <Code className="w-12 h-12 text-blue-400" />,
      title: 'Website Design',
      description: 'Custom website design tailored to your brand identity and business goals.',
      features: [
        'Custom design mockups',
        'Brand-aligned aesthetics',
        'User experience optimization',
        'Modern, clean interfaces',
      ],
    },
    {
      icon: <Briefcase className="w-12 h-12 text-blue-400" />,
      title: 'Business Websites',
      description: 'Professional websites that establish credibility and attract customers.',
      features: [
        'About & services pages',
        'Contact forms',
        'Google Maps integration',
        'Social media links',
      ],
    },
    {
      icon: <Palette className="w-12 h-12 text-blue-400" />,
      title: 'Portfolio Websites',
      description: 'Showcase your work with stunning portfolio websites that impress clients.',
      features: [
        'Project galleries',
        'Case study layouts',
        'Image optimization',
        'Testimonial sections',
      ],
    },
    {
      icon: <FileText className="w-12 h-12 text-blue-400" />,
      title: 'Landing Pages',
      description: 'High-converting landing pages designed to capture leads and drive sales.',
      features: [
        'Conversion-focused design',
        'Clear call-to-actions',
        'Lead capture forms',
        'A/B testing ready',
      ],
    },
    {
      icon: <ShoppingCart className="w-12 h-12 text-blue-400" />,
      title: 'E-commerce Websites',
      description: 'Full-featured online stores with secure payment processing and inventory management.',
      features: [
        'Product catalogs',
        'Shopping cart functionality',
        'Payment gateway integration',
        'Order management',
      ],
    },
    {
      icon: <Wrench className="w-12 h-12 text-blue-400" />,
      title: 'Website Redesign',
      description: 'Modernize your existing website with fresh design and improved functionality.',
      features: [
        'Design refresh',
        'Performance optimization',
        'Mobile responsiveness',
        'SEO improvements',
      ],
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-blue-400" />,
      title: 'Ongoing Maintenance',
      description: 'Keep your website running smoothly with regular updates and support.',
      features: [
        'Security updates',
        'Content updates',
        'Performance monitoring',
        'Technical support',
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Comprehensive web solutions to help your business succeed online. From design to deployment, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 card-hover"
              >
                <CardContent className="p-8">
                  <div className="mb-6">{service.icon}</div>
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-slate-300 text-sm">
                        <span className="text-emerald-400 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Let's discuss your project and create something amazing together.
          </p>
          <Link to="/contact" className="btn-primary">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}