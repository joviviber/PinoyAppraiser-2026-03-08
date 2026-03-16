import React from 'react';

export const Glossary: React.FC = () => {
  const terms = [
    { term: "Appraisal", definition: "The process of developing an opinion of value for real property, usually performed by a PRC Licensed Real Estate Appraiser." },
    { term: "Fair Market Value", definition: "The price at which a property would change hands between a willing buyer and a willing seller, neither being under any compulsion to buy or to sell and both having reasonable knowledge of relevant facts." },
    { term: "Zonal Value", definition: "The value of real property determined by the Bureau of Internal Revenue (BIR) for tax purposes, specifically for calculating capital gains tax and documentary stamp tax." },
    { term: "TCT (Transfer Certificate of Title)", definition: "The legal document that proves ownership of a piece of land in the Philippines, issued by the Land Registration Authority (LRA)." },
    { term: "CCT (Condominium Certificate of Title)", definition: "The legal document proving ownership of a condominium unit." },
    { term: "Highest and Best Use (HBU)", definition: "The reasonably probable use of property that results in the highest value, provided the use is physically possible, legally permissible, and financially feasible." },
    { term: "Assessed Value", definition: "The value placed on a property by the local government assessor for the purpose of calculating real property tax (Amilyar)." },
    { term: "Capital Gains Tax (CGT)", definition: "A tax imposed on the gains presumed to have been realized by the seller from the sale, exchange, or other disposition of capital assets located in the Philippines, currently at 6% of the gross selling price or zonal value, whichever is higher." },
    { term: "Documentary Stamp Tax (DST)", definition: "An excise tax levied on documents, instruments, loan agreements, and papers evidencing the acceptance, assignment, sale, or transfer of an obligation, right, or property." },
    { term: "Real Property Tax (Amilyar)", definition: "An annual tax that a property owner must pay to the local government unit (LGU) where the property is located." },
    { term: "Easement", definition: "A right to cross or otherwise use someone else's land for a specified purpose, such as for utility lines or access roads." },
    { term: "Encumbrance", definition: "A claim, lien, charge, or liability attached to and binding real property, such as a mortgage or a notice of lis pendens." },
    { term: "Foreclosure", definition: "The legal process by which a lender attempts to recover the balance of a loan from a borrower who has stopped making payments by forcing the sale of the asset used as the collateral for the loan." },
    { term: "LRA (Land Registration Authority)", definition: "The government agency responsible for issuing decrees of registration and certificates of title and registering documents, patents, and other instruments." },
    { term: "RD (Registry of Deeds)", definition: "The public office where documents affecting real property are registered and recorded." },
    { term: "Vicinity Map", definition: "A map showing the location of the property in relation to nearby landmarks, roads, and other properties." },
    { term: "Lot Plan", definition: "A technical drawing showing the boundaries, dimensions, and orientation of a piece of land." },
    { term: "Floor Area Ratio (FAR)", definition: "The ratio of a building's total floor area to the size of the piece of land upon which it is built." },
    { term: "HLURB (Housing and Land Use Regulatory Board)", definition: "Now part of the DHSUD, it was the national government agency that regulated the real estate industry in the Philippines." },
    { term: "DHSUD (Department of Human Settlements and Urban Development)", definition: "The primary government agency responsible for the management of housing, human settlements, and urban development." }
  ];

  return (
    <section id="glossary" className="mt-20 border-t border-slate-200 pt-16 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
          Philippine Real Estate <span className="text-blue-600">Glossary</span>
        </h2>
        <p className="text-slate-600 mt-3 text-lg max-w-2xl">
          Essential terms and definitions for understanding property valuation and transactions in the Philippine market.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {terms.map((item, index) => (
          <div key={index} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
            <h3 className="font-bold text-slate-900 mb-2">{item.term}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
