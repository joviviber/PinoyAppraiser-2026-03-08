import React from 'react';

export interface NewsArticle {
  title: string;
  source: string;
  summary: string;
  url: string;
}

interface MarketNewsProps {
  articles: NewsArticle[];
  onReload: () => void;
  isLoading: boolean;
  isReloading: boolean;
}

const MarketNews: React.FC<MarketNewsProps> = ({ articles, onReload, isLoading, isReloading }) => {
  return (
    <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Market News</h2>
        <button
          onClick={onReload}
          disabled={isLoading || isReloading}
          className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800/50 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm"
        >
          {isReloading ? 'Loading Older...' : 'Load Older News (36-72h ago)'}
        </button>
      </div>
      <p className="mt-2 text-sm text-white/60">Latest Philippine real estate updates from the last 36 hours.</p>

      <div className="mt-6 space-y-4 max-h-96 overflow-y-auto pr-2">
        {articles.length > 0 ? (
          articles.map((article, index) => (
            <a
              key={index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white/5 p-4 rounded-lg hover:bg-white/10 transition-colors"
            >
              <h3 className="font-semibold text-blue-400 hover:underline">{article.title}</h3>
              <p className="mt-1 text-xs text-white/80">
                <span className="font-medium text-white">{article.source}</span>
              </p>
              <p className="mt-2 text-sm text-white/60">{article.summary}</p>
            </a>
          ))
        ) : (
          <p className="text-center text-white/60 py-8">No recent news articles found.</p>
        )}
      </div>
    </div>
  );
};

export default MarketNews;
