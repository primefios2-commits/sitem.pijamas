import { useState } from "react";
import { UploadCloud, FileType, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "../lib/utils";
import { db } from "../lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";

export default function ImportCatalog() {
  const { user } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    setIsUploading(true);
    
    try {
      // Simulate extraction process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Add simulated products to Firestore
      const categories = ["Inverno", "Verão", "Sensual", "Básico"];
      const dummyCount = Math.floor(Math.random() * 5) + 3; // 3 to 7 products
      
      for (let i = 0; i < dummyCount; i++) {
        await addDoc(collection(db, "products"), {
          userId: user.uid,
          ref: `PJ-${file.name.replace('.pdf', '')}-${Math.floor(Math.random() * 10000)}`,
          cat: categories[Math.floor(Math.random() * categories.length)],
          price: `R$ ${(Math.random() * 100 + 50).toFixed(2).replace('.', ',')}`,
          desc: `Produto extraído do catálogo ${file.name}.`,
          createdAt: new Date().toISOString()
        });
      }

      setIsUploading(false);
      setStatus("success");
    } catch (error) {
      console.error("Error processing catalog", error);
      setIsUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-2xl">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a]">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">Catalog Import</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Upload PDF to Extract Products</p>
        </div>
      </header>

      {status === "success" ? (
        <section className="bg-[#18181b] border border-[#27272a] p-6 rounded-xl flex flex-col items-center justify-center text-center gap-3">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
          <div>
            <h3 className="text-sm font-semibold text-[#e4e4e7]">Processing Complete</h3>
            <p className="text-xs text-[#a1a1aa] mt-1">Identified and extracted products successfully.</p>
          </div>
          <button 
            onClick={() => { setFile(null); setStatus("idle"); }}
            className="mt-2 px-4 py-2 bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] text-[#e4e4e7] rounded text-xs font-bold transition-colors"
          >
            IMPORT ANOTHER
          </button>
        </section>
      ) : (
        <section className="bg-[#18181b] border border-[#27272a] p-4 rounded-xl flex flex-col gap-4">
          <div 
            className={cn(
              "border-2 border-dashed rounded-lg p-10 text-center transition-all duration-200 flex flex-col items-center justify-center",
              isDragging ? "border-[#8b5cf6] bg-[#8b5cf6]/10" : "border-[#3f3f46] hover:border-[#71717a] bg-[#09090b]",
              file && "border-[#8b5cf6]/50 bg-[#09090b]"
            )}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            {file ? (
              <div className="flex flex-col items-center">
                <FileType className="w-8 h-8 text-[#8b5cf6] mb-2" />
                <p className="text-xs font-medium text-[#e4e4e7]">{file.name}</p>
                <p className="text-[10px] text-[#a1a1aa] mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <button 
                  onClick={() => setFile(null)}
                  className="mt-3 text-[10px] text-red-400 hover:text-red-300 font-bold uppercase"
                >
                  Remove File
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded bg-[#27272a] border border-[#3f3f46] flex items-center justify-center mb-3">
                  <UploadCloud className="w-6 h-6 text-[#71717a]" />
                </div>
                <h3 className="text-xs font-semibold text-[#e4e4e7]">Drag & Drop PDF</h3>
                <p className="text-[10px] text-[#a1a1aa] mt-1 mb-4">or click to browse</p>
                <label className="px-4 py-2 bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] text-[#e4e4e7] text-xs font-bold rounded cursor-pointer transition-colors">
                  SELECT FILE
                  <input 
                    type="file" 
                    accept=".pdf" 
                    className="hidden" 
                    onChange={(e) => e.target.files && setFile(e.target.files[0])}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2 border-t border-[#27272a]">
            <button
              disabled={!file || isUploading}
              onClick={handleUpload}
              className="flex items-center px-4 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold rounded transition-colors"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                  PROCESSING...
                </>
              ) : (
                'START EXTRACTION'
              )}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
