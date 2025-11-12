import { AlertTriangle, Shield, Search } from "lucide-react";

const InfoSection = () => {
  const infoCards = [
    {
      icon: Search,
      title: "What are Deepfakes?",
      description: "Deepfakes are AI-generated videos that replace a person's appearance with someone else's likeness using deep learning algorithms. They can be used to create realistic but false content."
    },
    {
      icon: AlertTriangle,
      title: "Why are they dangerous?",
      description: "Deepfakes can spread misinformation, damage reputations, facilitate fraud, and undermine trust in digital media. They pose serious threats to society, politics, and individual privacy."
    },
    {
      icon: Shield,
      title: "How our detection works?",
      description: "Our AI analyzes facial inconsistencies, temporal irregularities, and compression artifacts. We use ensemble models trained on millions of samples to achieve 99.2% accuracy."
    }
  ];

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Understanding Deepfake Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about the challenges and solutions in digital content authenticity
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {infoCards.map((card, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 shadow-card hover:shadow-neural transition-all duration-500 border border-border/50 group transform-gpu hover:scale-105 hover:rotate-1"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="p-4 rounded-full gradient-primary shadow-glow group-hover:shadow-neural transition-all duration-300">
                  <card.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                
                <h3 className="text-2xl font-bold">{card.title}</h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

       {/* Statistics Section */}
<div className="mt-20 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 border border-border/50">
  <div className="grid md:grid-cols-3 gap-8 text-center">
    <div>
      <div className="text-3xl font-bold text-primary mb-2">94%</div>
      <div className="text-muted-foreground">Detection Accuracy</div>
    </div>
    <div>
      <div className="text-3xl font-bold text-accent mb-2">50+</div>
      <div className="text-muted-foreground">Videos Analyzed</div>
    </div>
    <div>
      <div className="text-3xl font-bold text-primary mb-2">24/7</div>
      <div className="text-muted-foreground">System Availability</div>
    </div>
  </div>
</div>
      </div>
    </section>
  );
};

export default InfoSection;