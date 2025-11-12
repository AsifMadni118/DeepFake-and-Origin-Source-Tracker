import { Brain, Cpu, Eye, Zap } from "lucide-react";

const Visualization3D = () => {
  return (
    <section id="technology" className="py-20 gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            AI-Powered Detection Engine
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our advanced neural network analyzes video frames in real-time, 
            detecting subtle inconsistencies that indicate deepfake manipulation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* 3D Deepfake Faces Model */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 animate-pulse"></div>
              <div className="deepfake-container relative w-full h-full">
                {/* Face grid showing real vs deepfake */}
                <div className="grid grid-cols-2 gap-2 p-4 h-full">
                  <div className="bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/50">
                    <div className="text-green-400 text-sm font-medium text-center">
                      <div className="w-12 h-12 bg-green-500/30 rounded-full mb-2 mx-auto"></div>
                      REAL
                    </div>
                  </div>
                  <div className="bg-red-500/20 rounded-lg flex items-center justify-center border border-red-500/50 deepfake-warning">
                    <div className="text-red-400 text-sm font-medium text-center">
                      <div className="w-12 h-12 bg-red-500/30 rounded-full mb-2 mx-auto glitch-effect"></div>
                      FAKE
                    </div>
                  </div>
                  <div className="bg-yellow-500/20 rounded-lg flex items-center justify-center border border-yellow-500/50">
                    <div className="text-yellow-400 text-sm font-medium text-center">
                      <div className="w-12 h-12 bg-yellow-500/30 rounded-full mb-2 mx-auto"></div>
                      ANALYZING
                    </div>
                  </div>
                  <div className="bg-red-500/20 rounded-lg flex items-center justify-center border border-red-500/50 deepfake-warning">
                    <div className="text-red-400 text-sm font-medium text-center">
                      <div className="w-12 h-12 bg-red-500/30 rounded-full mb-2 mx-auto glitch-effect"></div>
                      DEEPFAKE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Cube Visualization */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 perspective-1000">
              <div className="cube-container rotate-3d preserve-3d">
                {/* Front face */}
                <div className="cube-face front gradient-primary opacity-80 flex items-center justify-center">
                  <Brain className="h-16 w-16 text-primary-foreground" />
                </div>
                
                {/* Back face */}
                <div className="cube-face back bg-accent/80 flex items-center justify-center">
                  <Cpu className="h-16 w-16 text-accent-foreground" />
                </div>
                
                {/* Right face */}
                <div className="cube-face right bg-secondary/80 flex items-center justify-center">
                  <Eye className="h-16 w-16 text-secondary-foreground" />
                </div>
                
                {/* Left face */}
                <div className="cube-face left bg-muted/80 flex items-center justify-center">
                  <Zap className="h-16 w-16 text-muted-foreground" />
                </div>
                
                {/* Top face */}
                <div className="cube-face top gradient-animated opacity-70"></div>
                
                {/* Bottom face */}
                <div className="cube-face bottom bg-card/80"></div>
              </div>
            </div>
          </div>

          {/* Technology Explanation */}
          <div className="space-y-8">
            <div className="bg-card/50 rounded-xl p-6 backdrop-blur-sm border border-border/50 hover:shadow-card transition-all duration-300">
              <div className="flex items-center mb-4">
                <Brain className="h-8 w-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold">Deep Learning Analysis</h3>
              </div>
              <p className="text-muted-foreground">
                Our convolutional neural networks examine facial landmarks, 
                temporal consistency, and micro-expressions to identify artificial content.
              </p>
            </div>

            <div className="bg-card/50 rounded-xl p-6 backdrop-blur-sm border border-border/50 hover:shadow-card transition-all duration-300">
              <div className="flex items-center mb-4">
                <Cpu className="h-8 w-8 text-accent mr-3" />
                <h3 className="text-xl font-semibold">Real-time Processing</h3>
              </div>
              <p className="text-muted-foreground">
                Advanced GPU acceleration enables rapid analysis of video sequences, 
                providing results in seconds rather than minutes.
              </p>
            </div>

            <div className="bg-card/50 rounded-xl p-6 backdrop-blur-sm border border-border/50 hover:shadow-card transition-all duration-300">
              <div className="flex items-center mb-4">
                <Eye className="h-8 w-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold">Multi-Modal Detection</h3>
              </div>
              <p className="text-muted-foreground">
                Combines visual, temporal, and metadata analysis for comprehensive 
                deepfake detection with industry-leading accuracy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        .cube-container {
          position: relative;
          width: 200px;
          height: 200px;
          transform-style: preserve-3d;
        }
        
        .cube-face {
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid hsl(var(--border));
          border-radius: 12px;
        }
        
        .front {
          transform: rotateY(0deg) translateZ(100px);
        }
        
        .back {
          transform: rotateY(180deg) translateZ(100px);
        }
        
        .right {
          transform: rotateY(90deg) translateZ(100px);
        }
        
        .left {
          transform: rotateY(-90deg) translateZ(100px);
        }
        
        .top {
          transform: rotateX(90deg) translateZ(100px);
        }
        
        .bottom {
          transform: rotateX(-90deg) translateZ(100px);
        }

        .deepfake-container {
          animation: deepfake-scan 3s ease-in-out infinite;
        }

        .deepfake-warning {
          animation: warning-pulse 1.5s ease-in-out infinite;
        }

        .glitch-effect {
          animation: glitch 2s linear infinite;
        }

        @keyframes deepfake-scan {
          0%, 100% { transform: rotateY(0deg); }
          50% { transform: rotateY(10deg); }
        }

        @keyframes warning-pulse {
          0%, 100% { opacity: 0.6; box-shadow: 0 0 10px rgba(239, 68, 68, 0.3); }
          50% { opacity: 1; box-shadow: 0 0 20px rgba(239, 68, 68, 0.6); }
        }

        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          10% { transform: translate(-2px, 2px); }
          20% { transform: translate(2px, -2px); }
          30% { transform: translate(-2px, -2px); }
          40% { transform: translate(2px, 2px); }
          50% { transform: translate(-2px, 2px); }
          60% { transform: translate(2px, -2px); }
          70% { transform: translate(-2px, -2px); }
          80% { transform: translate(2px, 2px); }
          90% { transform: translate(-2px, 2px); }
        }
      `}</style>
    </section>
  );
};

export default Visualization3D;