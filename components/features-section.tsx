"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Package,
  TrendingUp,
  BarChart3,
  HeadphonesIcon,
  FileSpreadsheet,
  Brain,
  ArrowUpDown,
  Shield,
} from "lucide-react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

const features = [
  {
    icon: Package,
    title: "Inventory Management",
    description: "Track incoming and outgoing goods with real-time updates and automated alerts for low stock levels.",
  },
  {
    icon: TrendingUp,
    title: "Profit Tracking",
    description: "Monitor your daily, weekly, and monthly profits with detailed analytics and performance insights.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics",
    description: "Visualize your sales data with interactive charts and comprehensive reporting tools.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Get help whenever you need it with our round-the-clock customer support team.",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Export",
    description: "Export your data to Excel format for further analysis and external reporting needs.",
  },
  {
    icon: Brain,
    title: "AI Predictions",
    description: "Leverage artificial intelligence to predict future profits and optimize your business strategy.",
  },
  {
    icon: ArrowUpDown,
    title: "Easy Integration",
    description: "Seamlessly integrate with your existing tools and workflows for maximum efficiency.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Your data is protected with enterprise-grade security and 99.9% uptime guarantee.",
  },
]

export function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="features" className="py-20 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
            Everything You Need to <span className="text-accent">Manage Your Business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our comprehensive ERP solution provides all the tools you need to streamline operations and drive growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`border-border hover:shadow-lg transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
