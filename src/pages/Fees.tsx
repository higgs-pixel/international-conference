import { Check, Star, Users, Calendar, CreditCard, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Fees = () => {
  const pricingPlans = [
    {
      name: 'Student',
      price: 299,
      originalPrice: 399,
      description: 'Perfect for students and researchers',
      badge: 'Most Popular',
      badgeColor: 'bg-green-500',
      features: [
        'Access to all sessions and keynotes',
        'Digital conference materials',
        'Networking events access',
        'Mobile app with schedule',
        'Certificate of attendance',
        'Recording access (30 days)',
        'Student networking sessions',
        'Career fair access',
      ],
      limitations: [
        'No workshop materials',
        'Limited networking lounge access',
      ],
      cta: 'Register as Student',
      popular: true,
    },
    {
      name: 'Professional',
      price: 799,
      originalPrice: 999,
      description: 'Ideal for industry professionals',
      badge: 'Best Value',
      badgeColor: 'bg-blue-500',
      features: [
        'Everything in Student plan',
        'All workshop materials included',
        'Full networking lounge access',
        'VIP seating in main auditorium',
        'Welcome reception invitation',
        'Exclusive professional meetups',
        'Recording access (90 days)',
        'Conference swag bag',
        'Priority session booking',
        'LinkedIn networking platform',
      ],
      limitations: [],
      cta: 'Register Professional',
      popular: false,
    },
    {
      name: 'International',
      price: 1299,
      originalPrice: 1599,
      description: 'Premium experience for global attendees',
      badge: 'Premium',
      badgeColor: 'bg-purple-500',
      features: [
        'Everything in Professional plan',
        'Airport transfer included',
        'Hotel accommodation (2 nights)',
        'VIP dinner with speakers',
        'Private networking sessions',
        'One-on-one speaker meetings',
        'Exclusive welcome package',
        'Personal conference concierge',
        'Recording access (1 year)',
        'Follow-up consultation calls',
        'Global alumni network access',
      ],
      limitations: [],
      cta: 'Register International',
      popular: false,
      featured: true,
    },
  ];

  const groupDiscounts = [
    { size: '3-5 people', discount: '10%', savings: 'Save $240+' },
    { size: '6-10 people', discount: '15%', savings: 'Save $720+' },
    { size: '11+ people', discount: '20%', savings: 'Save $1600+' },
  ];

  const paymentFeatures = [
    { icon: CreditCard, text: 'Secure payment processing' },
    { icon: Shield, text: '100% money-back guarantee' },
    { icon: Calendar, text: 'Flexible payment plans available' },
    { icon: Users, text: 'Group discounts for teams' },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Registration & Fees
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose your perfect conference experience. Early bird pricing available 
            until February 15th with up to 25% savings on all registration types.
          </p>
        </div>

        {/* Early Bird Notice */}
        <div className="bg-gradient-primary text-white rounded-2xl p-8 text-center mb-16 max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <Star className="w-6 h-6 mr-2" />
            <span className="font-semibold text-lg">Early Bird Special - Limited Time!</span>
          </div>
          <p className="text-lg opacity-90 mb-4">
            Register before February 15th and save up to 25% on all ticket types
          </p>
          <p className="text-sm opacity-80">
            Only 127 early bird tickets remaining • Offer expires in 18 days
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`conference-card relative ${
                plan.featured ? 'pricing-featured ring-2 ring-primary' : ''
              } ${plan.popular ? 'transform scale-105' : ''}`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className={`${plan.badgeColor} text-white px-4 py-1`}>
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className={`text-center pb-8 ${plan.featured ? 'pricing-content' : ''}`}>
                <h3 className="font-display text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.featured ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {plan.description}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <span className={`text-4xl font-bold ${plan.featured ? 'text-white' : ''}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-lg line-through ${plan.featured ? 'text-white/60' : 'text-muted-foreground'}`}>
                      ${plan.originalPrice}
                    </span>
                  </div>
                  <p className={`text-sm ${plan.featured ? 'text-white/80' : 'text-muted-foreground'}`}>
                    Save ${plan.originalPrice - plan.price} with early bird pricing
                  </p>
                </div>
              </CardHeader>

              <CardContent className={`px-6 pb-8 ${plan.featured ? 'pricing-content' : ''}`}>
                {/* Features */}
                <div className="space-y-4 mb-8">
                  <h4 className={`font-semibold ${plan.featured ? 'text-white' : ''}`}>
                    What's Included:
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          plan.featured ? 'text-white' : 'text-primary'
                        }`} />
                        <span className={`text-sm ${
                          plan.featured ? 'text-white/90' : 'text-muted-foreground'
                        }`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Limitations */}
                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t border-border/20">
                      <h5 className={`text-sm font-medium mb-2 ${
                        plan.featured ? 'text-white/80' : 'text-muted-foreground'
                      }`}>
                        Not included:
                      </h5>
                      <ul className="space-y-1">
                        {plan.limitations.map((limitation, limIndex) => (
                          <li key={limIndex} className={`text-sm ${
                            plan.featured ? 'text-white/60' : 'text-muted-foreground/60'
                          }`}>
                            • {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <Button 
                  className={`w-full ${
                    plan.featured 
                      ? 'bg-white text-primary hover:bg-white/90' 
                      : plan.popular 
                        ? 'btn-conference' 
                        : 'btn-conference-outline'
                  }`}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Group Discounts */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">
              Group Discounts
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bring your team and save even more! Group discounts apply to all registration types 
              and can be combined with early bird pricing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {groupDiscounts.map((discount, index) => (
              <Card key={index} className="conference-card text-center">
                <CardContent className="p-8">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold mb-2">{discount.size}</h3>
                  <div className="text-3xl font-bold text-primary mb-2">{discount.discount}</div>
                  <p className="text-sm text-muted-foreground mb-4">discount per person</p>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {discount.savings}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" className="btn-conference-outline">
              Contact Us for Group Pricing
            </Button>
          </div>
        </section>

        {/* Payment Features */}
        <section className="mb-16">
          <div className="bg-gradient-subtle rounded-2xl p-12">
            <h2 className="font-display text-3xl font-bold text-center mb-12">
              Secure & Flexible Payment
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {paymentFeatures.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <p className="font-semibold text-sm">{feature.text}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">
                We accept all major credit cards, PayPal, and corporate purchase orders. 
                Payment plans available for registrations over $500.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button className="btn-conference">
                  Register Now
                </Button>
                <Button variant="outline" className="btn-conference-outline">
                  Request Invoice
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Registration FAQ
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Can I upgrade my registration later?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes, you can upgrade your registration at any time before or during the conference. 
                  You'll only pay the difference in price.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">What's your cancellation policy?</h3>
                <p className="text-sm text-muted-foreground">
                  Full refund if cancelled 30+ days before the event. 50% refund if cancelled 
                  14-29 days before. No refund for cancellations within 14 days.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Do you offer student verification?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes, valid student ID or enrollment verification is required for student pricing. 
                  Verification can be done during registration or at check-in.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Are meals included in registration?</h3>
                <p className="text-sm text-muted-foreground">
                  All plans include coffee breaks and networking receptions. Professional and 
                  International plans include lunch. International plan includes VIP dinner.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Can I transfer my registration?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes, registrations can be transferred to another person up to 7 days before 
                  the conference. A $50 processing fee applies.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Do you offer virtual attendance?</h3>
                <p className="text-sm text-muted-foreground">
                  Virtual attendance is available for $199. Includes live streaming of keynotes 
                  and select sessions, plus 30-day recording access.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Fees;