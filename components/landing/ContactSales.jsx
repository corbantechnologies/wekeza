import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MessageCircle, Calendar, ArrowRight } from "lucide-react";

const ContactSales = () => {
  return (
    <section className="py-20 px-4 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Ready to Transform Your SACCO?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Join hundreds of SACCOs already using Wekeza to streamline
            operations and grow their member base
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            Limited time: 30-day free trial for new customers
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Options */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Get Started Today
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-white border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Call Us
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Speak with our SACCO experts
                  </p>
                  <p className="text-primary font-medium">+254710584581</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-white border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Email Us
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Get detailed information
                  </p>
                  <p className="text-primary font-medium text-sm">
                    info@corbantechnologies.org
                  </p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-white border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Live Chat
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Instant support available
                  </p>
                  <p className="text-primary font-medium">Chat Now</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-white border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Book Demo
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    See Wekeza in action
                  </p>
                  <p className="text-primary font-medium">Schedule Now</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ArrowRight className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Start Your Free Trial
              </h3>
              <p className="text-muted-foreground mb-6">
                No credit card required. Full access to all features for 30
                days.
              </p>

              <div className="space-y-4">
                <Button size="lg" className="w-full text-lg py-4 bg-green-800 text-white">
                  Start Free Trial Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full text-lg py-4"
                >
                  Request Personalized Demo
                </Button>
              </div>

              <div className="mt-6 text-sm text-muted-foreground">
                <p>✓ Setup assistance included</p>
                <p>✓ 24/7 customer support</p>
                <p>✓ Data migration support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        {/* <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Trusted by leading SACCOs across Kenya
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-muted rounded-lg px-6 py-3 text-sm font-medium">
              Uongozi SACCO
            </div>
            <div className="bg-muted rounded-lg px-6 py-3 text-sm font-medium">
              Elimu SACCO
            </div>
            <div className="bg-muted rounded-lg px-6 py-3 text-sm font-medium">
              Harambee SACCO
            </div>
            <div className="bg-muted rounded-lg px-6 py-3 text-sm font-medium">
              Biashara SACCO
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default ContactSales;
