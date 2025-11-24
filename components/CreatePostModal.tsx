import React, { useState } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { generateCaption } from '../services/geminiService';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (caption: string, imageUrl: string) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [mood, setMood] = useState('funny');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Create a fake local URL for preview
      const url = URL.createObjectURL(e.target.files[0]);
      setSelectedImage(url);
      setStep(2);
    }
  };

  const handleGenerateCaption = async () => {
    if (!description) return;
    setIsGenerating(true);
    const result = await generateCaption(description, mood);
    setCaption(result);
    setIsGenerating(false);
  };

  const handleSubmit = () => {
    if (selectedImage) {
      onCreate(caption, selectedImage);
      handleClose();
    }
  };

  const handleClose = () => {
    setStep(1);
    setSelectedImage(null);
    setCaption('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl animate-[fadeIn_0.2s_ease-out]">
        
        {/* Header */}
        <div className="border-b border-neutral-200 p-3 flex items-center justify-between">
          <button onClick={handleClose} className="p-1 hover:bg-neutral-100 rounded-full">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-semibold text-base">Create new post</h2>
          {step === 2 ? (
            <button 
              onClick={handleSubmit}
              className="text-blue-500 font-bold hover:text-blue-700 text-sm"
            >
              Share
            </button>
          ) : (
             <div className="w-8"></div> 
          )}
        </div>

        <div className="h-[500px] flex flex-col md:flex-row">
          {/* Step 1: Upload */}
          {step === 1 && (
             <div className="w-full h-full flex flex-col items-center justify-center space-y-4 p-8">
               <ImageIcon className="w-20 h-20 text-neutral-300" />
               <h3 className="text-xl font-light">Drag photos and videos here</h3>
               <div className="relative">
                 <button className="bg-blue-500 text-white font-semibold py-1.5 px-4 rounded-md text-sm hover:bg-blue-600 transition-colors">
                   Select from computer
                 </button>
                 <input 
                   type="file" 
                   accept="image/*" 
                   className="absolute inset-0 opacity-0 cursor-pointer"
                   onChange={handleFileChange}
                 />
               </div>
             </div>
          )}

          {/* Step 2: Edit/Caption */}
          {step === 2 && selectedImage && (
            <>
              {/* Image Preview Side */}
              <div className="w-full md:w-3/5 bg-neutral-900 flex items-center justify-center">
                 <img src={selectedImage} className="max-h-full max-w-full object-contain" alt="Preview" />
              </div>

              {/* Caption Side */}
              <div className="w-full md:w-2/5 border-l border-neutral-200 flex flex-col">
                <div className="flex items-center p-4 border-b border-neutral-100">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 mr-3 overflow-hidden">
                     <img src="https://picsum.photos/100/100?random=user" className="w-full h-full" alt="Me" />
                  </div>
                  <span className="font-semibold text-sm">my_account</span>
                </div>

                <div className="p-4 flex-1 overflow-y-auto">
                  <textarea 
                    className="w-full h-32 resize-none outline-none text-sm placeholder-neutral-400"
                    placeholder="Write a caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                  />

                  {/* AI Assistant Section */}
                  <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                       <Sparkles className="w-4 h-4 text-indigo-600" />
                       <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">AI Assistant</span>
                    </div>
                    
                    <div className="space-y-3">
                      <input 
                        className="w-full text-xs p-2 border border-indigo-200 rounded bg-white outline-none focus:border-indigo-400"
                        placeholder="Describe photo (e.g., 'Sunset at the beach')"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                      
                      <div className="flex gap-2">
                         {['Funny', 'Serious', 'Inspirational'].map(m => (
                           <button 
                             key={m}
                             onClick={() => setMood(m.toLowerCase())}
                             className={`text-[10px] px-2 py-1 rounded-full border transition-colors ${mood === m.toLowerCase() ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-neutral-600 border-neutral-300'}`}
                           >
                             {m}
                           </button>
                         ))}
                      </div>

                      <button 
                        disabled={isGenerating || !description}
                        onClick={handleGenerateCaption}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-xs font-semibold py-2 rounded flex items-center justify-center gap-2 transition-colors"
                      >
                        {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Generate Caption'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-3 border-t border-neutral-100 text-xs text-neutral-400 flex justify-between">
                   <span>Add location</span>
                   <span className="cursor-pointer">📍</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;