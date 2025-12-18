import { Target, Zap, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: <Zap className="w-10 h-10 text-blue-400" />,
      title: 'Speed',
      description: 'We deliver high-quality websites faster than traditional agencies through streamlined processes.',
    },
    {
      icon: <Award className="w-10 h-10 text-blue-400" />,
      title: 'Quality',
      description: 'Every website meets professional standards with clean code, modern design, and optimal performance.',
    },
    {
      icon: <Target className="w-10 h-10 text-blue-400" />,
      title: 'Reliability',
      description: "We're committed to delivering on time, staying within budget, and providing ongoing support.",
    },
    {
      icon: <Users className="w-10 h-10 text-blue-400" />,
      title: 'Partnership',
      description: 'Your success is our success. We work closely with you to understand and achieve your goals.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            About <span className="text-gradient">WebAI Studio</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            We're on a mission to help businesses thrive online with modern technology and exceptional design.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-400">
                <p>
                  WebAI Studio was founded with a simple belief: every business deserves a professional online presence, regardless of size or budget. We saw too many small businesses struggling with expensive, slow web development processes.
                </p>
                <p>
                  By combining modern technology with expert design principles, we've created a streamlined approach that delivers enterprise-quality websites at a fraction of the traditional cost and time.
                </p>
                <p>
                  Our commitment remains the same: fast delivery, modern design, and results that matter for your business.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/about-team-workspace.jpg"
                alt="Team Workspace"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            To democratize professional web design by leveraging modern technology, making it accessible, affordable, and fast for businesses of all sizes. We believe that a great website shouldn't take months or cost a fortune—it should be a catalyst for growth, not a barrier to entry.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 card-hover text-center"
              >
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-400">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Ready to take your business online? We're here to help every step of the way.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}