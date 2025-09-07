import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Clock, Heart } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Happy Clients",
  },
  {
    icon: Award,
    value: "50+",
    label: "Design Awards",
  },
  {
    icon: Clock,
    value: "10+",
    label: "Years Experience",
  },
  {
    icon: Heart,
    value: "1000+",
    label: "Projects Completed",
  },
];

const team = [
  {
    name: "Alexandra Reed",
    role: "Principal Designer",
    image: "/user1.jpeg",
    bio: "With over 15 years of experience, Alexandra leads our design team with passion and creativity.",
  },
  {
    name: "Marcus Thompson",
    role: "Senior Designer",
    image: "/user2.jpeg",
    bio: "Marcus specializes in commercial spaces and sustainable design solutions.",
  },
  {
    name: "Sofia Martinez",
    role: "Project Manager",
    image: "/user3.jpeg",
    bio: "Sofia ensures every project runs smoothly from concept to completion.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="mb-6">About Luxe Interiors</h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 2014, Luxe Interiors has been transforming spaces and
                lives through exceptional design. Our passion for creating
                beautiful, functional environments drives everything we do.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that great design should be accessible, sustainable,
                and deeply personal. Every project we undertake reflects our
                commitment to excellence and our clients&apos; unique vision.
              </p>
            </div>
            <div className="relative h-96 lg:h-[500px] animate-scale-in">
              <Image
                src="/about.jpeg"
                alt="Our design studio"
                fill
                className="object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h2 className="mb-8">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              To create extraordinary spaces that enhance the way people live,
              work, and feel. We&apos;re dedicated to sustainable design
              practices and believe that beautiful interiors should improve both
              our clients&apos; lives and our environment.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                  <p className="text-muted-foreground">
                    Embracing cutting-edge design trends and sustainable
                    materials.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3">Quality</h3>
                  <p className="text-muted-foreground">
                    Uncompromising attention to detail in every aspect of our
                    work.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3">Collaboration</h3>
                  <p className="text-muted-foreground">
                    Working closely with clients to bring their vision to life.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our talented team of designers and project managers brings
              creativity, expertise, and passion to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card
                key={member.name}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
