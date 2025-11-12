// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Download, Share2, RotateCcw, AlertTriangle, CheckCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Navigation from "@/components/Navigation";

// const Results = () => {
//   const navigate = useNavigate();
//   const [isLoading, setIsLoading] = useState(true);
//   const [result, setResult] = useState<{
//     isReal: boolean;
//     confidence: number;
//     details: string[];
//   } | null>(null);

//   useEffect(() => {
//     // Simulate analysis processing
//     const timer = setTimeout(() => {
//       // Random result for demo
//       const isReal = Math.random() > 0.5;
//       const confidence = Math.random() * 20 + 80; // 80-100%
      
//       setResult({
//         isReal,
//         confidence: parseFloat(confidence.toFixed(1)),
//         details: [
//           "Frame-by-frame temporal consistency analysis completed",
//           "Facial landmark detection and verification performed",
//           "Neural network pattern recognition analysis",
//           "Audio-visual synchronization verification",
//           "Compression artifact analysis completed"
//         ]
//       });
//       setIsLoading(false);
//     }, 4000);

//     return () => clearTimeout(timer);
//   }, []);

//   const handleAnalyzeAnother = () => {
//     navigate("/");
//   };

//   const handleDownloadReport = () => {
//     // Generate PDF report (mock)
//     alert("PDF report generation would be implemented here");
//   };

//   const handleShareResults = () => {
//     // Social sharing (mock)
//     alert("Social sharing would be implemented here");
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-background">
//         <Navigation />
//         <div className="pt-20 min-h-screen flex items-center justify-center">
//           <div className="text-center">
//             <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
//             <h2 className="text-2xl font-bold mb-4">Analyzing Video...</h2>
//             <p className="text-muted-foreground">Please wait while our AI processes your video</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navigation />
      
//       <div className="pt-20 py-12">
//         <div className="container mx-auto px-6">
//           <div className="max-w-6xl mx-auto">
            
//             {/* Results Header */}
//             <div className="text-center mb-12">
//               <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
//                 Analysis Complete
//               </h1>
//               <p className="text-xl text-muted-foreground">
//                 Our AI has finished analyzing your video
//               </p>
//             </div>

//             {/* Main Results Display */}
//             <div className="grid lg:grid-cols-2 gap-8 mb-12">
              
//               {/* Video Preview */}
//               <div className="bg-card rounded-xl p-8 border border-border/50">
//                 <h3 className="text-xl font-semibold mb-6">Original Video</h3>
//                 <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
//                   <div className="text-center">
//                     <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                       <AlertTriangle className="h-8 w-8 text-primary" />
//                     </div>
//                     <p className="text-muted-foreground">Video Preview</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Detection Visualization */}
//               <div className="bg-card rounded-xl p-8 border border-border/50">
//                 <h3 className="text-xl font-semibold mb-6">Detection Analysis</h3>
//                 <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
//                   <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
//                   <div className="text-center relative z-10">
//                     <div className="w-20 h-20 rounded-full border-4 border-primary animate-spin mb-4 mx-auto"></div>
//                     <p className="text-muted-foreground">AI Analysis Visualization</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Results Summary */}
//             <div className="bg-card rounded-xl p-8 border border-border/50 mb-8">
//               <div className="text-center mb-8">
//                 <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${
//                   result?.isReal 
//                     ? 'bg-green-500/10 border-4 border-green-500/30' 
//                     : 'bg-red-500/10 border-4 border-red-500/30'
//                 }`}>
//                   {result?.isReal ? (
//                     <CheckCircle className="h-12 w-12 text-green-400" />
//                   ) : (
//                     <AlertTriangle className="h-12 w-12 text-red-400" />
//                   )}
//                 </div>
                
//                 <h2 className={`text-6xl font-bold mb-4 ${
//                   result?.isReal ? 'text-green-400' : 'text-red-400'
//                 }`}>
//                   {result?.isReal ? 'REAL' : 'FAKE'}
//                 </h2>
                
//                 <p className="text-2xl text-muted-foreground mb-6">
//                   {result?.confidence}% confidence
//                 </p>
                
//                 <div className="w-full bg-muted rounded-full h-4 mb-6">
//                   <div 
//                     className={`h-4 rounded-full transition-all duration-1000 ${
//                       result?.isReal ? 'bg-green-400' : 'bg-red-400'
//                     }`}
//                     style={{ width: `${result?.confidence}%` }}
//                   ></div>
//                 </div>
//               </div>

//               {/* Technical Details */}
//               <div className="grid md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="font-semibold mb-4">Analysis Details:</h4>
//                   <ul className="space-y-2">
//                     {result?.details.map((detail, index) => (
//                       <li key={index} className="flex items-center text-sm text-muted-foreground">
//                         <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
//                         {detail}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
                
