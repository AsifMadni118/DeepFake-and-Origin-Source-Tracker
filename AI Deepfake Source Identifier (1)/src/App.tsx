import { useState } from 'react';
import { Upload, Video, AlertCircle, CheckCircle, Loader2, ExternalLink } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Alert, AlertDescription } from './components/ui/alert';
import { Progress } from './components/ui/progress';
import { Badge } from './components/ui/badge';
import { UploadZone } from './components/UploadZone';
import { AnalysisResults } from './components/AnalysisResults';
import { projectId, publicAnonKey } from './utils/supabase/info';

interface OriginalSource {
  platform: string;
  title: string;
  url: string;
  uploadDate: string;
  matchConfidence: number;
  channelName: string;
  viewCount: string;
  description: string;
  thumbnail: string;
}

interface VideoOriginSpread {
  platform: string;
  isOriginPlatform: boolean;
  isNewsOutlet?: boolean;
  title: string;
  url: string;
  firstSeenDate: string;
  accountName: string;
  estimatedReach: string;
  spreadConfidence: number;
  spreadDescription: string;
  thumbnail: string;
}

interface AnalysisResult {
  isDeepfake: boolean;
  confidence: number;
  detectedPerson?: string;
  originalSources: OriginalSource[];
  videoOriginAndSpread?: VideoOriginSpread[];
  analysisDetails?: {
    facialInconsistencies: number;
    temporalArtifacts: number;
    compressionAnomalies: number;
  };
  reasoning?: string;
}

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const analyzeVideo = async () => {
    if (!selectedFile) return;

    setAnalyzing(true);
    setProgress(0);
    setError(null);

    try {
      // Simulate upload progress
      setProgress(20);

      const formData = new FormData();
      formData.append('video', selectedFile);

      setProgress(40);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-253384c4/analyze-deepfake`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: formData,
        }
      );

      setProgress(80);

      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = 'Analysis failed';
        try {
          const errorData = JSON.parse(errorText);
          errorMessage = errorData.error || errorData.details || errorMessage;
        } catch {
          errorMessage = errorText || errorMessage;
        }
        console.error('Server error response:', errorText);
        throw new Error(errorMessage);
      }

      const analysisResult: AnalysisResult = await response.json();
      setResult(analysisResult);
      setProgress(100);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze video');
    } finally {
      setAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-blue-900">DeepFake Origin Tracker</h1>
          </div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Upload ANY deepfake video to detect manipulation and track where it FIRST appeared online - Instagram, Twitter, YouTube, TikTok, or any website. Works for all people, not just celebrities.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Upload Section */}
          {!result && (
            <UploadZone
              selectedFile={selectedFile}
              onFileSelect={handleFileSelect}
              analyzing={analyzing}
            />
          )}

          {/* Analysis Progress */}
          {analyzing && (
            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                  <h3 className="text-slate-900">
                    Analyzing Video...
                  </h3>
                </div>
                <Progress value={progress} className="h-2" />
                <div className="text-slate-600 space-y-1">
                  {progress >= 20 && progress < 40 && (
                    <p>• Uploading video to secure server...</p>
                  )}
                  {progress >= 40 && progress < 80 && (
                    <>
                      <p>• Running AI deepfake detection...</p>
                      <p>• Extracting video fingerprint...</p>
                      <p>• Searching YouTube, Google, and other platforms...</p>
                    </>
                  )}
                  {progress >= 80 && (
                    <p>• Compiling results...</p>
                  )}
                </div>
              </div>
            </Card>
          )}

          {/* Error Display */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Analysis Button */}
          {selectedFile && !analyzing && !result && (
            <div className="flex justify-center">
              <Button onClick={analyzeVideo} size="lg" className="gap-2">
                <CheckCircle className="w-5 h-5" />
                Analyze for Deepfake & Find Source
              </Button>
            </div>
          )}

          {/* Results Section */}
          {result && (
            <>
              <AnalysisResults result={result} fileName={selectedFile?.name || 'video'} />
              
              <div className="flex justify-center">
                <Button onClick={resetAnalysis} variant="outline" size="lg">
                  Analyze Another Video
                </Button>
              </div>
            </>
          )}

          {/* Info Section */}
          {!result && !analyzing && (
            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="space-y-3">
                <h3 className="text-blue-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  How It Works
                </h3>
                <ul className="text-blue-800 space-y-2 ml-6">
                  <li>• <strong>AI Detection:</strong> Analyzes facial movements, lighting, and artifacts to detect deepfakes</li>
                  <li>• <strong>Person Recognition:</strong> Works with ANY person </li>
                  <li>• <strong>Origin Tracking:</strong> Finds where this video FIRST appeared online (Instagram, Twitter, YouTube, etc.)</li>
                  <li>• <strong>Spread Analysis:</strong> Tracks how the video went viral across platforms with dates and reach estimates</li>
                </ul>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}