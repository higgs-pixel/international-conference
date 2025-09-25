import { Card, CardContent } from '@/components/ui/card';
import { Crown, Star, Award, Building, GraduationCap, Users } from 'lucide-react';

const PatronsSection = () => {
  const chiefPatrons = [
    {
      name: 'Dr. Rajesh Kumar',
      title: 'Vice Chancellor',
      organization: 'National University of Technology',
      image: '/placeholder.svg',
    },
    {
      name: 'Prof. Sarah Johnson',
      title: 'Director General',
      organization: 'Institute of Advanced Computing',
      image: '/placeholder.svg',
    },
    {
      name: 'Dr. Michael Chen',
      title: 'President',
      organization: 'Global Tech Consortium',
      image: '/placeholder.svg',
    },
  ];

  const esteemedPatrons = [
    {
      name: 'Dr. Priya Sharma',
      title: 'Dean of Engineering',
      organization: 'Metropolitan Tech University',
      image: '/placeholder.svg',
    },
    {
      name: 'Prof. David Wilson',
      title: 'Research Director',
      organization: 'Innovation Research Lab',
      image: '/placeholder.svg',
    },
  ];

  const coPatrons = [
    {
      name: 'Dr. Anita Patel',
      title: 'Head of Department',
      organization: 'Computer Science & Engineering',
      image: '/placeholder.svg',
    },
    {
      name: 'Prof. James Rodriguez',
      title: 'Senior Research Fellow',
      organization: 'AI & Machine Learning Center',
      image: '/placeholder.svg',
    },
  ];

  const leaders = [
    {
      name: 'Dr. Neha Gupta',
      title: 'Conference Chair',
      organization: 'Organizing Committee',
      image: '/placeholder.svg',
    },
    {
      name: 'Prof. Robert Lee',
      title: 'Program Chair',
      organization: 'Technical Committee',
      image: '/placeholder.svg',
    },
  ];

  const convenors = [
    {
      name: 'Dr. Amit Singh',
      title: 'Department Convenor',
      organization: 'Computer Science',
      image: '/placeholder.svg',
    },
    {
      name: 'Prof. Lisa Wang',
      title: 'Department Convenor',
      organization: 'Electrical Engineering',
      image: '/placeholder.svg',
    },
    {
      name: 'Dr. Carlos Martinez',
      title: 'Department Convenor',
      organization: 'Information Technology',
      image: '/placeholder.svg',
    },
  ];

  const PatronCard = ({ patron, index, delay = 0 }: { patron: any, index: number, delay?: number }) => (
    <Card key={index} className="conference-card group hover:scale-105 transition-all duration-300 animate-fade-in"
          style={{ animationDelay: `${delay + index * 100}ms` }}>
      <CardContent className="p-6 text-center">
        <div className="relative mb-4">
          <img
            src={patron.image}
            alt={patron.name}
            className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-primary/20 
              group-hover:border-primary/60 transition-colors"
          />
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-primary rounded-full 
            flex items-center justify-center">
            <Crown className="w-4 h-4 text-white" />
          </div>
        </div>
        <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
          {patron.name}
        </h3>
        <p className="text-primary font-semibold mb-2">{patron.title}</p>
        <p className="text-sm text-muted-foreground">{patron.organization}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-20">
      {/* Chief Patrons */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Crown className="w-8 h-8 text-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Chief <span className="text-gradient">Patrons</span>
              </h2>
              <Crown className="w-8 h-8 text-primary" />
            </div>
            <p className="text-xl text-muted-foreground">
              Visionary leaders guiding our conference mission
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {chiefPatrons.map((patron, index) => (
              <PatronCard key={index} patron={patron} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Esteemed Patrons */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Star className="w-8 h-8 text-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Our Esteemed <span className="text-gradient">Patrons</span>
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Distinguished academicians supporting our vision
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {esteemedPatrons.map((patron, index) => (
              <PatronCard key={index} patron={patron} index={index} delay={200} />
            ))}
          </div>
        </div>
      </section>

      {/* Co-Patrons */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Award className="w-8 h-8 text-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Co-<span className="text-gradient">Patrons</span>
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Collaborative partners in academic excellence
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {coPatrons.map((patron, index) => (
              <PatronCard key={index} patron={patron} index={index} delay={400} />
            ))}
          </div>
        </div>
      </section>

      {/* Conference Leadership */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Conference <span className="text-gradient">Leadership</span>
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Dedicated leaders orchestrating this world-class event
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {leaders.map((leader, index) => (
              <PatronCard key={index} patron={leader} index={index} delay={600} />
            ))}
          </div>
        </div>
      </section>

      {/* Department Convenors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Department <span className="text-gradient">Convenors</span>
              </h2>
            </div>
            <p className="text-xl text-muted-foreground">
              Academic coordinators ensuring seamless execution
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {convenors.map((convenor, index) => (
              <PatronCard key={index} patron={convenor} index={index} delay={800} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatronsSection;