"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { Check, Star } from "lucide-react"

const tiers = [
  {
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "Perfect for small businesses just getting started",
    features: ["Record incoming goods", "Record outgoing goods", "Record profits", "Basic reporting", "Email support"],
    popular: false,
  },
  {
    name: "Business",
    price: "$79",
    period: "/month",
    description: "Ideal for growing businesses that need more insights",
    features: [
      "Record incoming and outgoing goods",
      "Record profits",
      "Analyze sales results with charts",
      "24/7 Support",
      "Advanced reporting",
      "Multi-user access",
    ],
    popular: true,
  },
  {
    name: "Entrepreneur",
    price: "$149",
    period: "/month",
    description: "Complete solution for established businesses",
    features: [
      "Record incoming and outgoing goods",
      "Record profits",
      "Analyze sales results with charts",
      "24/7 Support",
      "Export data to Excel",
      "AI profit prediction",
      "Custom integrations",
      "Priority support",
    ],
    popular: false,
  },
]

export function PricingSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="pricing" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
            Choose Your <span className="text-accent">Perfect Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Start with our Basic tier and upgrade as your business grows. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`relative border-border transition-all duration-700 ${
                tier.popular ? "border-accent shadow-lg scale-105" : "hover:shadow-lg"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{
                transitionDelay: isVisible ? `${index * 200}ms` : "0ms",
              }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground">{tier.period}</span>
                </div>
                <p className="text-muted-foreground text-sm mt-2 text-pretty">{tier.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${
                    tier.popular
                      ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                      : "bg-primary hover:bg-primary/90 text-primary-foreground"
                  }`}
                  size="lg"
                >
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`text-center mt-12 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-muted-foreground mb-4">
            Need a custom solution? We offer enterprise plans for larger organizations.
          </p>
          <Button variant="outline" size="lg">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
