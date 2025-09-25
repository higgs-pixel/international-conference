import { ArrowRight, Calendar, MapPin, Users, Trophy, Clock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
// import heroImage from '@/assets/conference-hero.jpg';
import CountdownTimer from '@/components/home/CountdownTimer';
import SummitPaper from '@/components/home/Summitpaper';
import SponsorsSection from '@/components/home/SponsersSection';
import ConferenceOverview from '@/components/home/ConferenceOverview';
import Objectives from '@/components/home/Objectives';
import PatronsSection from '@/components/home/PatronsSection';
import ImportantDates from '@/components/home/ImportantDates';
import AgendaShortcut from '@/components/home/AgendaShortcut';
import LocationMap from '@/components/home/LocationMap';

const Home = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Global Speakers' },
    { icon: Globe, value: '50+', label: 'Countries' },
    { icon: Trophy, value: '100+', label: 'Sessions' },
    { icon: Clock, value: '3', label: 'Days' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            // src={heroImage}
            alt="TechConf 2024 Conference Venue"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-90"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              TechConf 2024
            </h1>
            <p className="text-xl md:text-2xl mb-4 opacity-90">
              Global Innovation Summit
            </p>
            <p className="text-lg md:text-xl mb-8 opacity-80 max-w-2xl mx-auto">
              Join the world's most influential technology conference. Connect with innovators, 
              discover breakthrough technologies, and shape the future of tech.
            </p>
          </div>

          <div className="animate-slide-up mb-12">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">March 15-17, 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span className="font-semibold">San Francisco, CA</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
              <Button size="lg" className="btn-conference text-lg px-8 py-4">
                Register Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to="/agenda">
                <Button variant="outline" size="lg" className="btn-conference-outline text-lg px-8 py-4">
                  View Schedule
                </Button>
              </Link>
            </div>

            {/* Countdown Timer */}
            <CountdownTimer />
          </div>

          {/* Stats */}
          <div className="animate-scale-in">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Summit Paper Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <SummitPaper />
        </div>
      </section>

      {/* Sponsors Section */}
      <SponsorsSection />

      {/* Conference Overview */}
      <ConferenceOverview />

      {/* Objectives */}
      <Objectives />

      {/* Patrons Sections */}
      <PatronsSection />

      {/* Important Dates Timeline */}
      <ImportantDates />

      {/* Agenda Shortcut */}
      <AgendaShortcut />

      {/* Location Map - Reach Us */}
      <LocationMap />
    </div>
  );
};

export default Home;