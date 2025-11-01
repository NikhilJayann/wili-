import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  // Sample products data
  const products = [
    {
      id: 1,
      name: "Elegant Evening Gown",
      category: "women",
      price: 1299,
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
      tag: "New Arrival",
    },
    {
      id: 2,
      name: "Classic Wedding Suit",
      category: "men",
      price: 899,
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
      tag: "Bestseller",
    },
    {
      id: 3,
      name: "Bridal Lehenga",
      category: "women",
      price: 2499,
      image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&q=80",
      tag: "Premium",
    },
    {
      id: 4,
      name: "Designer Sherwani",
      category: "men",
      price: 1799,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      tag: "Premium",
    },
    {
      id: 5,
      name: "Cocktail Dress",
      category: "women",
      price: 799,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
      tag: "New Arrival",
    },
    {
      id: 6,
      name: "Corporate Blazer",
      category: "men",
      price: 649,
      image: "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=800&q=80",
      tag: null,
    },
  ];

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "all" && product.category !== selectedCategory) return false;
    if (priceFilter === "under1000" && product.price >= 1000) return false;
    if (priceFilter === "1000to2000" && (product.price < 1000 || product.price > 2000)) return false;
    if (priceFilter === "above2000" && product.price <= 2000) return false;
    return true;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Our Collection</h1>
          <p className="text-lg text-muted-foreground">
            Discover exquisite designs crafted with passion and precision
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="women">Women's Wear</SelectItem>
              <SelectItem value="men">Men's Wear</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="under1000">Under $1000</SelectItem>
              <SelectItem value="1000to2000">$1000 - $2000</SelectItem>
              <SelectItem value="above2000">Above $2000</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {product.tag && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                      {product.tag}
                    </Badge>
                  )}
                </div>
                <CardContent className="pt-6">
                  <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary">${product.price}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">
                    View Details
                  </Button>
                </CardFooter>
              </Link>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
