import { useState, useEffect } from "react";
import { Save, Key, Globe, Loader2, Check } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function SettingsPage() {
  const { user } = useAuth();
  
  const [openaiApiKey, setOpenaiApiKey] = useState("");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [fluxApiKey, setFluxApiKey] = useState("");
  const [bufferApiKey, setBufferApiKey] = useState("");
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      if (!user) {
        setIsLoading(false);
        return;
      }
      try {
        const docRef = doc(db, "settings", "global");
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setOpenaiApiKey(data.openaiApiKey || "");
          setGeminiApiKey(data.geminiApiKey || "");
          setFluxApiKey(data.fluxApiKey || "");
          setBufferApiKey(data.bufferApiKey || "");
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      } finally {
        setIsLoading(false);
      }
    }
    
    loadSettings();
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    setSaveSuccess(false);
    
    try {
      const docRef = doc(db, "settings", "global");
      await setDoc(docRef, {
        openaiApiKey,
        geminiApiKey,
        fluxApiKey,
        bufferApiKey,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error("Error saving settings:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)] text-[#e4e4e7]">
        <Loader2 className="w-6 h-6 animate-spin text-[#8b5cf6]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-4xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">System Settings</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Manage APIs and global preferences</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center px-3 py-1.5 bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-50 disabled:hover:bg-[#8b5cf6] text-white text-[10px] font-bold uppercase rounded transition-colors"
        >
          {isSaving ? (
            <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
          ) : saveSuccess ? (
            <Check className="w-3.5 h-3.5 mr-1.5" />
          ) : (
            <Save className="w-3.5 h-3.5 mr-1.5" />
          )}
          {isSaving ? "Saving..." : saveSuccess ? "Saved!" : "Save Config"}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-0">
        <section className="bg-[#18181b] border border-[#27272a] rounded-xl overflow-hidden">
          <div className="p-3 border-b border-[#27272a] bg-[#09090b]">
            <h3 className="text-xs font-bold text-[#71717a] uppercase flex items-center">
              <Key className="w-3.5 h-3.5 mr-1.5" />
              AI Engine Credentials
            </h3>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">OpenAI API Key (DALL-E 3)</label>
              <input 
                type="password" 
                placeholder="sk-..." 
                value={openaiApiKey}
                onChange={(e) => setOpenaiApiKey(e.target.value)}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Google Gemini API Key</label>
              <input 
                type="password" 
                placeholder="AIza..." 
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]" 
              />
              <p className="text-[10px] text-[#71717a] mt-1">Managed securely by AI Studio.</p>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Flux API Key (BFL)</label>
              <input 
                type="password" 
                placeholder="..." 
                value={fluxApiKey}
                onChange={(e) => setFluxApiKey(e.target.value)}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]" 
              />
            </div>
          </div>
        </section>

        <section className="bg-[#18181b] border border-[#27272a] rounded-xl overflow-hidden">
          <div className="p-3 border-b border-[#27272a] bg-[#09090b]">
            <h3 className="text-xs font-bold text-[#71717a] uppercase flex items-center">
              <Globe className="w-3.5 h-3.5 mr-1.5" />
              Social Integrations
            </h3>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Buffer API Key (Optional)</label>
              <input 
                type="password" 
                placeholder="..." 
                value={bufferApiKey}
                onChange={(e) => setBufferApiKey(e.target.value)}
                className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]" 
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
