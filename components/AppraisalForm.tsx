import React, { useState } from 'react';
import { PropertyDetails, PROPERTY_TYPES } from '../types';
import { getAppraisal } from '../services/geminiService';

interface AppraisalFormProps {
  onSuccess: (result: any, details: PropertyDetails) => void;
  setLoading: (loading: boolean) => void;
}

export const AppraisalForm: React.FC<AppraisalFormProps> = ({ onSuccess, setLoading }) => {
  const [formData, setFormData] = useState<PropertyDetails>({
    street: "",
    barangay: "",
    city: "",
    buildingName: "",
    propertyType: PROPERTY_TYPES[0],
    sizeSqm: 0,
    bedrooms: 1,
    bathrooms: 1
  });

  const [captcha, setCaptcha] = useState(() => ({
    num1: Math.floor(Math.random() * 10) + 1,
    num2: Math.floor(Math.random() * 10) + 1
  }));
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  const handleChange = (field: keyof PropertyDetails, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const regenerateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    });
    setCaptchaAnswer("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const expectedAnswer = captcha.num1 + captcha.num2;
    if (parseInt(captchaAnswer) !== expectedAnswer) {
      alert("Incorrect security answer. Please try again.");
      regenerateCaptcha();
      return;
    }

    if (!formData.city) {
      alert("Please enter a City or Province.");
      return;
    }
    if (!formData.barangay) {
      alert("Please enter a Barangay.");
      return;
    }
    if (!formData.sizeSqm || formData.sizeSqm <= 0) {
      alert("Please enter a valid property area size.");
      return;
    }

    setLoading(true);
    try {
      const result = await getAppraisal(formData);
      onSuccess(result, formData);
    } catch (error) {
      console.error(error);
      alert("Failed to get appraisal. Please ensure you have a valid API Key setup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-slate-100 p-6 md:p-10 animate-fade-in-up">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Free AI Valuation*</h2>
        <p className="text-slate-500 mt-2 text-sm md:text-base leading-relaxed">Enter your detailed property details below for a real-time market AI estimate randomly monitored by a PRC Licensed Real Estate Appraiser.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
        <div className="space-y-5">
          <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Location Info</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Building / Subdivision*</label>
              <input
                type="text"
                value={formData.buildingName}
                onChange={(e) => handleChange('buildingName', e.target.value)}
                className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900 text-sm md:text-base placeholder:text-slate-400"
                placeholder="e.g. Serendra Two"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Street*</label>
              <input
                type="text"
                value={formData.street}
                onChange={(e) => handleChange('street', e.target.value)}
                className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900 text-sm md:text-base"
                placeholder="Ayala Ave"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Barangay*</label>
              <input
                type="text"
                value={formData.barangay}
                onChange={(e) => handleChange('barangay', e.target.value)}
                className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900 text-sm md:text-base"
                placeholder="Bel-Air"
                required
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">City / Municipality / Province*</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900 text-sm md:text-base"
                placeholder="Makati City"
                required
              />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <div className="space-y-1.5">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Property Type*</label>
              <div className="relative">
                <select
                  value={formData.propertyType}
                  onChange={(e) => handleChange('propertyType', e.target.value)}
                  className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none bg-slate-50 text-slate-900 text-sm md:text-base"
                >
                  {PROPERTY_TYPES.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Lot / Floor Area (sqm)*</label>
              <input
                type="number"
                value={formData.sizeSqm || ''}
                onChange={(e) => handleChange('sizeSqm', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 md:py-3.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900 text-sm md:text-base"
                placeholder="e.g. 50"
                min="1"
                required
              />
            </div>
          </div>

          {['Condominium Unit'].includes(formData.propertyType) && (
            <div className="grid grid-cols-2 gap-4 md:gap-8 animate-fade-in">
              <div className="space-y-3">
                <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Bedrooms</label>
                <div className="flex items-center justify-between p-1.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <button type="button" onClick={() => handleChange('bedrooms', Math.max(0, formData.bedrooms - 1))} className="w-10 h-10 rounded-xl bg-white text-slate-900 font-black shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all">-</button>
                  <span className="text-lg md:text-xl font-black text-slate-900">{formData.bedrooms}</span>
                  <button type="button" onClick={() => handleChange('bedrooms', formData.bedrooms + 1)} className="w-10 h-10 rounded-xl bg-white text-slate-900 font-black shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all">+</button>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs md:text-sm font-bold text-slate-700 ml-1">Bathrooms</label>
                <div className="flex items-center justify-between p-1.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <button type="button" onClick={() => handleChange('bathrooms', Math.max(0, formData.bathrooms - 1))} className="w-10 h-10 rounded-xl bg-white text-slate-900 font-black shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all">-</button>
                  <span className="text-lg md:text-xl font-black text-slate-900">{formData.bathrooms}</span>
                  <button type="button" onClick={() => handleChange('bathrooms', formData.bathrooms + 1)} className="w-10 h-10 rounded-xl bg-white text-slate-900 font-black shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all">+</button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-blue-600 rounded-2xl p-5 md:p-6 text-white shadow-xl shadow-blue-600/20">
          <label className="text-[10px] font-black uppercase tracking-widest block mb-4 text-blue-100">Human Verification</label>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm md:text-base font-bold">
              Please solve: <span className="text-xl ml-2">{captcha.num1} + {captcha.num2} = ?</span>
            </p>
            <input
              type="number"
              value={captchaAnswer}
              onChange={(e) => setCaptchaAnswer(e.target.value)}
              className="w-20 md:w-24 px-3 py-3 rounded-xl border-none outline-none font-black text-slate-900 bg-white text-center text-lg shadow-inner"
              placeholder=""
              required
            />
          </div>
        </div>

        <div className="space-y-6">
          <button 
            type="submit"
            className="group w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-4 md:py-5 px-6 rounded-2xl transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-2xl shadow-slate-900/20 flex items-center justify-center gap-3 text-sm md:text-base uppercase tracking-widest"
          >
            <span>Generate Free Valuation</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="bg-slate-100 border-l-4 border-slate-400 p-5 rounded-r-xl shadow-sm">
            <p className="text-[11px] text-slate-700 leading-relaxed text-left sm:text-justify italic">
              <strong className="text-slate-900 uppercase tracking-tighter block mb-2 font-extrabold text-[12px]">*Legal Notice & Methodology:</strong>
              The valuation estimates provided by this platform are generated using Artificial Intelligence through an automated market data approach based on historical online information. These results are intended for general informational and reference purposes only and do not constitute a formal professional appraisal report. The AI model does not account for specific property variances, numerical errors, onsite physical inspections, the actual condition of improvements, or the currency of listings. No quantitative or qualitative adjustments have been applied by a professional, and the subject property has not been visually inspected by a PRC Licensed Real Estate Appraiser. PinoyAppraiser does not guarantee the accuracy, completeness, or reliability of any output. Users assume all risks and liabilities for any decisions made based on this data. For legally binding valuations, consultation with a PRC Licensed Real Estate Appraiser is mandatory.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};