import { AlertTriangle, CheckCircle, ExternalLink, Youtube, Globe, Search, TrendingUp, Star, Instagram, Twitter, Facebook, MessageCircle, Newspaper } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { SpreadGraph } from './SpreadGraph';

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

interface AnalysisResultsProps {
  result: AnalysisResult;
  fileName: string;
}

export function AnalysisResults({ result, fileName }: AnalysisResultsProps) {
  const getPlatformIcon = (platform: string) => {
    const platformLower = platform.toLowerCase();
    
    if (platformLower.includes('youtube')) {
      return <Youtube className="w-5 h-5" />;
    }
    if (platformLower.includes('instagram')) {
      return <Instagram className="w-5 h-5" />;
    }
    if (platformLower.includes('twitter') || platformLower === 'x') {
      return <Twitter className="w-5 h-5" />;
    }
    if (platformLower.includes('facebook')) {
      return <Facebook className="w-5 h-5" />;
    }
    if (platformLower.includes('reddit')) {
      return <MessageCircle className="w-5 h-5" />;
    }
    if (platformLower.includes('tiktok')) {
      return <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
    }
    if (platformLower.includes('bbc') || platformLower.includes('cnn') || platformLower.includes('guardian') || platformLower.includes('reuters') || platformLower.includes('news')) {
      return <Newspaper className="w-5 h-5" />;
    }
    if (platformLower.includes('google')) {
      return <Search className="w-5 h-5" />;
    }
    
    return <Globe className="w-5 h-5" />;
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'youtube':
        return 'bg-red-500';
      case 'google':
        return 'bg-blue-500';
      case 'twitter':
      case 'x':
        return 'bg-sky-500';
      case 'facebook':
        return 'bg-blue-600';
      case 'instagram':
        return 'bg-pink-500';
      case 'tiktok':
        return 'bg-black';
      case 'reddit':
        return 'bg-orange-500';
      default:
        return 'bg-slate-500';
    }
  };

  // Render a small platform badge. Prefer a favicon for real brand logos (via Google's favicon service)
  // and fall back to the lucide icon if the favicon can't be loaded.
  const PlatformBadge = ({ item }: { item: VideoOriginSpread }) => {
    const platformName = item.platform || '';
    let faviconUrl: string | null = null;

    try {
      if (item.url) {
        const hostname = new URL(item.url).hostname;
        if (hostname) {
          // Google favicon service (sz=32 gives a reasonably sized square favicon)
          faviconUrl = `https://www.google.com/s2/favicons?domain=${hostname}&sz=32`;
        }
      }
    } catch (err) {
      faviconUrl = null;
    }

    return (
      <div className={`absolute top-2 left-2 ${getPlatformColor(platformName)} text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs`}>
        {faviconUrl ? (
          <ImageWithFallback src={faviconUrl} alt={`${platformName} logo`} className="w-4 h-4 rounded-sm bg-white/10" />
        ) : (
          // fallback to the existing icon set
          getPlatformIcon(platformName)
        )}
        <span>{platformName}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Detection Result */}
      <Card className={`p-6 ${result.isDeepfake ? 'border-2 border-red-300 bg-red-50' : 'border-2 border-green-300 bg-green-50'}`}>
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-full ${result.isDeepfake ? 'bg-red-600' : 'bg-green-600'}`}>
            {result.isDeepfake ? (
              <AlertTriangle className="w-6 h-6 text-white" />
            ) : (
              <CheckCircle className="w-6 h-6 text-white" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className={result.isDeepfake ? 'text-red-900' : 'text-green-900'}>
                
              </h2>
              
            </div>
            {result.detectedPerson && (
              <p className={result.isDeepfake ? 'text-red-800' : 'text-green-800'}>
                Detected person: <strong>{result.detectedPerson}</strong>
              </p>
            )}
            {result.isDeepfake && (
              <p className="text-red-700 mt-2">
                This video shows signs of digital manipulation and appears to be a deepfake.
              </p>
            )}
          </div>
        </div>

        {/* Analysis Details */}
        {/* {result.analysisDetails && (
          <div className="mt-6 pt-6 border-t border-red-200">
            <h3 className="text-red-900 mb-4">Detection Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-800">Facial Inconsistencies</span>
                  <span className="text-red-900">{result.analysisDetails.facialInconsistencies}%</span>
                </div>
                <Progress value={result.analysisDetails.facialInconsistencies} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-800">Temporal Artifacts</span>
                  <span className="text-red-900">{result.analysisDetails.temporalArtifacts}%</span>
                </div>
                <Progress value={result.analysisDetails.temporalArtifacts} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-800">Compression Anomalies</span>
                  <span className="text-red-900">{result.analysisDetails.compressionAnomalies}%</span>
                </div>
                <Progress value={result.analysisDetails.compressionAnomalies} className="h-2" />
              </div>
            </div>
          </div>
        )} */}
      </Card>

      {/* Video Origin and Spread Tracking */}
      {result.videoOriginAndSpread && result.videoOriginAndSpread.length > 0 && (
        <Card className="p-6 border-2 border-purple-200 bg-purple-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-600 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-purple-900">
              Origin Platform & Spread Tracking
            </h2>
          </div>
          <p className="text-purple-800 mb-4">
            Tracking where this deepfake video first appeared and how it spread across platforms.
          </p>
          
          {/* Important Notice */}
          <div className="bg-amber-100 border border-amber-300 rounded-lg p-3 mb-6">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
              <div className="text-amber-900 text-sm">
                <strong>Note:</strong> Many deepfake posts are removed by platforms or deleted by users after detection. 
                Links shown below represent traced origins and may no longer be available due to content moderation, 
                account suspensions, or user deletions.
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {result.videoOriginAndSpread.map((platform, index) => (
              <div key={index}>
                {index > 0 && <Separator className="my-4" />}
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={platform.thumbnail}
                      alt={platform.title}
                      className="w-48 h-28 object-cover rounded-lg"
                    />
                    <PlatformBadge item={platform} />
                    {platform.isOriginPlatform && (
                      <div className="absolute bottom-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded-md flex items-center gap-1 text-xs">
                        <Star className="w-3 h-3" />
                        <span>ORIGIN</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-purple-900 line-clamp-2 mb-1">
                          {platform.title}
                        </h3>
                        {platform.isOriginPlatform && (
                          <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600">
                            Origin Platform - First Appearance
                          </Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="flex-shrink-0">
                        {platform.spreadConfidence}% Confidence
                      </Badge>
                    </div>

                    <div className="text-purple-800 space-y-1 mb-3">
                      <p className="flex items-center gap-2">
                        <span className="font-medium">Account:</span> {platform.accountName}
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2">
                          <span className="font-medium">First Seen:</span> {platform.firstSeenDate}
                        </span>
                        <span>• {platform.estimatedReach}</span>
                      </div>
                      <p className="text-purple-700 mt-2">
                        {platform.spreadDescription}
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      onClick={() => window.open(platform.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on {platform.platform}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Spread Graph */}
      {result.videoOriginAndSpread && result.videoOriginAndSpread.length > 0 && (
        <SpreadGraph spreadData={result.videoOriginAndSpread} />
      )}

      {/* No Spread Info Found */}
      {result.isDeepfake && (!result.videoOriginAndSpread || result.videoOriginAndSpread.length === 0) && (
        <Card className="p-6 bg-amber-50 border-amber-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-amber-900 mb-2">
                Origin Platform Not Found
              </h3>
              <p className="text-amber-800">
                We couldn't determine where this deepfake video first appeared. Try:
              </p>
              <ul className="text-amber-800 mt-2 ml-6 space-y-1">
                <li>• Manual reverse video search on Google, YouTube, TikTok, Instagram</li>
                <li>• Check fact-checking websites like Snopes, FactCheck.org</li>
                <li>• Search social media platforms with keywords related to the video</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}