import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Home,
  Building,
  Palette,
  Layout,
  Lightbulb,
  ShoppingBag,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Complete home transformations that reflect your lifestyle and personality.",
    features: [
      "Living room & bedroom design",
      "Kitchen & bathroom renovation",
      "Whole home makeovers",
      "Custom furniture selection",
      "Color scheme development",
    ],
    price: "Starting from $5,000",
  },
  {
    icon: Building,
    title: "Commercial Design",
    description:
      "Professional environments that inspire productivity and impress clients.",
    features: [
      "Office space planning",
      "Retail store design",
      "Restaurant & hospitality",
      "Corporate branding integration",
      "Employee wellness focus",
    ],
    price: "Starting from $10,000",
  },
  {
    icon: Layout,
    title: "Space Planning",
    description:
      "Optimal layouts that maximize functionality and flow in any space.",
    features: [
      "Floor plan optimization",
      "Traffic flow analysis",
      "Furniture arrangement",
      "3D visualization",
      "Architectural consultation",
    ],
    price: "Starting from $2,500",
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description:
      "Expert color schemes that create the perfect mood and atmosphere.",
    features: [
      "Personal color analysis",
      "Paint selection guidance",
      "Accent color coordination",
      "Lighting consideration",
      "Seasonal adjustments",
    ],
    price: "Starting from $800",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description:
      "Strategic lighting solutions that enhance ambiance and functionality.",
    features: [
      "Natural light optimization",
      "Fixture selection & placement",
      "Smart lighting systems",
      "Ambient & task lighting",
      "Energy efficiency focus",
    ],
    price: "Starting from $1,500",
  },
  {
    icon: ShoppingBag,
    title: "Furniture & Styling",
    description:
      "Curated furniture and accessories that complete your design vision.",
    features: [
      "Custom furniture sourcing",
      "Accessory selection",
      "Art curation & placement",
      "Textile coordination",
      "Final styling touches",
    ],
    price: "Starting from $3,000",
  },
];

const process = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We discuss your vision, needs, and budget to understand your project requirements.",
  },
  {
    step: "02",
    title: "Design Development",
    description:
      "Our team creates detailed plans, mood boards, and 3D visualizations of your space.",
  },
  {
    step: "03",
    title: "Material Selection",
    description:
      "We help you choose colors, materials, furniture, and accessories that bring your vision to life.",
  },
  {
    step: "04",
    title: "Implementation",
    description:
      "We oversee the entire installation process to ensure everything is executed perfectly.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h1 className="mb-6">Our Design Services</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              From residential homes to commercial spaces, we offer
              comprehensive interior design services tailored to your unique
              needs and style preferences.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="group hover:shadow-xl transition-all duration-300 border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-center">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-primary">
                        {service.price}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Learn More
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="mb-4">Our Design Process</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We follow a proven process to ensure your project is completed on
              time, on budget, and exceeds your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div
                key={item.step}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/5 to-secondary/30 rounded-2xl p-12 animate-scale-in">
            <h2 className="mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Let&apos;s discuss your project and create a space that perfectly
              reflects your style and needs.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              <Link href="/contact" className="flex items-center space-x-2">
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
