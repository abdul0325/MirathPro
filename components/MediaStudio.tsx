import React, { useState } from 'react';
import { editImageWithAI, generatePropertyVideo } from '../services/geminiService';
import { ICONS } from '../constants';

export const MediaStudio: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'image' | 'video'>('image');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResultUrl(null);
      setErrorMsg(null);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result as string;
        // Remove data URL prefix for API
        const data = base64.split(',')[1];
        resolve(data);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleProcess = async () => {
    if (!selectedFile || !prompt) return;
    setIsProcessing(true);
    setErrorMsg(null);
    
    try {
      const base64 = await convertToBase64(selectedFile);
      
      if (activeMode === 'image') {
        const editedImage = await editImageWithAI(base64, prompt, selectedFile.type);
        if (editedImage) setResultUrl(editedImage);
        else throw new Error("No image generated");
      } else {
        const videoUrl = await generatePropertyVideo(base64, prompt);
        if (videoUrl) setResultUrl(videoUrl);
        else throw new Error("No video generated");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Operation failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-12 mb-24 animate-fadeIn">
      {/* Responsive Toggle */}
      <div className="glass-panel p-1.5 rounded-2xl mb-8 flex flex-col sm:flex-row justify-center w-full sm:w-max mx-auto gap-2 sm:gap-0">
        <button
          onClick={() => { setActiveMode('image'); setResultUrl(null); }}
          className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-xl transition-all w-full sm:w-auto ${
            activeMode === 'image' 
            ? 'bg-emerald-600 text-white shadow-lg' 
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <ICONS.Wand className="w-4 h-4" />
          <span>Fix Document / Edit Asset</span>
        </button>
        <button
          onClick={() => { setActiveMode('video'); setResultUrl(null); }}
          className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-xl transition-all w-full sm:w-auto ${
            activeMode === 'video' 
            ? 'bg-indigo-600 text-white shadow-lg' 
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <ICONS.Video className="w-4 h-4" />
          <span>Animate Property (Veo)</span>
        </button>
      </div>

      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-700 shadow-2xl">
        <h3 className="text-xl md:text-2xl font-serif text-white mb-2">
          {activeMode === 'image' ? 'AI Document & Asset Editor' : 'Property Visualizer (Veo)'}
        </h3>
        <p className="text-slate-400 mb-6 text-sm md:text-base">
          {activeMode === 'image' 
            ? 'Upload a scanned deed or property photo. Use AI to clean noise, remove stains, or modify details.' 
            : 'Upload a static photo of a property or asset. Use Veo to generate a cinematic flyover video.'}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Side */}
          <div className="space-y-4">
            <div className="border-2 border-dashed border-slate-700/60 bg-slate-800/20 rounded-xl p-8 text-center hover:border-emerald-500/50 hover:bg-slate-800/40 transition-all cursor-pointer relative h-64 flex flex-col items-center justify-center">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="max-h-full max-w-full rounded-lg shadow-lg object-contain" />
              ) : (
                <div className="text-slate-500">
                  <ICONS.Media className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Click to upload image</p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">
                {activeMode === 'image' ? 'Editing Instruction' : 'Video Prompt'}
              </label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={activeMode === 'image' ? "E.g., Remove the coffee stain, enhance contrast, add a 'SOLD' sign" : "E.g., A cinematic drone shot moving slowly towards the house, sunset lighting"}
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl p-3 text-slate-200 h-24 focus:border-emerald-500 focus:outline-none resize-none"
              />
            </div>

            <button
              onClick={handleProcess}
              disabled={isProcessing || !selectedFile || !prompt}
              className={`w-full py-4 rounded-xl font-bold flex justify-center items-center space-x-2 transition-all shadow-lg ${
                isProcessing || !selectedFile || !prompt
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <span>Generate {activeMode === 'image' ? 'Edit' : 'Video'}</span>
              )}
            </button>
            {errorMsg && <p className="text-red-400 text-sm mt-2">{errorMsg}</p>}
          </div>

          {/* Result Side */}
          <div className="bg-slate-950/50 rounded-xl border border-slate-700/60 flex flex-col items-center justify-center p-4 min-h-[300px] lg:h-auto">
            {resultUrl ? (
              activeMode === 'image' ? (
                <img src={resultUrl} alt="Result" className="max-w-full max-h-[400px] rounded-lg shadow-2xl border border-emerald-500/30" />
              ) : (
                <video src={resultUrl} controls className="max-w-full max-h-[400px] rounded-lg shadow-2xl border border-indigo-500/30" autoPlay loop />
              )
            ) : (
              <div className="text-slate-600 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                    <ICONS.Wand className="w-6 h-6 opacity-20" />
                </div>
                <p>AI Output will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};