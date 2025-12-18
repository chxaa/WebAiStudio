import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Zap, Search, Code, Shield, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Index() {
  const features = [
    {
      icon: <Smartphone className="w-8 h-8 text-blue-400" />,
      title: 'Mobile-Friendly Design',
      description: 'Responsive websites that look perfect on all devices, from phones to desktops.',
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-400" />,
      title: 'Fast Loading Speed',
      description: 'Optimized performance ensures your website loads in under 2 seconds.',
    },
    {
      icon: <Search className="w-8 h-8 text-blue-400" />,
      title: 'SEO-Ready',
      description: 'Built with best practices to help your website rank higher on Google.',
    },
    {
      icon: <Code className="w-8 h-8 text-blue-400" />,
      title: 'Modern Development',
      description: 'Cutting-edge technology and best practices for faster, smarter website creation.',
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime guarantee for peace of mind.',
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-400" />,
      title: 'Quality Guaranteed',
      description: 'Professional design and clean code that meets industry standards.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Tell Us About Your Business',
      description: 'Share your vision, goals, and requirements. We listen carefully to understand your needs.',
    },
    {
      number: '02',
      title: 'We Design & Build Your Website',
      description: 'Our team creates a custom, professional website using modern technology and efficient workflows.',
    },
    {
      number: '03',
      title: 'Launch & Grow Your Business',
      description: 'Go live with confidence. We provide ongoing support to help your business thrive online.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero-ai-website-design.jpg"
            alt="Website Design"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-slate-900"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              Professional Websites Built Fast
              <br />
              <span className="text-gradient">With Modern Design</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto">
              Transform your business with a stunning, high-performance website. Fast delivery, mobile-responsive, and built with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact" className="btn-primary inline-flex items-center">
                Get Your Website
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/services" className="btn-secondary">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              We combine modern technology with expert design to deliver websites that drive results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 card-hover"
              >
                <CardContent className="p-6">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Simple, transparent process from concept to launch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-white text-3xl font-bold mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-400">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Online Presence?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Let's build your professional website today and help your business grow online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 inline-flex items-center justify-center"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}