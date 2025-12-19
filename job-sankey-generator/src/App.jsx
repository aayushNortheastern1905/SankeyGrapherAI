

import { useState, useRef } from 'react';
import { Sankey, Tooltip, ResponsiveContainer, Layer } from 'recharts';
import html2canvas from 'html2canvas';
import { Download } from 'lucide-react';

export default function App() {
  const [values, setValues] = useState({
    total: 53,
    ghosted: 28,
    rejectedScreening: 11,
    rejectedTechnical: 8,
    finalRounds: 6,
    noOffer: 4,
    offers: 2,
    accepted: 1
  });

  const chartRef = useRef(null);

  const handleChange = (field, value) => {
    setValues(prev => ({
      ...prev,
      [field]: parseInt(value) || 0
    }));
  };

  const getSankeyData = () => {
    const { total, ghosted, rejectedScreening, rejectedTechnical, finalRounds, noOffer, offers, accepted } = values;
    
    return {
      nodes: [
        { name: 'Applications' },
        { name: 'Ghosted' },
        { name: 'Rejected (Screening)' },
        { name: 'Rejected (Technical)' },
        { name: 'Final Rounds' },
        { name: 'No Offer' },
        { name: 'Offers' },
        { name: 'Accepted' },
      ],
      links: [
        { source: 0, target: 1, value: ghosted },
        { source: 0, target: 2, value: rejectedScreening },
        { source: 0, target: 3, value: rejectedTechnical },
        { source: 0, target: 4, value: finalRounds },
        { source: 4, target: 5, value: noOffer },
        { source: 4, target: 6, value: offers },
        { source: 6, target: 7, value: accepted },
      ].filter(link => link.value > 0)
    };
  };

  const downloadChart = async () => {
    if (chartRef.current) {
      const canvas = await html2canvas(chartRef.current, {
        backgroundColor: '#ffffff',
        scale: 3,
      });
      const link = document.createElement('a');
      link.download = 'job-search-journey.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  const nodeColors = ['#2563EB', '#DC2626', '#F59E0B', '#EA580C', '#8B5CF6', '#991B1B', '#059669', '#10B981'];

  const CustomNode = ({ x, y, width, height, index, payload }) => {
    const color = nodeColors[index];
    // Position labels further away and handle special cases
    const isLeftSide = index === 0; // Applications
    const isRightSide = index >= 5; // No Offer, Offers, Accepted
    
    let labelX, labelAnchor;
    if (isLeftSide) {
      labelX = x - 20;
      labelAnchor = 'end';
    } else if (isRightSide) {
      labelX = x - 20;
      labelAnchor = 'end';
    } else {
      // Middle nodes - position above or below to avoid overlap
      labelX = x + width / 2;
      labelAnchor = 'middle';
    }
    
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill={color}
          rx={8}
        />
        {isLeftSide || isRightSide ? (
          <text
            x={labelX}
            y={y + height / 2}
            textAnchor={labelAnchor}
            fontSize={15}
            fontWeight={700}
            fill="#1F2937"
            dominantBaseline="middle"
          >
            {payload.name} ({payload.value})
          </text>
        ) : (
          <text
            x={labelX}
            y={y - 10}
            textAnchor={labelAnchor}
            fontSize={15}
            fontWeight={700}
            fill="#1F2937"
            dominantBaseline="middle"
          >
            {payload.name} ({payload.value})
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-3 tracking-tight">
            📊 Job Search Sankey Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Visualize your job application journey in real-time
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              📝 Enter Numbers
            </h2>
            
            <div className="space-y-3">
              <InputField 
                label="Total Applications" 
                value={values.total}
                onChange={(v) => handleChange('total', v)}
                emoji="📨"
              />
              
              <div className="border-t pt-3 mt-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">EARLY STAGE</p>
                <div className="space-y-2">
                  <InputField 
                    label="Ghosted" 
                    value={values.ghosted}
                    onChange={(v) => handleChange('ghosted', v)}
                    emoji="👻"
                  />
                  <InputField 
                    label="Rejected (Screening)" 
                    value={values.rejectedScreening}
                    onChange={(v) => handleChange('rejectedScreening', v)}
                    emoji="❌"
                  />
                  <InputField 
                    label="Rejected (Technical)" 
                    value={values.rejectedTechnical}
                    onChange={(v) => handleChange('rejectedTechnical', v)}
                    emoji="💻"
                  />
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">FINAL STAGE</p>
                <div className="space-y-2">
                  <InputField 
                    label="Final Rounds" 
                    value={values.finalRounds}
                    onChange={(v) => handleChange('finalRounds', v)}
                    emoji="🎯"
                  />
                  <InputField 
                    label="No Offer" 
                    value={values.noOffer}
                    onChange={(v) => handleChange('noOffer', v)}
                    emoji="😢"
                  />
                </div>
              </div>

              <div className="border-t pt-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">SUCCESS</p>
                <div className="space-y-2">
                  <InputField 
                    label="Offers" 
                    value={values.offers}
                    onChange={(v) => handleChange('offers', v)}
                    emoji="🎉"
                  />
                  <InputField 
                    label="Accepted" 
                    value={values.accepted}
                    onChange={(v) => handleChange('accepted', v)}
                    emoji="✅"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <p className="text-xs font-semibold text-gray-700 mb-1">📈 STATS</p>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Response:</span>
                  <span className="font-bold text-blue-600">
                    {values.total > 0 ? Math.round(((values.total - values.ghosted) / values.total) * 100) : 0}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Offer Rate:</span>
                  <span className="font-bold text-green-600">
                    {values.total > 0 ? Math.round((values.offers / values.total) * 100) : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                🎨 Your Journey Visualization
              </h2>
              <button
                onClick={downloadChart}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
              >
                <Download className="w-5 h-5" />
                Download PNG
              </button>
            </div>

            <div 
              ref={chartRef} 
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-100 p-8"
              style={{ height: '900px', width: '100%' }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <Sankey
                  data={getSankeyData()}
                  node={<CustomNode />}
                  link={{ stroke: '#aaa', strokeOpacity: 0.4 }}
                  nodePadding={150}
                  nodeWidth={35}
                  margin={{ top: 80, right: 300, bottom: 80, left: 200 }}
                  iterations={200}
                  sort={null}
                  linkCurvature={0.5}
                >
                  <Tooltip />
                </Sankey>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>💡 Pro Tip:</strong> Updates in real-time as you change numbers!
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>📸 Share Ready:</strong> High-quality PNG perfect for social media!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">Made with ❤️ for job seekers • Keep pushing forward! 💪</p>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, emoji }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-700 mb-1">
        <span className="mr-1">{emoji}</span> {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        min="0"
      />
    </div>
  );
}

