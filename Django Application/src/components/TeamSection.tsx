import { Linkedin, Github, Twitter } from "lucide-react";
import teamMember1 from "@/assets/team-member-1.jpg";
import teamMember2 from "@/assets/team-member-2.jpg";
import teamMember3 from "@/assets/team-member-3.jpg";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Alex Rodriguez",
      role: "Lead AI Engineer",
      bio: "PhD in Computer Vision with 8+ years in deep learning. Previously at Google AI, specializing in generative adversarial networks and detection algorithms.",
      image: teamMember1,
      social: {
        linkedin: "https://linkedin.com/in/alexrodriguez",
        github: "https://github.com/alexrodriguez",
        twitter: "https://twitter.com/alexrodriguez"
      }
    },
    {
      name: "Sarah Chen",
      role: "Data Science Director",
      bio: "Former Netflix ML researcher with expertise in video analysis and temporal modeling. MIT graduate with focus on computer vision and neural networks.",
      image: teamMember2,
      social: {
        linkedin: "https://linkedin.com/in/sarahchen",
        github: "https://github.com/sarahchen",
        twitter: "https://twitter.com/sarahchen"
      }
    },
    {
      name: "Marcus Thompson",
      role: "Security Architect",
      bio: "Cybersecurity expert with 10+ years fighting digital threats. Former NSA analyst specializing in media forensics and deepfake countermeasures.",
      image: teamMember3,
      social: {
        linkedin: "https://linkedin.com/in/marcusthompson",
        github: "https://github.com/marcusthompson",
        twitter: "https://twitter.com/marcusthompson"
      }
    }
  ];

  return (
    <section id="team" className="py-20 gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Meet Our Expert Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Leading researchers and engineers dedicated to advancing deepfake detection technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-neural transition-all duration-500 group border border-border/50 transform-gpu hover:scale-105 hover:-rotate-1"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <div className="text-primary font-medium mb-4">{member.role}</div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {member.bio}
                </p>
                
                {/* Social Media Icons */}
                <div className="flex space-x-4">
                  <a 
                    href={member.social.linkedin}
                    className="p-2 rounded-full bg-secondary hover:bg-primary transition-colors duration-300 group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5 text-secondary-foreground group-hover:text-primary-foreground" />
                  </a>
                  <a 
                    href={member.social.github}
                    className="p-2 rounded-full bg-secondary hover:bg-primary transition-colors duration-300 group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-5 w-5 text-secondary-foreground group-hover:text-primary-foreground" />
                  </a>
                  <a 
                    href={member.social.twitter}
                    className="p-2 rounded-full bg-secondary hover:bg-primary transition-colors duration-300 group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="h-5 w-5 text-secondary-foreground group-hover:text-primary-foreground" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;