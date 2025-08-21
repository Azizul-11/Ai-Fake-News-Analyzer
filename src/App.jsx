// import React, { useState } from 'react';
// import { AlertCircle, Loader2, Send, ShieldAlert, Info } from 'lucide-react';

// const generateSystemPrompt = () => {
//   return `You are a fact-checking expert specializing in detecting fake news. 
// Analyze the provided article for signs of misinformation, bias, and inaccuracy.
// Evaluate aspects such as credibility, evidence support, and logical consistency.
// Provide your analysis in valid JSON format with the following structure:
// {
//   "isFake": (boolean indicating if the article is likely fake),
//   "confidence": (percentage confidence score),
//   "summary": (brief summary of your analysis),
//   "analysisPoints": [
//     {
//       "point": (specific aspect analyzed),
//       "explanation": (detailed explanation)
//     }
//   ],
//   "suggestions": [(array of recommendations for readers or publishers)]
// }`;
// };

// const App = () => {
//   const [articleText, setArticleText] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState(null);
//   const [error, setError] = useState('');

//   const handleAnalyzeArticle = async () => {
//     if (!articleText.trim()) {
//       setError('Please enter the article text.');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const systemPrompt = generateSystemPrompt();

//       const response = await fetch('http://localhost:5000/detect-fake-news', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ articleText, systemPrompt })
//       });

//       if (!response.ok) {
//         throw new Error('Error analyzing article');
//       }

//       const resultData = await response.json();
//       setAnalysisResult(resultData);
//     } catch (err) {
//       setError('Error analyzing article. Please try again.');
//       console.error('Analysis error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleArticleChange = (event) => {
//     setArticleText(event.target.value);
//     setError('');
//     setAnalysisResult(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 backdrop-blur-lg bg-opacity-90">
//           {/* Header */}
//           <div className="mb-8 text-center">
//             <div className="inline-flex items-center gap-3 mb-4">
//               <ShieldAlert className="w-8 h-8 text-blue-600" />
//               <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                 Fake News Detector
//               </h1>
//             </div>
//             <p className="text-gray-600">Paste article text below to analyze for misinformation</p>
//           </div>

//           {/* Article Input */}
//           <div className="mb-6">
//             <label className="block text-sm font-medium text-gray-700 mb-3">Article Text</label>
//             <textarea
//               value={articleText}
//               onChange={handleArticleChange}
//               rows="8"
//               className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder-gray-400 resize-none"
//               placeholder="Paste your article content here..."
//             />
//           </div>

//           {/* Analyze Button */}
//           <button
//             onClick={handleAnalyzeArticle}
//             disabled={loading || !articleText.trim()}
//             className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
//           >
//             <div className="flex items-center justify-center gap-2">
//               {loading ? (
//                 <Loader2 className="w-5 h-5 animate-spin" />
//               ) : (
//                 <>
//                   <Send className="w-5 h-5" />
//                   <span>Analyze Content</span>
//                 </>
//               )}
//             </div>
//           </button>

//           {/* Error Message */}
//           {error && (
//             <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
//               <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
//               <div className="text-red-700 text-sm">{error}</div>
//             </div>
//           )}

//           {/* Analysis Results */}
//           {analysisResult && (
//             <div className={`mt-8 p-6 rounded-xl border-2 ${
//               analysisResult.isFake ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'
//             }`}>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className={`p-2 rounded-lg ${
//                   analysisResult.isFake ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
//                 }`}>
//                   <Info className="w-6 h-6" />
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold">
//                     {analysisResult.isFake ? 'Potential Fake News Detected' : 'Likely Credible Content'}
//                   </h3>
//                   <p className="text-sm text-gray-600">
//                     Confidence Level: {analysisResult.confidence}%
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-6">
//                 {/* Summary */}
//                 <div>
//                   <h4 className="text-sm font-semibold text-gray-700 mb-2">Summary</h4>
//                   <p className="text-gray-800 leading-relaxed">{analysisResult.summary}</p>
//                 </div>

