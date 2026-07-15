import { useState, useEffect } from "react";
import { Search, Package, Plus, Filter, Loader2 } from "lucide-react";
import { db } from "../lib/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";

export default function Products() {
  const { user } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const q = query(collection(db, "products"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const fetchedProducts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(fetchedProducts);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [user]);

  const handleAddDummyItem = async () => {
    if (!user) return;
    try {
      await addDoc(collection(db, "products"), {
        userId: user.uid,
        ref: `PJ-${Math.floor(Math.random() * 10000)}`,
        cat: ["Inverno", "Verão", "Sensual"][Math.floor(Math.random() * 3)],
        price: `R$ ${(Math.random() * 100 + 50).toFixed(2).replace('.', ',')}`,
        desc: "Item de teste adicionado manualmente.",
        createdAt: new Date().toISOString()
      });
      fetchProducts();
    } catch (error) {
      console.error("Error adding dummy item", error);
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-5xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">Product Database</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Manage extracted inventory</p>
        </div>
        <button 
          onClick={handleAddDummyItem}
          className="flex items-center px-3 py-1.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-[10px] font-bold uppercase rounded transition-colors"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add Dummy Item
        </button>
      </header>
      <section className="bg-[#18181b] border border-[#27272a] rounded-xl flex flex-col overflow-hidden min-h-0">
        <div className="p-3 border-b border-[#27272a] flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#71717a]" />
            <input 
              type="text" 
              placeholder="Search by ref, category..."
              className="w-full bg-[#09090b] border border-[#27272a] rounded py-1.5 pl-8 pr-3 text-xs text-[#e4e4e7] focus:outline-none focus:border-[#3f3f46]"
            />
          </div>
          <button className="flex items-center px-3 py-1.5 bg-[#27272a] border border-[#3f3f46] text-[#e4e4e7] text-[10px] font-bold uppercase rounded hover:bg-[#3f3f46]">
            <Filter className="w-3.5 h-3.5 mr-1" />
            Filter
          </button>
        </div>
        
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <Loader2 className="w-6 h-6 animate-spin text-[#8b5cf6]" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <Package className="w-12 h-12 text-[#3f3f46] mb-3" />
            <h3 className="text-sm font-bold text-[#e4e4e7] mb-1">No products found</h3>
            <p className="text-xs text-[#a1a1aa]">Add a product or import a catalog to get started.</p>
          </div>
        ) : (
          <div className="overflow-auto flex-1">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#09090b] text-[10px] text-[#71717a] uppercase font-bold sticky top-0 border-b border-[#27272a]">
                <tr>
                  <th className="px-4 py-2 font-bold w-12">Img</th>
                  <th className="px-4 py-2 font-bold">Ref</th>
                  <th className="px-4 py-2 font-bold">Category</th>
                  <th className="px-4 py-2 font-bold">Price</th>
                  <th className="px-4 py-2 font-bold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272a]">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-[#27272a]/50 transition-colors">
                    <td className="px-4 py-2">
                      <div className="w-8 h-8 bg-[#27272a] border border-[#3f3f46] rounded flex items-center justify-center">
                        <Package className="w-3.5 h-3.5 text-[#71717a]" />
                      </div>
                    </td>
                    <td className="px-4 py-2 font-medium text-[#e4e4e7]">{product.ref}</td>
                    <td className="px-4 py-2">
                      <span className="px-2 py-0.5 bg-[#27272a] border border-[#3f3f46] text-[#a1a1aa] rounded text-[10px] font-bold uppercase">
                        {product.cat}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-green-500 font-medium">{product.price}</td>
                    <td className="px-4 py-2 text-[#a1a1aa] max-w-xs truncate" title={product.desc}>
                      {product.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
