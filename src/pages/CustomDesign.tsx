import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Palette, Ruler, Upload, Sparkles } from "lucide-react";
import customDesignImage from "@/assets/custom-design.jpg";
import { useToast } from "@/hooks/use-toast";

const CustomDesign = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    occasion: "",
    fabric: "",
    color: "",
    measurements: "",
    description: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "Our design team will contact you within 24 hours.",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Design Your Dream Dress</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Share your vision with us, and our expert designers will bring it to life with precision and artistry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="animate-slide-up">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Custom Design Form</CardTitle>
                <CardDescription>Fill in the details to get started with your custom design</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Design Preferences */}
                  <div className="space-y-4">
                    <div>
                      <Label>Gender *</Label>
                      <RadioGroup value={formData.gender} onValueChange={(value) => handleChange("gender", value)}>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="women" id="women" />
                            <Label htmlFor="women">Women's Wear</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="men" id="men" />
                            <Label htmlFor="men">Men's Wear</Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <div>
                      <Label htmlFor="occasion">Occasion *</Label>
                      <Select value={formData.occasion} onValueChange={(value) => handleChange("occasion", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select occasion" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wedding">Wedding</SelectItem>
                          <SelectItem value="engagement">Engagement</SelectItem>
                          <SelectItem value="reception">Reception</SelectItem>
                          <SelectItem value="party">Party</SelectItem>
                          <SelectItem value="corporate">Corporate Event</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fabric">Preferred Fabric</Label>
                        <Select value={formData.fabric} onValueChange={(value) => handleChange("fabric", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select fabric" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="silk">Silk</SelectItem>
                            <SelectItem value="velvet">Velvet</SelectItem>
                            <SelectItem value="cotton">Cotton</SelectItem>
                            <SelectItem value="linen">Linen</SelectItem>
                            <SelectItem value="chiffon">Chiffon</SelectItem>
                            <SelectItem value="designer">Designer's Choice</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="color">Preferred Color</Label>
                        <Input
                          id="color"
                          placeholder="e.g., Gold, Ivory, Navy"
                          value={formData.color}
                          onChange={(e) => handleChange("color", e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="budget">Budget Range</Label>
                      <Select value={formData.budget} onValueChange={(value) => handleChange("budget", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                          <SelectItem value="1000-2000">$1,000 - $2,000</SelectItem>
                          <SelectItem value="2000-5000">$2,000 - $5,000</SelectItem>
                          <SelectItem value="5000+">$5,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="description">Design Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe your vision, style preferences, and any specific details..."
                        value={formData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        rows={4}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="measurements">Measurements (Optional)</Label>
                      <Textarea
                        id="measurements"
                        placeholder="Enter your measurements or schedule a fitting"
                        value={formData.measurements}
                        onChange={(e) => handleChange("measurements", e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label>Upload Inspiration Images (Optional)</Label>
                      <div className="mt-2 border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Submit Design Request
                    <Sparkles className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Info Section */}
          <div className="space-y-6 animate-scale-in">
            <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
              <img src={customDesignImage} alt="Custom Design" className="w-full h-full object-cover" />
            </div>

            <div className="space-y-4">
              <Card className="border-none shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-primary/10 p-3">
                      <Palette className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Personalized Design</h3>
                      <p className="text-sm text-muted-foreground">
                        Work directly with our designers to create a unique piece that reflects your style
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-primary/10 p-3">
                      <Ruler className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Perfect Fit</h3>
                      <p className="text-sm text-muted-foreground">
                        Expert tailoring ensures your dress fits perfectly with precise measurements
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-primary/10 p-3">
                      <Sparkles className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Premium Materials</h3>
                      <p className="text-sm text-muted-foreground">
                        Choose from the finest fabrics and embellishments for an exquisite finish
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomDesign;
