import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Calendar } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Minimalist Home",
    category: "Residential",
    tags: ["Minimalist", "Modern", "Sustainable"],
    image: "/project1.jpeg",
    description:
      "A serene family home featuring clean lines, natural materials, and abundant natural light.",
    year: "2024",
    duration: "4 months",
  },
  {
    id: 2,
    title: "Luxury Penthouse",
    category: "Residential",
    tags: ["Luxury", "Contemporary", "City Views"],
    image: "/project2.jpeg",
    description:
      "Sophisticated urban living with panoramic city views and premium finishes.",
    year: "2024",
    duration: "6 months",
  },
  {
    id: 3,
    title: "Corporate Office",
    category: "Commercial",
    tags: ["Professional", "Collaborative", "Tech"],
    image: "/project3.jpeg",
    description:
      "Modern workspace designed to foster collaboration and productivity.",
    year: "2024",
    duration: "3 months",
  },
  {
    id: 4,
    title: "Boutique Restaurant",
    category: "Commercial",
    tags: ["Hospitality", "Ambient", "Cozy"],
    image: "/project4.jpeg",
    description:
      "Intimate dining space with warm lighting and artisanal touches.",
    year: "2023",
    duration: "5 months",
  },
  {
    id: 5,
    title: "Coastal Beach House",
    category: "Residential",
    tags: ["Coastal", "Relaxed", "Natural"],
    image: "/project5.jpeg",
    description:
      "Relaxed coastal living with natural textures and ocean-inspired colors.",
    year: "2023",
    duration: "4 months",
  },
  {
    id: 6,
    title: "Art Gallery",
    category: "Commercial",
    tags: ["Gallery", "Minimalist", "Art"],
    image: "/project6.jpeg",
    description:
      "Clean, minimalist space that allows artwork to take center stage.",
    year: "2023",
    duration: "2 months",
  },
];

const categories = ["All", "Residential", "Commercial"];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto animate-slide-up">
            <h1 className="mb-6">Our Portfolio</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our collection of stunning interior design projects, each
              uniquely crafted to reflect our clients&apos; personalities and
              enhance their quality of life.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className="transition-all duration-200"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.id}
                className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-border/50 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Project</span>
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge
                      variant="secondary"
                      className="bg-primary text-primary-foreground"
                    >
                      {project.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{project.year}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {project.duration}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <h2 className="mb-6">Inspired by Our Work?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every project tells a unique story. Let us help you create your
              own beautiful narrative through thoughtful, personalized interior
              design.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              <Button>Start Your Project</Button>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
