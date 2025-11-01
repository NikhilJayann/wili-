import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Events = () => {
  const eventCategories = [
    {
      title: "Wedding",
      description: "Exquisite bridal and groom collections for your special day",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      link: "/shop?occasion=wedding",
    },
    {
      title: "Engagement",
      description: "Elegant designs to celebrate your commitment",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
      link: "/shop?occasion=engagement",
    },
    {
      title: "Reception",
      description: "Sophisticated attire for your reception celebration",
      image: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?w=800&q=80",
      link: "/shop?occasion=reception",
    },
    {
      title: "Party & Cocktail",
      description: "Stunning outfits for any celebration",
      image: "https://images.unsplash.com/photo-1529634597799-8e6ea01ca0b0?w=800&q=80",
      link: "/shop?occasion=party",
    },
    {
      title: "Corporate Events",
      description: "Professional attire with refined elegance",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
      link: "/shop?occasion=corporate",
    },
    {
      title: "Bulk Orders",
      description: "Special packages for wedding parties and groups",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
      link: "/contact",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Events & Occasions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From weddings to corporate events, discover the perfect attire for every special moment
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventCategories.map((category, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
              </div>
              <CardContent className="relative -mt-20 z-10">
                <h3 className="font-serif text-2xl font-bold mb-2 text-foreground">{category.title}</h3>
                <p className="text-muted-foreground mb-4">{category.description}</p>
                <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Link to={category.link}>
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-secondary/20 rounded-2xl p-12 animate-fade-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Need a Custom Design?</h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our designers specialize in creating unique pieces for any occasion. Let's bring your vision to life.
          </p>
          <Button asChild size="lg">
            <Link to="/custom-design">
              Start Your Design
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Events;