//                 {/* Analysis Points */}
//                 <div>
//                   <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Analysis Points</h4>
//                   <div className="space-y-3">
//                     {analysisResult.analysisPoints.map((item, index) => (
//                       <div key={index} className="p-3 bg-white rounded-lg border border-gray-100">
//                         <div className="font-medium text-gray-800">{item.point}</div>
//                         <p className="text-gray-600 text-sm mt-1">{item.explanation}</p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Suggestions */}
//                 <div>
//                   <h4 className="text-sm font-semibold text-gray-700 mb-3">Recommendations</h4>
//                   <ul className="list-disc pl-5 space-y-2">
//                     {analysisResult.suggestions.map((suggestion, index) => (
//                       <li key={index} className="text-gray-800">
//                         {suggestion}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;



import React, { useState } from 'react';
import { AlertCircle, Loader2, Send, ShieldAlert, Info } from 'lucide-react';
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_GITHUB_TOKEN,
  baseURL: "https://models.inference.ai.azure.com",
  dangerouslyAllowBrowser: true
});


const generateSystemPrompt = () => {
  return `You are a fact-checking expert specializing in detecting fake news. 
Analyze the provided article for signs of misinformation, bias, and inaccuracy.
Evaluate aspects such as credibility, evidence support, and logical consistency.
Provide your analysis in valid JSON format with the following structure:
{
  "isFake": (boolean indicating if the article is likely fake),
  "confidence": (percentage confidence score),
  "summary": (brief summary of your analysis),
  "analysisPoints": [
    {
      "point": (specific aspect analyzed),
      "explanation": (detailed explanation)
    }
  ],
  "suggestions": [(array of recommendations for readers or publishers)]
}`;
};

const App = () => {
  const [articleText, setArticleText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyzeArticle = async () => {
    if (!articleText.trim()) {
      setError('Please enter the article text.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const systemPrompt = generateSystemPrompt();

      const response = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: `${systemPrompt} Important: Return only valid JSON without markdown code blocks.` },
          { role: 'user', content: articleText }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      const responseContent = response.choices[0].message.content;

      // Clean markdown and parse JSON
      const cleanJSON = responseContent.replace(/```json\n|\n```/g, '').trim();
      const analysisData = JSON.parse(cleanJSON);

      setAnalysisResult(analysisData);
    } catch (err) {
      setError('Error analyzing article. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleChange = (event) => {
    setArticleText(event.target.value);
    setError('');
    setAnalysisResult(null);
  };

  return (
   
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 backdrop-blur-lg bg-opacity-90">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <ShieldAlert className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Fake News Detector
              </h1>
            </div>
            <p className="text-gray-600">Paste article text below to analyze for misinformation</p>
          </div>

          {/* Article Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Article Text</label>
            <textarea
              value={articleText}
              onChange={handleArticleChange}
              rows="8"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder-gray-400 resize-none"
              placeholder="Paste your article content here..."
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyzeArticle}
            disabled={loading || !articleText.trim()}
            className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            <div className="flex items-center justify-center gap-2">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Analyze Content</span>
                </>
              )}
            </div>
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <div className="text-red-700 text-sm">{error}</div>
            </div>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className={`mt-8 p-6 rounded-xl border-2 ${
              analysisResult.isFake ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'
            }`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${
                  analysisResult.isFake ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}>
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {analysisResult.isFake ? 'Potential Fake News Detected' : 'Likely Credible Content'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Confidence Level: {analysisResult.confidence}%
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Summary */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Summary</h4>
                  <p className="text-gray-800 leading-relaxed">{analysisResult.summary}</p>
                </div>

                {/* Analysis Points */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Analysis Points</h4>
                  <div className="space-y-3">
                    {analysisResult.analysisPoints.map((item, index) => (
                      <div key={index} className="p-3 bg-white rounded-lg border border-gray-100">
                        <div className="font-medium text-gray-800">{item.point}</div>
                        <p className="text-gray-600 text-sm mt-1">{item.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggestions */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Recommendations</h4>
                  <ul className="list-disc pl-5 space-y-2">
                    {analysisResult.suggestions.map((suggestion, index) => (
                      <li key={index} className="text-gray-800">
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;

