import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ImportantDates = () => {
  const dates = [
    {
      title: 'Call for Papers',
      date: 'December 1, 2023',
      status: 'completed',
      description: 'Submission portal opens for research papers'
    },
    {
      title: 'Abstract Submission Deadline',
      date: 'January 15, 2024',
      status: 'completed',
      description: 'Final date for abstract submissions'
    },
    {
      title: 'Full Paper Submission',
      date: 'February 1, 2024',
      status: 'active',
      description: 'Complete research papers due'
    },
    {
      title: 'Review Process Completion',
      date: 'February 20, 2024',
      status: 'upcoming',
      description: 'Peer review and feedback completion'
    },
    {
      title: 'Acceptance Notification',
      date: 'February 28, 2024',
      status: 'upcoming',
      description: 'Authors notified of paper acceptance'
    },
    {
      title: 'Early Bird Registration',
      date: 'March 5, 2024',
      status: 'upcoming',
      description: 'Discounted registration rates end'
    },
    {
      title: 'Final Registration',
      date: 'March 12, 2024',
      status: 'upcoming',
      description: 'Last date for conference registration'
    },
    {
      title: 'Conference Days',
      date: 'March 15-17, 2024',
      status: 'upcoming',
      description: 'Main conference event'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'active':
        return <AlertCircle className="w-6 h-6 text-primary animate-pulse" />;
      default:
        return <Clock className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-l-green-500 bg-green-500/5';
      case 'active':
        return 'border-l-primary bg-primary/5';
      default:
        return 'border-l-muted-foreground/30 bg-muted/5';
    }
  };

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Calendar className="w-8 h-8 text-primary" />
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Important <span className="text-gradient">Dates</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Mark your calendar with these crucial milestones for TechConf 2024
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30"></div>
            
            <div className="space-y-8">
              {dates.map((item, index) => (
                <div key={index} className="relative animate-fade-in" 
                     style={{ animationDelay: `${index * 100}ms` }}>
                  {/* Timeline Node */}
                  <div className="absolute left-6 w-4 h-4 bg-white border-4 border-primary rounded-full z-10
                    shadow-lg transform -translate-x-1/2"></div>
                  
                  {/* Content Card */}
                  <div className="ml-20">
                    <Card className={`conference-card border-l-4 ${getStatusColor(item.status)} 
                      hover:scale-102 transition-all duration-300 group`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <div className="flex items-center space-x-3 mb-3">
                              {getStatusIcon(item.status)}
                              <span className="font-semibold text-primary">{item.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;