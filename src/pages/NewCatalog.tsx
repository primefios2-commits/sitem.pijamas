import { BookOpen, Settings2, Download } from "lucide-react";

export default function NewCatalog() {
  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-5xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">New Catalog Generator</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Assemble final PDF with enhanced arts</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
        <section className="bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col gap-4 overflow-y-auto">
          <h3 className="text-xs font-bold text-[#71717a] uppercase flex items-center gap-2 border-b border-[#27272a] pb-2">
            <Settings2 className="w-3.5 h-3.5" />
            Layout Settings
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Document Size</label>
              <select className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]">
                <option>A4 (210 x 297 mm)</option>
                <option>Letter (216 x 279 mm)</option>
                <option>Digital (1080 x 1920 px) - WhatsApp</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Orientation</label>
              <div className="flex space-x-2">
                <label className="flex-1 flex items-center justify-center p-2 border border-[#27272a] bg-[#09090b] rounded cursor-pointer hover:bg-[#18181b]">
                  <input type="radio" name="orientation" value="portrait" className="hidden" defaultChecked />
                  <span className="text-xs font-medium text-[#e4e4e7]">Portrait</span>
                </label>
                <label className="flex-1 flex items-center justify-center p-2 border border-[#27272a] bg-[#09090b] rounded cursor-pointer hover:bg-[#18181b]">
                  <input type="radio" name="orientation" value="landscape" className="hidden" />
                  <span className="text-xs font-medium text-[#e4e4e7]">Landscape</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Margins</label>
              <select className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]">
                <option>No Margins (Full Bleed)</option>
                <option>Standard (15mm)</option>
                <option>Wide (25mm)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 mt-auto">
            <button className="flex items-center w-full justify-center px-4 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs font-bold rounded transition-colors uppercase">
              <BookOpen className="w-3.5 h-3.5 mr-2" />
              Generate PDF
            </button>
          </div>
        </section>

        <section className="bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col items-center justify-center">
          <div className="w-48 h-64 bg-[#09090b] rounded shadow-xl border border-[#27272a] flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8b5cf6]/10 to-transparent" />
            <BookOpen className="w-8 h-8 text-[#3f3f46] mb-2 relative z-10" />
            <p className="text-[10px] text-[#71717a] uppercase font-bold relative z-10">Preview</p>
          </div>
        </section>
      </div>
    </div>
  );
}
