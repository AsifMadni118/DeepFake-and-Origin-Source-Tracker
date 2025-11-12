import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card } from './ui/card';
import { TrendingUp } from 'lucide-react';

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

interface SpreadGraphProps {
  spreadData: VideoOriginSpread[];
}

export function SpreadGraph({ spreadData }: SpreadGraphProps) {
  // Convert spread data to graph data
  const graphData = spreadData.map((item, index) => {
    // Extract number from estimatedReach (e.g., "250K views" -> 250000)
    const reachMatch = item.estimatedReach.match(/([\d.]+)([KM])?/);
    let reachNumber = 0;
    
    if (reachMatch) {
      const num = parseFloat(reachMatch[1]);
      const unit = reachMatch[2];
      
      if (unit === 'K') {
        reachNumber = num * 1000;
      } else if (unit === 'M') {
        reachNumber = num * 1000000;
      } else {
        reachNumber = num;
      }
    }
    
    // Cumulative reach over time
    const cumulativeReach = spreadData
      .slice(0, index + 1)
      .reduce((sum, curr) => {
        const match = curr.estimatedReach.match(/([\d.]+)([KM])?/);
        if (match) {
          const num = parseFloat(match[1]);
          const unit = match[2];
          let value = num;
          if (unit === 'K') value *= 1000;
          if (unit === 'M') value *= 1000000;
          return sum + value;
        }
        return sum;
      }, 0);
    
    return {
      name: item.platform,
      date: item.firstSeenDate,
      reach: reachNumber,
      cumulative: cumulativeReach,
      confidence: item.spreadConfidence,
    };
  });

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <Card className="p-6 border-2 border-indigo-200 bg-indigo-50">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-600 rounded-lg">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-indigo-900">
          Viral Spread Timeline
        </h2>
      </div>
      
      <p className="text-indigo-800 mb-6">
        Cumulative reach showing how the deepfake spread across platforms over time
      </p>

      <div className="bg-white rounded-lg p-4">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={graphData}>
            <defs>
              <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              tickFormatter={formatNumber}
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              formatter={(value: number) => [formatNumber(value), 'Total Reach']}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                padding: '8px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="cumulative" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorCumulative)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        <div className="bg-white rounded-lg p-3 border border-indigo-100">
          <div className="text-indigo-600 text-xs mb-1">Origin Platform</div>
          <div className="text-indigo-900">{spreadData.find(d => d.isOriginPlatform)?.platform || 'Unknown'}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-indigo-100">
          <div className="text-indigo-600 text-xs mb-1">Total Platforms</div>
          <div className="text-indigo-900">{spreadData.length}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-indigo-100">
          <div className="text-indigo-600 text-xs mb-1">First Seen</div>
          <div className="text-indigo-900">{spreadData[0]?.firstSeenDate}</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-indigo-100">
          <div className="text-indigo-600 text-xs mb-1">Latest Update</div>
          <div className="text-indigo-900">{spreadData[spreadData.length - 1]?.firstSeenDate}</div>
        </div>
      </div>
    </Card>
  );
}
