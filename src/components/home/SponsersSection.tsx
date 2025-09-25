import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Award, Crown, Users } from 'lucide-react';

const SponsorsSection = () => {
  const sponsors = [
    { 
      level: 'Platinum', 
      icon: Crown, 
      color: 'from-yellow-400 to-yellow-600',
      companies: ['TechCorp Global', 'Innovation Labs'] 
    },
    { 
      level: 'Gold', 
      icon: Award, 
      color: 'from-yellow-300 to-orange-400',
      companies: ['Future Systems', 'Digital Dynamics'] 
    },
    { 
      level: 'Silver', 
      icon: Star, 
      color: 'from-gray-300 to-gray-500',
      companies: ['Smart Solutions', 'Tech Pioneers', 'Data Insights'] 
    },
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Our Valued <span className="text-gradient">Sponsors</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            In collaboration with industry leaders driving innovation forward
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {sponsors.map((sponsor, index) => (
            <Card key={index} className="conference-card group hover:scale-105 transition-all duration-300">
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${sponsor.color} mb-6 
                  flex items-center justify-center group-hover:rotate-6 transition-transform duration-300`}>
                  <sponsor.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4">{sponsor.level} Sponsors</h3>
                <div className="space-y-2 mb-6">
                  {sponsor.companies.map((company, idx) => (
                    <div key={idx} className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                      {company}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-all">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Card className="conference-card max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10">
            <CardContent className="p-8">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Become a Sponsor</h3>
              <p className="text-muted-foreground mb-6">
                Partner with us to showcase your brand to industry leaders and innovators
              </p>
              <Button className="btn-conference">
                Sponsorship Packages
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;