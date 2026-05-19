import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Upload, BrainCircuit, Loader2, Leaf, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import Markdown from "react-markdown";

export default function AICare() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image too large. Please use an image under 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzePlant = async () => {
    if (!selectedImage) return;

    setAnalyzing(true);
    try {
      const response = await fetch("/api/ai/detect-disease", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: selectedImage }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data.analysis);
      toast.success("Analysis complete!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to analyze plant. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="py-20 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
        <header className="text-center mb-24">
          <div className="inline-flex p-4 bg-stone/20 text-forest rounded-[24px] mb-8">
            <BrainCircuit size={40} />
          </div>
          <h1 className="serif text-6xl font-bold text-forest tracking-tight mb-6">Garden Doctor</h1>
          <p className="text-sage max-w-xl mx-auto text-lg leading-relaxed font-medium">Upload a botanical snapshot and our AI will perform a deep scan to identify diseases and prescribe professional care rituals.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Upload Section */}
          <section className="bg-white p-10 rounded-[60px] border border-stone/30 shadow-sm flex flex-col">
            <h2 className="serif text-2xl font-bold text-forest mb-8 flex items-center gap-3">
              <Camera size={24} className="text-moss" /> Analysis Chamber
            </h2>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-square rounded-[48px] rounded-bl-none border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
                selectedImage ? "border-moss bg-stone/5" : "border-stone/40 hover:border-moss hover:bg-stone/5"
              } relative overflow-hidden card-shadow`}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Selected plant" className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700" />
              ) : (
                <>
                  <Upload className="text-stone mb-6" size={64} />
                  <p className="text-xs font-bold text-sage uppercase tracking-[0.3em]">Drop botanical image</p>
                  <p className="text-[10px] text-stone mt-3 uppercase tracking-widest font-bold">RAW, JPG, PNG (MAX 5MB)</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <div className="mt-10 flex flex-col gap-5">
              <button
                onClick={analyzePlant}
                disabled={!selectedImage || analyzing}
                className={`w-full h-16 rounded-full font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 ${
                  !selectedImage || analyzing
                    ? "bg-stone/20 text-stone cursor-not-allowed"
                    : "bg-forest text-white hover:bg-forest/90 shadow-2xl shadow-forest/20"
                }`}
              >
                {analyzing ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> SCANNING...
                  </>
                ) : (
                  <>
                    <BrainCircuit size={18} /> INITIATE DIAGNOSIS
                  </>
                )}
              </button>
              {selectedImage && (
                <button 
                  onClick={() => {setSelectedImage(null); setResult(null);}}
                  className="text-[10px] font-bold text-stone uppercase tracking-widest hover:text-red-800 transition-colors"
                >
                  Clear Entry
                </button>
              )}
            </div>
          </section>

          {/* Results Section */}
          <section className="flex">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-forest text-stone/90 p-10 lg:p-12 rounded-[60px] border border-forest shadow-2xl shadow-forest/20 flex flex-col h-full w-full"
                >
                  <h2 className="serif text-2xl font-bold text-moss mb-8 flex items-center gap-3">
                    <Leaf size={24} /> Prescription
                  </h2>
                  <div className="prose prose-invert prose-moss max-w-none text-stone/80 markdown-body serif italic">
                    <Markdown>{result}</Markdown>
                  </div>
                  <div className="mt-auto pt-10 border-t border-white/10 flex items-center gap-3 text-[10px] text-stone/40 uppercase tracking-widest font-bold">
                    <AlertCircle size={14} className="text-moss" />
                    <span>Cross-verify with certified experts for critical cases.</span>
                  </div>
                </motion.div>
              ) : (
                <div className="w-full border-2 border-dashed border-stone/30 rounded-[60px] flex flex-col items-center justify-center p-12 text-center text-sage bg-white/40 backdrop-blur-sm">
                   {analyzing ? (
                     <div className="flex flex-col items-center">
                        <Loader2 size={64} className="animate-spin text-moss mb-10" />
                        <h3 className="serif text-3xl font-bold text-forest mb-4">Processing bio-data...</h3>
                        <p className="text-sm font-medium">Our neural network is mapping your specimen against global botanical databases.</p>
                     </div>
                   ) : (
                     <>
                        <BrainCircuit size={64} className="mb-10 opacity-10 text-forest" />
                        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">Ready for scan input</p>
                     </>
                   )}
                </div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  );
}
