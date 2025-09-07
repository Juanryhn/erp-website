"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { Users, Target, Lightbulb } from "lucide-react"


export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="about" className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-balance">
                About <span className="text-accent">ERPro</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Founded by entrepreneurs for entrepreneurs, ERPro was born from the frustration of managing business
                operations with scattered tools and complex systems. We believe that powerful business management should
                be simple, affordable, and accessible to everyone.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to empower small businesses and startups with enterprise-level capabilities without the
                enterprise-level complexity. We've helped thousands of entrepreneurs streamline their operations and
                focus on what matters most - growing their business.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Countries Served</div>
              </div>
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To democratize business management tools and make them accessible to every entrepreneur, regardless of their technical expertise or budget.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description:
                  "We continuously innovate and integrate cutting-edge technologies like AI to provide predictive insights and automated solutions.",
              },
              {
                icon: Users,
                title: "Community",
                description:
                  "We're building a community of successful entrepreneurs who support each other and share best practices for business growth.",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className={`border-border transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{
                  transitionDelay: isVisible ? `${600 + index * 200}ms` : "0ms",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
