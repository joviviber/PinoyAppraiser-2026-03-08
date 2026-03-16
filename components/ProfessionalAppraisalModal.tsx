import React, { useState } from 'react';

interface ProfessionalAppraisalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfessionalAppraisalModal: React.FC<ProfessionalAppraisalModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    building: '',
    street: '',
    barangay: '',
    city: ''
  });

  const [captcha, setCaptcha] = useState(() => ({
    num1: Math.floor(Math.random() * 10) + 1,
    num2: Math.floor(Math.random() * 10) + 1
  }));
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const regenerateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    });
    setCaptchaAnswer("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Captcha
    const expectedAnswer = captcha.num1 + captcha.num2;
    if (parseInt(captchaAnswer) !== expectedAnswer) {
      alert("Incorrect security answer. Please try again.");
      regenerateCaptcha();
      return;
    }

    // Prepare Email Body
    const subject = "Inquiry: Professional Appraisal Request";
    const body = `Request for Professional Appraisal

APPLICANT DETAILS
------------------
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Mobile: ${formData.phone}

PROPERTY DETAILS
-----------------
Building: ${formData.building || 'N/A'}
Street: ${formData.street}
Barangay: ${formData.barangay}
City/Municipality: ${formData.city}

This inquiry was generated from PinoyAppraiser website.`;

    // Construct Mailto Link
    const mailtoLink = `mailto:pinoyappraiser+inquiry@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open Mail Client
    window.location.href = mailtoLink;
    
    // Close modal after a short delay
    setTimeout(() => {
      onClose();
      // Optional: Reset form
      setFormData({
        lastName: '', firstName: '', email: '', phone: '',
        building: '', street: '', barangay: '', city: ''
      });
      setCaptchaAnswer("");
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 animate-fade-in-up">
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Request Professional Appraisal</h2>
            <p className="text-sm text-slate-500 mt-1">Get an official valuation from a licensed expert.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mb-6">
            <p className="text-sm text-blue-900 leading-relaxed">
              <strong>Important:</strong> This is an inquiry for a <strong>paid professional service</strong>. After submitting, your details will be forwarded to a PRC Licensed Real Estate Appraiser who will contact you directly with a service quotation and next steps for your legally-compliant appraisal needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">First Name</label>
              <input required name="firstName" type="text" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Last Name</label>
              <input required name="lastName" type="text" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input required name="email" type="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Mobile Number</label>
              <input required name="phone" type="tel" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" />
            </div>
          </div>

          <div className="pt-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Property Location</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Building Name / Subdivision (Optional)</label>
                <input name="building" type="text" value={formData.building} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" placeholder="e.g. The Rise Makati" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Street Name</label>
                <input required name="street" type="text" value={formData.street} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" placeholder="e.g. Malugay St." />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Barangay</label>
                  <input required name="barangay" type="text" value={formData.barangay} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" placeholder="e.g. San Antonio" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">City / Municipality</label>
                  <input required name="city" type="text" value={formData.city} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white text-slate-900" placeholder="e.g. Makati City" />
                </div>
              </div>
            </div>
          </div>

          {/* Captcha */}
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Human Check:</span>
              <span className="font-bold text-slate-900 text-lg">{captcha.num1} + {captcha.num2} = </span>
            </div>
            <input
              type="number"
              value={captchaAnswer}
              onChange={(e) => setCaptchaAnswer(e.target.value)}
              className="w-20 px-3 py-2 rounded border border-slate-300 text-center font-bold bg-white text-slate-900"
              placeholder="?"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-slate-900/20 mt-6 flex items-center justify-center gap-2"
          >
            <span>SEND INQUIRY</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409 5 5 0 115.913 0 1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>

        </form>
      </div>
    </div>
  );
};