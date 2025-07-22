import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  PiggyBank,
  CreditCard,
  Receipt,
  BarChart3,
  TrendingUp,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Member Management",
      description:
        "Comprehensive member profiles, registration, and relationship management system.",
    },
    {
      icon: PiggyBank,
      title: "Savings Management",
      description:
        "Track and manage all types of savings accounts with automated interest calculations.",
    },
    {
      icon: CreditCard,
      title: "Loan Management",
      description:
        "Complete loan lifecycle management from application to repayment tracking.",
    },
    {
      icon: Receipt,
      title: "Financial Transactions",
      description:
        "Secure transaction processing with detailed audit trails and reconciliation.",
    },
    {
      icon: BarChart3,
      title: "Reporting & Analytics",
      description:
        "Real-time insights and comprehensive reports for informed decision making.",
    },
    {
      icon: TrendingUp,
      title: "Dividends & Profit Sharing",
      description:
        "Automated dividend calculations and profit distribution management.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Powerful Features for Modern SACCOs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to manage your SACCO efficiently and grow your
            member base
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
