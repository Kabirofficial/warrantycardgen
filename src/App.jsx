import React, { useState, useRef } from 'react';
import { toJpeg } from 'html-to-image';
import { Download, RefreshCw, User, Stethoscope, FileText, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';

const initialFormState = {
  years: '5',
  drName: '',
  patientName: '',
  material: '',
  dd: '',
  mm: '',
  yyyy: ''
};

// Modern input wrapper with icons - DEFINED OUTSIDE TO PREVENT FOCUS LOSS
const InputGroup = ({ label, icon: Icon, children }) => (
  <div className="flex flex-col gap-1.5 focus-within:text-blue-600 transition-colors group">
    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-1">
      {Icon && <Icon size={16} className="text-slate-400 group-focus-within:text-blue-500" />}
      {label}
    </label>
    <div className="relative">
      {children}
    </div>
  </div>
);

const inputStyle = "w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400 font-medium text-slate-800";

const WarrantyGenerator = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const cardRef = useRef(null);

  const downloadJpg = async () => {
    if (!cardRef.current) return;
    
    setIsGenerating(true);
    // Add a tiny delay to allow React to render any loading states if needed
    await new Promise(resolve => setTimeout(resolve, 150));
    
    try {
      const dataUrl = await toJpeg(cardRef.current, {
        quality: 1.0,
        pixelRatio: 2,
        cacheBust: true,
      });
      
      const link = document.createElement('a');
      link.download = `Warranty_${formData.patientName || 'Dental'}.jpg`;
      link.href = dataUrl;
      link.click();
      
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the form?")) {
      setFormData(initialFormState);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 font-sans p-4 md:p-8 lg:p-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-widest uppercase mb-4">
              <ShieldCheck size={14} /> Generator Tool
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Warranty Card Creator</h1>
            <p className="text-slate-500 mt-2 text-lg">Generate ultra-high resolution digital warranty certificates instantly.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12">
          
          {/* LEFT: FORM SECTION */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white h-fit relative overflow-hidden">
              
              {/* Decorative gradient blob */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-slate-800">Card Details</h2>
                <button 
                  onClick={handleClear}
                  className="text-slate-400 hover:text-red-500 text-sm font-medium flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50/50"
                  title="Clear form"
                >
                  <RefreshCw size={14} /> Reset
                </button>
              </div>
              
              <div className="space-y-6 relative z-10">
                
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Warranty Period" icon={ShieldCheck}>
                    <div className="relative">
                      <input type="text" value={formData.years} className={`${inputStyle} pr-12`} 
                        onChange={(e) => setFormData({...formData, years: e.target.value})} />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium pointer-events-none">Yrs</span>
                    </div>
                  </InputGroup>
                </div>

                <InputGroup label="Dentist's Name" icon={Stethoscope}>
                  <input type="text" placeholder="Dr. John Doe" className={inputStyle} value={formData.drName}
                    onChange={(e) => setFormData({...formData, drName: e.target.value})} />
                </InputGroup>

                <InputGroup label="Patient's Name" icon={User}>
                  <input type="text" placeholder="Jane Smith" className={inputStyle} value={formData.patientName}
                    onChange={(e) => setFormData({...formData, patientName: e.target.value})} />
                </InputGroup>

                <InputGroup label="Material & Tooth" icon={FileText}>
                  <input type="text" placeholder="Zirconia - Upper Left 15" className={inputStyle} value={formData.material}
                    onChange={(e) => setFormData({...formData, material: e.target.value})} />
                </InputGroup>

                <InputGroup label="Date of Expiry" icon={Calendar}>
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" placeholder="DD" className={`${inputStyle} text-center`} maxLength="2" value={formData.dd}
                      onChange={(e) => setFormData({...formData, dd: e.target.value})} title="Day" />
                    <input type="text" placeholder="MM" className={`${inputStyle} text-center`} maxLength="2" value={formData.mm}
                      onChange={(e) => setFormData({...formData, mm: e.target.value})} title="Month" />
                    <input type="text" placeholder="YYYY" className={`${inputStyle} text-center`} maxLength="4" value={formData.yyyy}
                      onChange={(e) => setFormData({...formData, yyyy: e.target.value})} title="Year" />
                  </div>
                </InputGroup>

              </div>
            </div>

            {/* Download Button moved outside the card for hierarchy */}
            <button 
              onClick={downloadJpg}
              disabled={isGenerating}
              className={`
                w-full group relative overflow-hidden rounded-2xl font-bold text-lg py-5 px-6 
                transition-all duration-300 transform shadow-lg
                flex items-center justify-center gap-3
                ${isGenerating 
                  ? 'bg-blue-400 text-white cursor-not-allowed scale-[0.98]' 
                  : showSuccess 
                    ? 'bg-green-500 hover:bg-green-600 text-white shadow-green-500/25'
                    : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-blue-600/25 text-white'
                }
              `}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              
              {isGenerating ? (
                <>
                  <RefreshCw className="animate-spin" size={22} />
                  Generating...
                </>
              ) : showSuccess ? (
                <>
                  <CheckCircle2 size={22} className="animate-bounce" />
                  Downloaded!
                </>
              ) : (
                <>
                  <Download size={22} className="group-hover:scale-110 transition-transform" />
                  Download High-Res JPG
                </>
              )}
            </button>
            <p className="text-center text-slate-400 text-sm mt-[-8px]">Generates a 1978 x 1274 resolution image.</p>
          </div>

          {/* RIGHT: LIVE PREVIEW SECTION */}
          <div className="xl:col-span-8 flex flex-col">
            <div className="bg-slate-200/50 rounded-3xl p-4 md:p-8 border border-slate-200/50 flex flex-col items-center justify-center min-h-[600px] overflow-x-auto relative shadow-inner">
              
              <div className="absolute top-6 left-8 flex items-center gap-2 z-20">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
                <span className="text-sm font-bold tracking-widest text-slate-500 uppercase">Live Preview Rendering</span>
              </div>

              {/* THE CANVAS CONTAINER */}
              <div className="shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] rounded-none md:rounded-lg overflow-hidden border border-white transform origin-top md:origin-center scale-[0.45] sm:scale-[0.6] md:scale-75 lg:scale-90 xl:scale-100 transition-transform duration-500 mt-12 md:mt-0" style={{ width: '989px', height: '637px' }}>
                <div 
                  ref={cardRef}
                  className="relative select-none text-slate-800 uppercase font-black"
                  style={{ 
                    width: '989px', 
                    height: '637px',
                    WebkitTextStroke: '0.75px currentColor'
                  }}
                >
                  <img 
                    src="/card-template.png" 
                    alt="Warranty Card Template" 
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none z-0" 
                    crossOrigin="anonymous"
                  />
                  
                  {/* COORDINATE MAPPING */}
                  
                  <div className="absolute z-10 inset-0 pointer-events-none">

                  {/* Warranty Years */}
                  <div className="absolute text-[26px]" style={{ left: '815.7px', top: '212.5px', width: '38.7px', textAlign: 'center' }}>
                    {formData.years}
                  </div>

                  {/* Dr Name */}
                  <div className="absolute text-[26px] flex items-center" style={{ left: '260.7px', top: '294.1px', width: '655.6px', height: '41.5px' }}>
                    {formData.drName}
                  </div>

                  {/* Patient Name */}
                  <div className="absolute text-[26px] flex items-center" style={{ left: '349.2px', top: '372.5px', width: '562.2px', height: '41.5px' }}>
                    {formData.patientName}
                  </div>

                  {/* Material & Tooth */}
                  <div className="absolute text-[26px] flex items-center" style={{ left: '398.1px', top: '451px', width: '390px', height: '41.5px' }}>
                    {formData.material}
                  </div>

                  {/* Date: DD */}
                  <div className="absolute text-[26px] flex items-center justify-center" style={{ left: '351.2px', top: '530.1px', width: '57.8px', height: '41.5px' }}>
                    {formData.dd}
                  </div>

                  {/* Date: MM */}
                  <div className="absolute text-[26px] flex items-center justify-center" style={{ left: '463.6px', top: '530.1px', width: '68.4px', height: '41.5px' }}>
                    {formData.mm}
                  </div>

                  {/* Date: YYYY */}
                  <div className="absolute text-[26px] flex items-center justify-center" style={{ left: '560.2px', top: '530.1px', width: '93.5px', height: '41.5px' }}>
                    {formData.yyyy}
                  </div>
                  
                  </div>
                </div>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </div>
  );
};

export default WarrantyGenerator;
