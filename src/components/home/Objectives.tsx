import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Objectives = () => {
  const objectives = [
    {
      title: 'Foster Innovation',
      description: 'Create a platform for breakthrough technologies and revolutionary ideas to emerge and flourish',
      highlight: 'Revolutionary Ideas'
    },
    {
      title: 'Build Networks',
      description: 'Connect researchers, entrepreneurs, and industry leaders to forge meaningful partnerships',
      highlight: 'Global Partnerships'
    },
    {
      title: 'Knowledge Transfer',
      description: 'Facilitate the exchange of cutting-edge research and practical implementation strategies',
      highlight: 'Research Excellence'
    },
    {
      title: 'Shape the Future',
      description: 'Address emerging challenges and opportunities in technology for sustainable development',
      highlight: 'Sustainable Impact'
    },
    {
      title: 'Inspire Excellence',
      description: 'Motivate the next generation of technologists and innovators through mentorship and guidance',
      highlight: 'Next Generation'
    },
    {
      title: 'Drive Adoption',
      description: 'Accelerate the practical implementation of emerging technologies across industries',
      highlight: 'Industry Integration'
    },
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Objectives</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Driving meaningful change through technology, collaboration, and innovation
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {objectives.map((objective, index) => (
              <Card key={index} className="conference-card group hover:scale-102 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 150}ms` }}>
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center
                        group-hover:rotate-12 transition-transform duration-300">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {objective.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {objective.description}
                      </p>
                      <div className="flex items-center space-x-2 text-primary font-semibold">
                        <span className="text-sm">{objective.highlight}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Objectives;