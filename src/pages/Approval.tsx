import { useState, useEffect } from "react";
import { Check, X, Edit2, RefreshCw, Calendar as CalendarIcon, Send, Loader2, Image as ImageIcon } from "lucide-react";
import { db } from "../lib/firebase";
import { collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";

export default function Approval() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPosts = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const q = query(collection(db, "posts"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const fetchedPosts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort by creation or date
      fetchedPosts.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setPosts(fetchedPosts);
    } catch (error) {
      console.error("Error fetching posts", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [user]);

  const updatePostStatus = async (postId: string, status: string) => {
    try {
      await updateDoc(doc(db, "posts", postId), { status });
      setPosts(posts.map(post => post.id === postId ? { ...post, status } : post));
    } catch (error) {
      console.error("Error updating post", error);
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500 max-w-5xl h-[calc(100vh-8rem)]">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a] flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">Approval Queue</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">Review and schedule AI content</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={fetchPosts}
            className="flex items-center px-3 py-1.5 bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] text-[#e4e4e7] text-[10px] font-bold uppercase rounded transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            Refresh
          </button>
          <button className="flex items-center px-3 py-1.5 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-[10px] font-bold uppercase rounded transition-colors">
            <Send className="w-3.5 h-3.5 mr-1.5" />
            Schedule Approved
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-3 min-h-0 pr-1">
        {isLoading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-6 h-6 animate-spin text-[#8b5cf6]" />
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center bg-[#18181b] border border-[#27272a] rounded-xl">
            <ImageIcon className="w-8 h-8 text-[#3f3f46] mb-3" />
            <h3 className="text-sm font-bold text-[#e4e4e7] mb-1">No posts found</h3>
            <p className="text-xs text-[#a1a1aa]">Generate content to see it here.</p>
          </div>
        ) : posts.map((post) => (
          <div key={post.id} className="bg-[#18181b] border border-[#27272a] p-3 rounded-lg flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-48 h-48 bg-[#09090b] border border-[#27272a] rounded flex-shrink-0 flex items-center justify-center relative overflow-hidden group">
              {post.imageUrl && post.imageUrl.startsWith('http') ? (
                <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover" />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e1e] to-[#09090b]" />
                  <span className="text-[#71717a] text-[10px] uppercase font-bold relative z-10 text-center px-2">Preview:<br/>{post.image || 'No Image'}</span>
                </>
              )}
            </div>
            
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#27272a] border border-[#3f3f46] text-[#a1a1aa] text-[10px] font-bold uppercase rounded">
                      {post.type}
                    </span>
                    <span className="text-[10px] font-bold text-[#71717a] uppercase flex items-center">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      {post.date || new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {post.status && (
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                      post.status === 'approved' ? 'bg-green-900/30 text-green-500' : 
                      post.status === 'rejected' ? 'bg-red-900/30 text-red-500' : 
                      'bg-yellow-900/30 text-yellow-500'
                    }`}>
                      {post.status}
                    </span>
                  )}
                </div>
                
                <div className="mt-3">
                  <label className="text-[10px] font-bold text-[#71717a] uppercase block mb-1">Generated Caption</label>
                  <p className="text-xs text-[#e4e4e7] leading-relaxed bg-[#09090b] p-3 rounded border border-[#27272a]">
                    {post.caption}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <button 
                  onClick={() => updatePostStatus(post.id, 'approved')}
                  disabled={post.status === 'approved'}
                  className="flex-1 sm:flex-none flex items-center justify-center px-3 py-1.5 bg-green-900/30 hover:bg-green-900/50 disabled:opacity-50 text-green-500 border border-green-500/30 text-[10px] font-bold uppercase rounded transition-colors"
                >
                  <Check className="w-3.5 h-3.5 mr-1" />
                  Approve
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center px-3 py-1.5 bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] text-[#e4e4e7] text-[10px] font-bold uppercase rounded transition-colors">
                  <Edit2 className="w-3.5 h-3.5 mr-1" />
                  Edit
                </button>
                <button 
                  onClick={() => updatePostStatus(post.id, 'rejected')}
                  disabled={post.status === 'rejected'}
                  className="flex-1 sm:flex-none flex items-center justify-center px-3 py-1.5 bg-red-900/30 hover:bg-red-900/50 disabled:opacity-50 text-red-500 border border-red-500/30 text-[10px] font-bold uppercase rounded transition-colors"
                >
                  <X className="w-3.5 h-3.5 mr-1" />
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