//                 <div>
//                   <h4 className="font-semibold mb-4">Processing Stats:</h4>
//                   <div className="space-y-3">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Frames Analyzed:</span>
//                       <span className="font-medium">10</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Processing Time:</span>
//                       <span className="font-medium">3.2 seconds</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Model Version:</span>
//                       <span className="font-medium">DeepGuard v2.1</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-wrap gap-4 justify-center">
//               <Button 
//                 onClick={handleAnalyzeAnother}
//                 size="lg" 
//                 className="gradient-primary shadow-glow hover:shadow-neural transition-all duration-300"
//               >
//                 <RotateCcw className="mr-2 h-5 w-5" />
//                 Analyze Another Video
//               </Button>
              
//               <Button 
//                 onClick={handleDownloadReport}
//                 variant="outline" 
//                 size="lg"
//                 className="border-primary/50 text-primary hover:bg-primary/10"
//               >
//                 <Download className="mr-2 h-5 w-5" />
//                 Download Report
//               </Button>
              
//               <Button 
//                 onClick={handleShareResults}
//                 variant="outline" 
//                 size="lg"
//                 className="border-primary/50 text-primary hover:bg-primary/10"
//               >
//                 <Share2 className="mr-2 h-5 w-5" />
//                 Share Results
//               </Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Results;

import { useLocation, useNavigate } from "react-router-dom";
import { Home, ThumbsUp, ThumbsDown, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Get data from state or localStorage (reload safe)
  const data = location.state || JSON.parse(localStorage.getItem("lastResult") || "null");

  useEffect(() => {
    // Simulate loading for better UX
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleGoHome = () => {
    navigate("/");
  };

  const handleAnalyzeAnother = () => {
    navigate("/");
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ThumbsDown className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-4">No Results Found</h2>
          <p className="text-muted-foreground mb-6">
            It seems like there are no analysis results available. Please upload a video to get started.
          </p>
          <Button onClick={handleGoHome} className="gradient-primary">
            <Home className="mr-2 h-5 w-5" />
            Go Back Home
          </Button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold mb-2">Loading Results...</h2>
          <p className="text-muted-foreground">Preparing your analysis</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${
              data.output === "REAL" 
                ? 'bg-green-500/10 border-4 border-green-500/30 shadow-green-glow' 
                : 'bg-red-500/10 border-4 border-red-500/30 shadow-red-glow'
            }`}>
              {data.output === "REAL" ? (
                <ThumbsUp className="h-12 w-12 text-green-400" />
              ) : (
                <ThumbsDown className="h-12 w-12 text-red-400" />
              )}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">
              Analysis Complete
            </h1>
            
            <h2 className={`text-5xl font-bold mb-4 ${data.output === "REAL" ? 'text-green-400' : 'text-red-400'}`}>
              {data.output}
            </h2>
          </div>

          {/* Video Preview */}
          <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-card mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-center">Original Video</h3>
            <div className="aspect-video bg-muted rounded-xl overflow-hidden shadow-lg">
              <video
                src={`${import.meta.env.VITE_API_URL}/media/${data.original_video}`}
                controls
                className="w-full h-full object-contain bg-black"
              />
            </div>
          </div>

          {/* Face Cropped Frames */}
          {data.faces_cropped_images?.length > 0 && (
            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-card mb-12">
              <h3 className="text-2xl font-semibold mb-6 text-center">Detected Faces</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.faces_cropped_images.map((img: string, i: number) => (
                  <div 
                    key={i} 
                    className="group relative overflow-hidden rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    <img
                      src={`${import.meta.env.VITE_API_URL}/uploaded_images/${img}`}
                      className="w-full h-48 object-cover group-hover:brightness-110 transition-all duration-300"
                      alt={`Detected face ${i+1}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-sm font-medium">Face {i+1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Preprocessed Frames */}
          {data.preprocessed_images?.length > 0 && (
            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-card mb-12">
              <h3 className="text-2xl font-semibold mb-6 text-center">Processed Frames</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data.preprocessed_images.map((img: string, i: number) => (
                  <div 
                    key={i} 
                    className="group relative overflow-hidden rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    <img
                      src={`${import.meta.env.VITE_API_URL}/uploaded_images/${img}`}
                      className="w-full h-48 object-cover group-hover:brightness-110 transition-all duration-300"
                      alt={`Processed frame ${i+1}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white text-sm font-medium">Frame {i+1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={handleAnalyzeAnother}
              size="lg" 
              className="gradient-primary shadow-glow hover:shadow-neural transition-all duration-300"
            >
              <RotateCcw className="mr-2 h-5 w-5" />
              Analyze Another Video
            </Button>

            <Button 
              onClick={handleGoHome}
              variant="outline" 
              size="lg"
              className="border-primary/50 text-primary hover:bg-primary/10"
            >
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;