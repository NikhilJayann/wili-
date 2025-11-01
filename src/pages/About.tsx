import { Card, CardContent } from "@/components/ui/card";
import { Award, Heart, Sparkles, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Sparkles,
      title: "Craftsmanship",
      description: "Every piece is meticulously crafted with attention to detail and passion for perfection",
    },
    {
      icon: Heart,
      title: "Sustainability",
      description: "We're committed to ethical sourcing and sustainable fashion practices",
    },
    {
      icon: Users,
      title: "Personalization",
      description: "Your unique style and vision are at the heart of everything we create",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Award-winning designs that blend tradition with contemporary elegance",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Crafting elegance and defining style since 2024
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="animate-slide-up">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea3f5f4f?w=800&q=80"
              alt="Fashion Design Studio"
              className="w-full rounded-lg shadow-xl aspect-[4/3] object-cover"
            />
          </div>
          <div className="flex flex-col justify-center animate-fade-in">
            <h2 className="font-serif text-3xl font-bold mb-6">A Legacy of Excellence</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                VogueCraft Studio was born from a passion for creating exceptional fashion that tells a story. 
                Our journey began with a simple vision: to make luxury custom design accessible to those who 
                appreciate timeless elegance and impeccable craftsmanship.
              </p>
              <p>
                Each piece we create is more than just clothing—it's a work of art that reflects the unique 
                personality and style of its wearer. Our team of expert designers and master tailors work 
                tirelessly to ensure that every stitch, every detail, and every fabric choice meets our 
                exacting standards.
              </p>
              <p>
                From intimate weddings to grand celebrations, from corporate boardrooms to red carpet events, 
                VogueCraft Studio has been the trusted choice for discerning clients who refuse to compromise 
                on quality and style.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground">The principles that guide every design we create</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-secondary/20 rounded-2xl p-12 animate-fade-in">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Meet Our Designers</h2>
            <p className="text-lg text-muted-foreground">The creative minds behind VogueCraft Studio</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sophia Chen",
                role: "Lead Designer",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
              },
              {
                name: "Marcus Williams",
                role: "Master Tailor",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
              },
              {
                name: "Priya Sharma",
                role: "Creative Director",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
              },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-4 object-cover shadow-lg"
                />
                <h3 className="font-serif text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
