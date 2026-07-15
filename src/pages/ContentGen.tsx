import { useState, useEffect } from "react";
import { PenTool, Instagram, FileText, Hash, Loader2, Check } from "lucide-react";
import { db } from "../lib/firebase";
import { collection, query, where, getDocs, addDoc, getDoc, doc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";
import { GoogleGenAI } from "@google/genai";

export default function ContentGen() {
  const { user } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [success, setSuccess] = useState(false);
  const [settings, setSettings] = useState<any>({});
  const [productsCount, setProductsCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      if (!user) return;
      // Load Settings
      const docRef = doc(db, "settings", "global");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }

      // Load products count
      const q = query(collection(db, "products"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      setProductsCount(querySnapshot.size);
    }
    loadData();
  }, [user]);

  const handleGenerate = async () => {
    if (!user) return;
    setIsGenerating(true);
    setSuccess(false);

    try {
      // Get all products
      const q = query(collection(db, "products"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const products = querySnapshot.docs.map(doc => doc.data());

      if (products.length === 0) {
        alert("No products available to generate content for.");
        setIsGenerating(false);
        return;
      }

      // We'll generate 2 dummy posts based on random products
      let captions = [
        "Aproveite a nova coleção de pijamas com conforto inigualável! 🌙✨ #Pijamas #Conforto #ModaIntima",
        "Promoção especial: Renove suas noites de sono com as melhores peças. 💤🛍️ #Promoção #DormirBem"
      ];

      // Try to use Gemini if API key is set
      if (settings.geminiApiKey) {
        try {
          const ai = new GoogleGenAI({ apiKey: settings.geminiApiKey });
          const prompt = `Gere 2 legendas curtas para o Instagram para uma loja de pijamas chamada "Só Quero Pijamas".
          Use um tom elegante e aconchegante. Inclua emojis e hashtags.
          Responda no formato:
          1. [Legenda 1]
          2. [Legenda 2]`;
          
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
          });

          if (response.text) {
            const matches = response.text.match(/\d\.\s+(.*)/g);
            if (matches && matches.length >= 2) {
              captions = matches.map(m => m.replace(/^\d\.\s+/, ''));
            }
          }
        } catch (e) {
          console.error("Gemini Generation Error", e);
        }
      }

      // Create posts
      for (let i = 0; i < 2; i++) {
        const product = products[Math.floor(Math.random() * products.length)];
        await addDoc(collection(db, "posts"), {
          userId: user.uid,
          productId: product.ref,
          caption: captions[i],
          type: i === 0 ? "Feed" : "Story",
          status: "pending",
          image: `Produto: ${product.ref}`,
          createdAt: new Date().toISOString()
        });
      }

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error generating content", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-5xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">Social Content Generator</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Create posts and copies automatically</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 min-h-0">
        <section className="md:col-span-7 bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col gap-4 overflow-y-auto">
          
          <div className="bg-[#09090b] border border-[#27272a] rounded p-3 mb-2 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#71717a] uppercase">Available Products</p>
              <p className="text-sm font-semibold text-[#e4e4e7]">{productsCount} products in database</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-[#71717a] uppercase">AI Engine</p>
              <p className={`text-xs font-semibold ${settings.geminiApiKey ? 'text-green-500' : 'text-yellow-500'}`}>
                {settings.geminiApiKey ? 'Gemini API Active' : 'Fallback Mode'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Content Plan</label>
              <select className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]">
                <option>1 Week (7 posts, 14 stories)</option>
                <option>2 Weeks (14 posts, 28 stories)</option>
                <option>4 Weeks (30 days full plan)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-2">Formats to Generate</label>
              <div className="space-y-2">
                {[
                  { id: "feed", label: "Feed (Single / Carousel)" },
                  { id: "story", label: "Stories (Polls, Promo)" },
                  { id: "reels", label: "Reels (Scripts + Covers)" }
                ].map((format) => (
                  <label key={format.id} className="flex items-center p-2.5 border border-[#27272a] bg-[#09090b] rounded cursor-pointer hover:bg-[#18181b] transition-colors">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-[#8b5cf6] bg-[#09090b] border-[#3f3f46]" defaultChecked />
                    <span className="ml-2 text-xs font-medium text-[#e4e4e7]">{format.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#71717a] uppercase mb-1">Voice Tone (Copywriting)</label>
              <select className="w-full bg-[#09090b] border border-[#27272a] rounded p-2 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]">
                <option>Elegant & Premium (Quality Focus)</option>
                <option>Cozy & Comfort (Rest Focus)</option>
                <option>Promo & Direct (Sales Focus)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 mt-auto">
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || productsCount === 0}
              className="flex items-center w-full justify-center px-4 py-2 bg-[#8b5cf6] hover:bg-[#7c3aed] disabled:opacity-50 text-white text-xs font-bold rounded transition-colors uppercase"
            >
              {isGenerating ? (
                <><Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" /> Generating...</>
              ) : success ? (
                <><Check className="w-3.5 h-3.5 mr-2" /> Generated Successfully!</>
              ) : (
                <><PenTool className="w-3.5 h-3.5 mr-2" /> Generate Schedule & Copy</>
              )}
            </button>
          </div>
        </section>

        <section className="md:col-span-5 bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex flex-col overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"></div>
          <h3 className="text-xs font-bold text-[#e4e4e7] uppercase flex items-center mb-4 mt-1">
            <Instagram className="w-3.5 h-3.5 mr-2" />
            AI Output Details
          </h3>
          <ul className="space-y-4 mt-2">
            <li className="flex items-start">
              <FileText className="w-4 h-4 text-[#71717a] mr-3 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#e4e4e7]">Persuasive Captions</p>
                <p className="text-[10px] text-[#a1a1aa] mt-0.5">Tailored texts with CTAs and targeted emojis.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Hash className="w-4 h-4 text-[#71717a] mr-3 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#e4e4e7]">Optimized Hashtags</p>
                <p className="text-[10px] text-[#a1a1aa] mt-0.5">Algorithm-friendly sets for organic reach.</p>
              </div>
            </li>
            <li className="flex items-start">
              <PenTool className="w-4 h-4 text-[#71717a] mr-3 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#e4e4e7]">Video Scripts</p>
                <p className="text-[10px] text-[#a1a1aa] mt-0.5">Short-form templates with audio suggestions.</p>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
