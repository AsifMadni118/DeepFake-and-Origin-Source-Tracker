  // import { useState } from "react";
  // import { useNavigate } from "react-router-dom";
  // import { Upload, Play, FileVideo } from "lucide-react";
  // import { Button } from "@/components/ui/button";

  // const HeroSection = () => {
  //   const navigate = useNavigate();
  //   const [dragOver, setDragOver] = useState(false);

  //   const handleDragOver = (e: React.DragEvent) => {
  //     e.preventDefault();
  //     setDragOver(true);
  //   };

  //   const handleDragLeave = (e: React.DragEvent) => {
  //     e.preventDefault();
  //     setDragOver(false);
  //   };

  //   const handleDrop = (e: React.DragEvent) => {
  //     e.preventDefault();
  //     setDragOver(false);
  //     // Handle file drop logic here
  //   };

  //   const handleAnalyzeVideo = () => {
  //     navigate("/results");
  //   };

  //   return (
  //     <section id="home" className="gradient-hero min-h-screen pt-20 relative overflow-hidden">
  //       {/* Neural Network Background */}
  //       <div className="absolute inset-0 opacity-20">
  //         <svg className="w-full h-full" viewBox="0 0 1200 800">
  //           <defs>
  //             <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
  //               <stop offset="0%" stopColor="hsl(var(--neural-node))" stopOpacity="0.8"/>
  //               <stop offset="100%" stopColor="hsl(var(--neural-node))" stopOpacity="0.2"/>
  //             </radialGradient>
  //           </defs>
            
  //           {/* Neural nodes */}
  //           <circle cx="200" cy="150" r="4" fill="url(#nodeGrad)" className="neural-pulse" />
  //           <circle cx="400" cy="200" r="6" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "0.5s"}} />
  //           <circle cx="600" cy="180" r="5" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "1s"}} />
  //           <circle cx="800" cy="220" r="4" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "1.5s"}} />
  //           <circle cx="1000" cy="160" r="6" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "2s"}} />
            
  //           <circle cx="300" cy="400" r="5" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "0.3s"}} />
  //           <circle cx="500" cy="450" r="4" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "0.8s"}} />
  //           <circle cx="700" cy="420" r="6" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "1.3s"}} />
  //           <circle cx="900" cy="480" r="5" fill="url(#nodeGrad)" className="neural-pulse" style={{animationDelay: "1.8s"}} />
            
  //           {/* Neural connections */}
  //           <line x1="200" y1="150" x2="400" y2="200" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
  //           <line x1="400" y1="200" x2="600" y2="180" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
  //           <line x1="600" y1="180" x2="800" y2="220" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
  //           <line x1="800" y1="220" x2="1000" y2="160" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
            
  //           <line x1="300" y1="400" x2="500" y2="450" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
  //           <line x1="500" y1="450" x2="700" y2="420" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
  //           <line x1="700" y1="420" x2="900" y2="480" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.6" />
            
  //           {/* Vertical connections */}
  //           <line x1="400" y1="200" x2="300" y2="400" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.4" />
  //           <line x1="600" y1="180" x2="500" y2="450" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.4" />
  //           <line x1="800" y1="220" x2="700" y2="420" stroke="hsl(var(--neural-connection))" strokeWidth="1" opacity="0.4" />
  //         </svg>
  //       </div>

  //       <div className="container mx-auto px-6 py-20 relative z-10">
  //         <div className="max-w-6xl mx-auto">
  //           <div className="text-center mb-16">
  //             <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient float">
  //               Advanced Deepfake Detection Technology
  //             </h1>
  //             <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
  //               Protect yourself from AI-generated content with our cutting-edge detection algorithms. 
  //               Upload a video and discover if it's authentic or artificially generated.
  //             </p>
  //           </div>

  //           {/* File Upload Area */}
  //           <div className="max-w-2xl mx-auto">
  //             <div 
  //               className={`upload-area rounded-xl p-12 text-center transition-all duration-300 ${dragOver ? 'drag-over' : ''}`}
  //               onDragOver={handleDragOver}
  //               onDragLeave={handleDragLeave}
  //               onDrop={handleDrop}
  //             >
  //               <div className="flex flex-col items-center space-y-6">
  //                 <div className="p-6 rounded-full bg-primary/10 shadow-neural">
  //                   <Upload className="h-12 w-12 text-primary" />
  //                 </div>
                  
  //                 <div>
  //                   <h3 className="text-2xl font-semibold mb-2">Upload Video for Analysis</h3>
  //                   <p className="text-muted-foreground mb-6">
  //                     Drag and drop your video file here, or click to browse
  //                   </p>
  //                 </div>

  //                 <div className="flex items-center space-x-4 mb-6">
  //                   <FileVideo className="h-5 w-5 text-muted-foreground" />
  //                   <span className="text-sm text-muted-foreground">
  //                     Supports MP4, AVI, MOV files up to 100MB
  //                   </span>
  //                 </div>

  //                 <Button 
  //                   onClick={handleAnalyzeVideo}
  //                   size="lg" 
  //                   className="gradient-primary shadow-glow hover:shadow-neural transition-all duration-300 text-lg px-8 py-4"
  //                 >
  //                   <Play className="mr-2 h-5 w-5" />
  //                   Analyze Video
  //                 </Button>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </section>
  //   );
  // };

  // export default HeroSection;

  import { useState } from "react";
  import { useNavigate } from "react-router-dom";
  import { Upload, Play } from "lucide-react";
  import { Button } from "@/components/ui/button";
  import axios from "axios";

  const HeroSection = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const uploadedFile = e.target.files?.[0];
      if (uploadedFile) {
        setFile(uploadedFile);
        setPreview(URL.createObjectURL(uploadedFile));
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      const uploadedFile = e.dataTransfer.files[0];
      if (uploadedFile) {
        setFile(uploadedFile);
        setPreview(URL.createObjectURL(uploadedFile));
      }
    };

    const handleAnalyzeVideo = async () => {
      if (!file) {
        alert("Please upload a video first");
        return;
      }
      setLoading(true);

      const formData = new FormData();
      formData.append("upload_video_file", file);
      formData.append("sequence_length", "10"); // fixed

      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/predict2/`, {
          method: "POST",
          body: formData,
          // Note: Don't set Content-Type header for FormData, browser will set it automatically
        });
        const data = await res.json(); // <-- parse JSON
  console.log(data);
  localStorage.setItem("lastResult", JSON.stringify(data));
  navigate("/results", { state: data });


        // Store result in localStorage for reload safety
        
      } catch (err) {
        console.error("Error uploading video", err);
        alert("Error analyzing video");
      } finally {
        setLoading(false);
      }
    };

    return (
      <section className="gradient-hero min-h-screen pt-20 relative overflow-hidden">
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient float">
              Advanced Deepfake Detection Technology
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12">
              Upload a video and discover if it's authentic or artificially generated.
            </p>

            {/* Upload area */}
            <div
              className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="videoInput"
              />
              <label htmlFor="videoInput">
                <div className="flex flex-col items-center space-y-4">
                  <Upload className="h-10 w-10 text-primary" />
                  <span className="text-lg font-medium">Drag & drop or click to upload</span>
                </div>
              </label>
            </div>

            {/* Preview */}
            {preview && (
              <div className="mt-6 flex justify-center">
                <div className="w-[500px] h-[500px] rounded-lg overflow-hidden shadow-lg">
                  <video src={preview} controls className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* Analyze Button */}
            <div className="flex justify-center mt-6">
              <Button
                onClick={handleAnalyzeVideo}
                size="lg"
                disabled={loading}
                className="gradient-primary shadow-glow text-lg px-8 py-4"
              >
                <Play className="mr-2 h-5 w-5" />
                {loading ? "Analyzing..." : "Analyze Video"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  };

  export default HeroSection;

