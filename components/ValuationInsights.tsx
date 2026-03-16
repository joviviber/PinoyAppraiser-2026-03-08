import React, { useState } from 'react';

interface Article {
  title: string;
  summary: string;
  content: string;
  tags: string[];
  readTime: string;
}

export const ValuationInsights: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const articles: Article[] = [
    {
      title: "IVS 2025: Navigating the New Global Valuation Standards",
      summary: "The International Valuation Standards (IVS) 2025 update introduces critical refinements in data quality and ESG considerations. For Philippine appraisers, aligning with these global benchmarks is no longer optional—it's essential for cross-border credibility and institutional trust.",
      content: `
        <p>The International Valuation Standards (IVS) 2025 represent a significant evolution in the global valuation landscape. As markets become increasingly interconnected, the need for a unified, transparent, and rigorous set of standards has never been greater.</p>
        <h4>Key Updates in IVS 2025</h4>
        <ul>
          <li><strong>ESG Integration:</strong> Enhanced guidance on how Environmental, Social, and Governance factors should be identified, analyzed, and reported in valuations.</li>
          <li><strong>Data Quality Standards:</strong> Stricter requirements for data verification and the use of automated valuation models (AVMs).</li>
          <li><strong>Financial Instruments:</strong> Refined methodologies for valuing complex financial assets in volatile markets.</li>
        </ul>
        <p>For the Philippine real estate sector, these updates provide a roadmap for elevating local practices to international levels. Adopting IVS 2025 ensures that local valuations are recognized and respected by global investors and financial institutions.</p>
      `,
      tags: ["IVS", "Global Standards", "ESG"],
      readTime: "6 min read"
    },
    {
      title: "RICS Red Book: Why Professional Ethics Drive Property Value",
      summary: "The Royal Institution of Chartered Surveyors (RICS) 'Red Book' is the gold standard for valuation accuracy. We explore how its mandatory requirements for objectivity and transparency directly impact the risk assessment of high-value real estate portfolios in Metro Manila and beyond.",
      content: `
        <p>The RICS Valuation – Global Standards, commonly known as the 'Red Book', is more than just a technical manual; it is a framework for professional ethics and integrity. In the world of high-stakes real estate, the credibility of a valuation is as important as the number itself.</p>
        <h4>The Pillars of the Red Book</h4>
        <p>The Red Book mandates strict adherence to several core principles:</p>
        <ul>
          <li><strong>Independence:</strong> Appraisers must remain free from any conflict of interest that could bias their findings.</li>
          <li><strong>Objectivity:</strong> Valuations must be based on verifiable market evidence rather than subjective opinion.</li>
          <li><strong>Transparency:</strong> The valuation report must clearly outline the assumptions, methodologies, and data sources used.</li>
        </ul>
        <p>In the context of Metro Manila's rapidly growing property market, RICS standards provide a necessary layer of protection for lenders, developers, and investors alike.</p>
      `,
      tags: ["RICS", "Ethics", "Risk Management"],
      readTime: "8 min read"
    },
    {
      title: "Plant and Machinery Valuation: IVSC Methodologies Explained",
      summary: "Valuing industrial assets requires more than just depreciation tables. Following IVSC (International Valuation Standards Council) guidelines, we delve into the Cost, Market, and Income approaches specifically tailored for specialized manufacturing plants and heavy machinery in the Philippine economic zones.",
      content: `
        <p>Valuing plant and machinery (P&M) presents unique challenges compared to real property. Unlike land, industrial assets are subject to rapid technological obsolescence and physical wear and tear. The IVSC provides a specialized framework for addressing these complexities.</p>
        <h4>The Three Approaches to P&M Valuation</h4>
        <ol>
          <li><strong>Cost Approach:</strong> Often the primary method for specialized machinery, focusing on the current replacement cost less all forms of depreciation.</li>
          <li><strong>Market Approach:</strong> Utilized when an active secondary market exists for similar used equipment.</li>
          <li><strong>Income Approach:</strong> Applied when the asset's value is directly tied to the cash flow it generates, such as in power plants or specialized production lines.</li>
        </ol>
        <p>For businesses operating in Philippine PEZA zones, accurate P&M valuation is critical for insurance, financial reporting, and strategic asset management.</p>
      `,
      tags: ["IVSC", "Plant & Machinery", "Asset Valuation"],
      readTime: "10 min read"
    },
    {
      title: "The Significance of Highest and Best Use (HBU) in Urban Development",
      summary: "Under IVS, HBU analysis determines the most probable use of a property which is physically possible, appropriately justified, legally permissible, and financially feasible. This article breaks down how HBU shifts the valuation landscape in rapidly developing hubs like BGC and Cebu IT Park.",
      content: `
        <p>Highest and Best Use (HBU) is a fundamental concept in valuation that often marks the difference between a standard appraisal and a strategic investment analysis. It challenges the appraiser to look beyond the current use of a property and identify its maximum potential value.</p>
        <h4>The Four Tests of HBU</h4>
        <p>To qualify as the Highest and Best Use, a potential use must pass four rigorous tests:</p>
        <ul>
          <li><strong>Physically Possible:</strong> Can the site actually support the proposed structure or use?</li>
          <li><strong>Legally Permissible:</strong> Does the zoning and local regulation allow for the use?</li>
          <li><strong>Financially Feasible:</strong> Will the use generate a positive return on investment?</li>
          <li><strong>Maximally Productive:</strong> Of the feasible uses, which one results in the highest land value?</li>
        </ul>
        <p>In dynamic urban centers like BGC and Cebu, HBU analysis is essential for developers seeking to optimize land utilization and for owners looking to realize the full value of their holdings.</p>
      `,
      tags: ["HBU Analysis", "Urban Planning", "Feasibility"],
      readTime: "7 min read"
    }
  ];

  return (
    <section id="insights" className="mt-20 border-t border-slate-200 pt-16 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
            Valuation <span className="text-blue-600">Insights & Standards</span>
          </h2>
          <p className="text-slate-600 mt-3 text-lg">
            Original, objective assessments on global appraisal frameworks (IVS, RICS, IVSC) and their significance to the Philippine real estate landscape.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span className="w-8 h-[1px] bg-slate-200"></span>
          Expert Analysis
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {articles.map((article, index) => (
          <div 
            key={index} 
            className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-blue-600/30 hover:shadow-xl hover:shadow-blue-600/5 transition-all duration-300 flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-4">
              {article.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded">
                  {tag}
                </span>
              ))}
              <span className="ml-auto text-[10px] text-slate-400 font-medium">{article.readTime}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
              {article.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
              {article.summary}
            </p>
            <button 
              onClick={() => setSelectedArticle(article)}
              className="inline-flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-widest group-hover:gap-3 transition-all"
            >
              Read Full Assessment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-slate-900 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">
            Professional & Technical Disclaimer
          </h3>
          <p className="text-slate-300 leading-relaxed mb-6 text-sm">
            The analytical content provided herein is curated and subject to periodic review to maintain technical relevance and accuracy. While we strive for precision in our AI-driven assessments, these insights are presented as independent interpretations and should be treated as professional opinions. This platform is not affiliated with, endorsed by, or a member of the International Valuation Standards Council (IVSC), the Royal Institution of Chartered Surveyors (RICS), or any other regulatory body. Consequently, these insights do not constitute official policy or statutory guidance from such organizations. We encourage users to report any technical discrepancies via email for our review.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm border border-white/10">
              Independent AI Analysis
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm border border-white/10">
              Educational Resource Only
            </div>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-scale-in">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                {selectedArticle.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded border border-slate-200">
                    {tag}
                  </span>
                ))}
              </div>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar">
              <h2 className="text-3xl font-black text-slate-900 mb-6 leading-tight uppercase tracking-tight">
                {selectedArticle.title}
              </h2>
              <div 
                className="prose prose-slate max-w-none prose-headings:uppercase prose-headings:tracking-tight prose-headings:font-black prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">
                PinoyAppraiser Valuation Insights • {selectedArticle.readTime}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
