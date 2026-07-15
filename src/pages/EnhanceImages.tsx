import { useState } from "react";
import { Sparkles, Wand2, Image as ImageIcon } from "lucide-react";

export default function EnhanceImages() {
  const [prompt, setPrompt] = useState("Refaça esta página deixando-a mais bonita, elegante, premium e moderna, mantendo exatamente os mesmos pijamas, roupas, estampas e modelos. Você pode alterar fundo, iluminação, disposição dos produtos, decoração e identidade visual, porém nunca alterar os produtos.");
  const [model, setModel] = useState("gemini");
  
  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-5xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">AI Refactoring</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Enhance Visual Quality with AI</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left Column: AI Config */}
        <section className="lg:col-span-7 bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col gap-4 overflow-y-auto">
          <h3 className="text-xs font-bold text-[#71717a] uppercase flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Generation Parameters
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Select AI Engine</label>
              <select 
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]"
              >
                <option value="gemini">Google Gemini 3.1 Pro</option>
                <option value="openai">OpenAI DALL-E 3</option>
                <option value="flux">Flux.1 Pro (Recommended)</option>
                <option value="ideogram">Ideogram</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Refinement Prompt</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={6}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46] resize-none"
              />
              <p className="text-[10px] text-[#71717a] mt-1">
                Note: Do not alter the actual product features (colors, patterns, shapes).
              </p>
            </div>
          </div>
            
          <div className="pt-2 mt-auto">
            <button className="flex items-center w-full justify-center px-4 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs font-bold rounded transition-colors uppercase">
              <Wand2 className="w-3.5 h-3.5 mr-2" />
              Regenerate All Images
            </button>
          </div>
        </section>

        {/* Right Column: Queue */}
        <section className="lg:col-span-5 bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col gap-3 overflow-hidden">
          <div className="flex justify-between items-center border-b border-[#27272a] pb-2">
            <h3 className="text-xs font-bold text-[#71717a] uppercase flex items-center">
              <ImageIcon className="w-3.5 h-3.5 mr-1.5" />
              Queue (24)
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-[#09090b] rounded border border-[#27272a]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#27272a] rounded flex items-center justify-center border border-[#3f3f46]">
                    <ImageIcon className="w-3.5 h-3.5 text-[#71717a]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#e4e4e7]">pagina_{String(i).padStart(2, '0')}.png</span>
                </div>
                <span className="text-[10px] text-[#71717a] uppercase font-bold bg-[#18181b] px-1.5 py-0.5 rounded border border-[#27272a]">Pending</span>
              </div>
            ))}
            <div className="text-center text-[10px] text-[#71717a] uppercase font-bold pt-2">
              + 17 more images...
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
