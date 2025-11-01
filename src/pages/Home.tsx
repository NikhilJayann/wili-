import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, Users, Award } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";
import womensImage from "@/assets/womens-collection.jpg";
import mensImage from "@/assets/mens-collection.jpg";

const Home = () => {
  const categories = [
    {
      title: "Women's Collection",
      image: womensImage,
      description: "Elegant dresses for every occasion",
      link: "/shop?category=women",
    },
    {
      title: "Men's Collection",
      image: mensImage,
      description: "Sophisticated tailored suits",
      link: "/shop?category=men",
    },
  ];

  const features = [
    {
      icon: Sparkles,
      title: "Custom Design",
      description: "Your vision brought to life by expert designers",
    },
    {
      icon: Users,
      title: "Expert Tailoring",
      description: "Perfect fit guaranteed with precise measurements",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Finest fabrics and craftsmanship",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Crafting Elegance,
              <br />
              <span className="text-primary">Defining Style</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Premium custom-designed dresses for those who appreciate timeless elegance and impeccable craftsmanship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base">
                <Link to="/custom-design">
                  Design Your Dress
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link to="/shop">Explore Collection</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Collections</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated collections designed for the modern gentleman and elegant lady
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-lg aspect-[3/4] animate-scale-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent flex items-end">
                  <div className="p-8 w-full">
                    <h3 className="font-serif text-3xl font-bold mb-2 text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <span className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Explore Collection
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Create Your Perfect Dress?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a consultation with our expert designers and bring your vision to life
            </p>
            <Button asChild size="lg" className="text-base">
              <Link to="/contact">
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
