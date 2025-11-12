import { useState } from "react";
import { ChevronLeft, ChevronRight, AlertTriangle, DollarSign, Vote, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import news3 from "@/assets/news-3.jpg";

const NewsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const newsItems = [
    {
      id: 1,
      title: "Taylor Swift Deepfake Images Spark Congressional Action",
      description: "Following viral AI-generated explicit images of the pop star, lawmakers call for immediate federal legislation to combat non-consensual deepfakes and protect victims.",
      image: news1,
      category: "Legislative Response",
      icon: DollarSign,
      stats: "100M+ Views",
      date: "January 2024"
    },
    {
      id: 2,
      title: "Hong Kong Bank Loses $25M to AI Voice Clone Scam",
      description: "Criminals used deepfake technology to impersonate company executives in video calls, tricking employees into authorizing fraudulent wire transfers in sophisticated heist.",
      image: news2,
      category: "Financial Crime",
      icon: Vote,
      stats: "$25M Stolen",
      date: "February 2024"
    },
    {
      id: 3,
      title: "Meta Removes 2 Million Deepfake Accounts in Q4 2023",
      description: "Social media giant reports massive enforcement action against AI-generated profiles used for misinformation, romance scams, and political manipulation campaigns.",
      image: news3,
      category: "Platform Security",
      icon: Users,
      stats: "2M+ Removed",
      date: "December 2023"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % newsItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-red-900/10 to-orange-900/10 border-y border-border/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <AlertTriangle className="h-12 w-12 text-red-500 mr-4 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Deepfake Crisis: Current Threats
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about the latest deepfake incidents and their devastating impact on society, 
            politics, and the global economy.
          </p>
        </div>

        {/* News Slider */}
        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {newsItems.map((item, index) => (
                <div key={item.id} className="min-w-full">
                  <div className="grid md:grid-cols-2 gap-0 bg-card border border-border/50">
                    {/* Image Side */}
                    <div className="relative overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-80 md:h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <item.icon className="h-5 w-5 text-red-400" />
                          <span className="text-red-400 font-medium text-sm">{item.category}</span>
                          <span className="text-white/70 text-sm">{item.date}</span>
                        </div>
                        <div className="bg-red-500/20 backdrop-blur-sm rounded-lg px-3 py-1 inline-block">
                          <span className="text-red-300 font-bold text-lg">{item.stats}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                        {item.description}
                      </p>
                      
                      {/* Impact Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-red-500/10 rounded-lg p-4 text-center border border-red-500/20">
                          <div className="text-red-400 font-bold text-xl">CRITICAL</div>
                          <div className="text-sm text-muted-foreground">Threat Level</div>
                        </div>
                        <div className="bg-orange-500/10 rounded-lg p-4 text-center border border-orange-500/20">
                          <div className="text-orange-400 font-bold text-xl">RISING</div>
                          <div className="text-sm text-muted-foreground">Trend Status</div>
                        </div>
                      </div>

                      <Button 
                        variant="outline" 
                        className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10"
                        onClick={() => window.open('https://www.reuters.com/technology/artificial-intelligence/', '_blank')}
                      >
                        Read Full Report
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm border-border/50 hover:bg-primary hover:text-primary-foreground shadow-lg z-10"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm border-border/50 hover:bg-primary hover:text-primary-foreground shadow-lg z-10"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {newsItems.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-primary scale-125' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-red-500/10 rounded-2xl p-8 border border-red-500/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-red-400">
              Don't Become a Victim
            </h3>
            <p className="text-muted-foreground mb-6">
              Protect yourself and your organization from deepfake threats. 
              Start using DeepGuard's advanced detection technology today.
            </p>
            <Button 
              className="gradient-primary shadow-glow hover:shadow-neural transition-all duration-300"
              onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Protection Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;