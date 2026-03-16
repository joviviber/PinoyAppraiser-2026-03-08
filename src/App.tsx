import { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import PillarCard from './components/PillarCard';
import AuditResult from './components/AuditResult';
import { Shield, Target, FileText, UserCheck, Bot } from 'lucide-react';
import MarketNews, { NewsArticle } from './components/MarketNews';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error('GEMINI_API_KEY is not set');
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface Violation {
  policy: string;
  correction: string;
  reason: string;
}

interface AuditResponse {
  violations: Violation[];
  summary: string;
}

const pillars = [
  {
    title: 'Content Value',
    description: 'Ensures pages have unique, valuable content and are not under construction.',
    icon: <FileText size={20} className="text-white/80" />,
  },
  {
    title: 'Ad Placement',
    description: 'Checks that ads do not interfere with navigation or user experience.',
    icon: <Target size={20} className="text-white/80" />,
  },
  {
    title: 'Publisher Content',
    description: 'Verifies ads are on screens with substantial, original publisher content.',
    icon: <UserCheck size={20} className="text-white/80" />,
  },
  {
    title: 'Policy Compliance',
    description: 'A holistic review against Webmaster Guidelines and AdSense Policies.',
    icon: <Shield size={20} className="text-white/80" />,
  },
];

function App() {
  const [htmlContent, setHtmlContent] = useState('');
  const [auditResult, setAuditResult] = useState<AuditResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [isNewsLoading, setIsNewsLoading] = useState(true);
  const [isReloadingNews, setIsReloadingNews] = useState(false);

  const handleAudit = async () => {
    if (!htmlContent.trim()) {
      setError('Please paste some website content to audit.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAuditResult(null);

    const prompt = `
      You are the Head Google Ads Compliance Architect making a comprehensive and detailed audit for acceptance for Google AdSense based on the latest policies as of March 2026. Your primary mission is to ensure this website adheres to and passes all Google AdSense standards.

      You MUST perform a deep-dive analysis specifically targeting the following critical violation:
      - **Google-served ads on screens without publisher-content**: This includes ads on pages with no original content, login screens, thank you pages, or any screen where the primary purpose is not the consumption of unique publisher-provided content.

      Additionally, you must audit for:
      - Ads on screens with low-value content or "thin" content.
      - Ads on pages under construction or parked domains.
      - Ads on screens used primarily for alerts, navigation, or other behavioral purposes.

      For every violation found, you MUST:
      - Cite the specific Google AdSense Policy category.
      - Provide the EXACT corrected HTML, structural change, or content addition required to fix the error.
      - Explain WHY the change is mandatory for AdSense approval.

      Return your response as a single JSON object with two keys: "summary" (a brief, one-sentence overview of the findings) and "violations" (an array of objects, where each object has 'policy', 'correction', and 'reason' keys).

      Here is the website content to audit:
      \`\`\`html
      ${htmlContent}
      \`\`\`
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              violations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    policy: { type: Type.STRING },
                    correction: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ['policy', 'correction', 'reason'],
                },
              },
            },
            required: ['summary', 'violations'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Received an empty response from the API.');
      }
      const parsedResult = JSON.parse(responseText.trim()) as AuditResponse;
      setAuditResult(parsedResult);
    } catch (e) {
      console.error(e);
      setError('An error occurred during the audit. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchNews = async (timeframe: 'latest' | 'older') => {
    if (timeframe === 'latest') {
      setIsNewsLoading(true);
    } else {
      setIsReloadingNews(true);
    }
    setError(null);

    const timePrompt = timeframe === 'latest'
      ? 'in the last 36 hours'
      : 'between 36 and 72 hours ago';

    const prompt = `
      Current timestamp for cache-busting: ${new Date().toISOString()}.
      Find the latest Philippine real estate news updates ${timePrompt} from the following online newspapers: BusinessWorld, Philstar, GMA News, Inquirer.net.

      Return your response as a single JSON object with a key "articles". The value should be an array of objects, where each object has the following keys: "title", "source", "summary", and "url".

      Provide a brief, one-sentence summary for each article.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              articles: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    source: { type: Type.STRING },
                    summary: { type: Type.STRING },
                    url: { type: Type.STRING },
                  },
                  required: ['title', 'source', 'summary', 'url'],
                },
              },
            },
            required: ['articles'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Received an empty news response from the API.');
      }
      const parsedResult = JSON.parse(responseText.trim()) as { articles: NewsArticle[] };
      setNewsArticles(parsedResult.articles);
    } catch (e) {
      console.error(e);
      setError('An error occurred while fetching news. Please try again later.');
    } finally {
      if (timeframe === 'latest') {
        setIsNewsLoading(false);
      } else {
        setIsReloadingNews(false);
      }
    }
  };

  useEffect(() => {
    fetchNews('latest');
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tighter">Head Google AdSense Compliance Architect</h1>
          <p className="mt-2 text-lg text-white/60">Comprehensive AdSense Audit & Compliance Engine (March 2026 Standards)</p>
        </header>

        <main className="mt-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {pillars.map((pillar) => (
              <PillarCard key={pillar.title} pillar={pillar} />
            ))}
          </div>

          <div className="mt-8">
            <textarea
              value={htmlContent}
              onChange={(e) => setHtmlContent(e.target.value)}
              placeholder="Paste your website's HTML or text content here..."
              className="w-full h-64 p-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none text-sm placeholder-white/40"
              disabled={isLoading}
            />
            <button
              onClick={handleAudit}
              disabled={isLoading}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900/50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              {isLoading ? (
                <>
                  <Bot size={20} className="animate-spin" />
                  <span>Auditing...</span>
                </>
              ) : (
                'Audit Content'
              )}
            </button>
          </div>

          {error && (
            <div className="mt-8 text-center text-red-400 bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
              {error}
            </div>
          )}

          {auditResult && <AuditResult result={auditResult} />}

          <MarketNews 
            articles={newsArticles} 
            onReload={() => fetchNews('older')}
            isLoading={isNewsLoading}
            isReloading={isReloadingNews}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
