import { HashRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileUp, Sparkles, BookOpen, PackageSearch, PenTool, CalendarCheck, Settings, LogIn } from "lucide-react";
import { cn } from "./lib/utils";
import Dashboard from "./pages/Dashboard";
import ImportCatalog from "./pages/ImportCatalog";
import EnhanceImages from "./pages/EnhanceImages";
import NewCatalog from "./pages/NewCatalog";
import Products from "./pages/Products";
import ContentGen from "./pages/ContentGen";
import Approval from "./pages/Approval";
import SettingsPage from "./pages/SettingsPage";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

function Header() {
  const { signOut } = useAuth();
  
  return (
    <header className="h-14 border-b border-[#27272a] bg-[#18181b] flex items-center justify-between px-4 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#8b5cf6] rounded flex items-center justify-center font-bold text-white text-sm">SQ</div>
        <h1 className="text-sm font-semibold tracking-tight text-[#e4e4e7]">Só Quero Pijamas <span className="text-[#71717a] font-normal text-[10px] uppercase ml-2">Content Factory</span></h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-[#27272a] rounded-full border border-[#3f3f46]">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-[10px] font-medium uppercase text-[#e4e4e7]">System Active</span>
        </div>
        <button 
          onClick={signOut}
          className="text-[10px] uppercase font-bold text-[#a1a1aa] hover:text-white transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="h-10 bg-[#18181b] border-t border-[#27272a] px-4 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-4 text-[10px] font-medium text-[#71717a]">
        <div className="flex items-center gap-1"><span className="text-blue-500">●</span> WORKER_ID: 8821</div>
        <div className="flex items-center gap-1"><span className="text-green-500">●</span> SYSTEM ONLINE</div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[10px] font-bold uppercase text-[#71717a]">v1.0.0</span>
      </div>
    </footer>
  );
}

function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: FileUp, label: "Catalog Import", path: "/import" },
    { icon: Sparkles, label: "AI Refactoring", path: "/enhance" },
    { icon: BookOpen, label: "New Catalog", path: "/new-catalog" },
    { icon: PackageSearch, label: "Product DB", path: "/products" },
    { icon: PenTool, label: "Social Content", path: "/content" },
    { icon: CalendarCheck, label: "Approval Queue", path: "/approval" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <nav className="w-56 border-r border-[#27272a] bg-[#09090b] p-3 flex flex-col gap-1 overflow-y-auto">
      <div className="text-[10px] font-bold text-[#71717a] uppercase px-2 py-2">Pipeline</div>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={cn(
            "flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors duration-200",
            location.pathname === item.path 
              ? "bg-[#27272a] text-[#e4e4e7] font-medium" 
              : "text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#e4e4e7]"
          )}
        >
          <item.icon className="w-4 h-4 shrink-0" />
          <span className="truncate">{item.label}</span>
        </Link>
      ))}

      <div className="mt-auto pt-4">
        <div className="p-3 bg-[#18181b] rounded-lg border border-[#27272a]">
          <div className="text-[10px] font-bold text-[#71717a] uppercase mb-2">API Status</div>
          <div className="flex justify-between text-[11px] mb-1 text-[#e4e4e7]"><span>OpenAI</span> <span className="text-green-500">Online</span></div>
          <div className="flex justify-between text-[11px] mb-1 text-[#e4e4e7]"><span>Gemini</span> <span className="text-green-500">Online</span></div>
          <div className="flex justify-between text-[11px] text-[#e4e4e7]"><span>Meta API</span> <span className="text-yellow-500">Standby</span></div>
        </div>
      </div>
    </nav>
  );
}

function AppContent() {
  const { user, loading, signIn } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#09090b]">
        <div className="w-6 h-6 border-2 border-[#8b5cf6] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#09090b] text-[#e4e4e7]">
        <div className="max-w-sm w-full p-6 bg-[#18181b] border border-[#27272a] rounded-xl flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#8b5cf6] rounded flex items-center justify-center font-bold text-white text-xl mb-4">SQ</div>
          <h1 className="text-lg font-bold mb-2">Authentication Required</h1>
          <p className="text-xs text-[#a1a1aa] mb-6">Please sign in to access the Content Factory pipeline.</p>
          
          <button 
            onClick={signIn}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white hover:bg-gray-100 text-black text-xs font-bold uppercase rounded transition-colors mb-4"
          >
            <LogIn className="w-4 h-4" />
            Sign in with Google
          </button>
          
          {window !== window.top && (
            <div className="text-[10px] text-yellow-500 bg-yellow-500/10 p-3 rounded border border-yellow-500/20 text-left">
              <strong>Nota sobre o Login:</strong> Se a janela do Google fechar instantaneamente, isso ocorre devido a restrições de segurança do navegador no modo de pré-visualização. 
              <br/><br/>
              <a href={window.location.href} target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#e4e4e7] hover:text-white">
                Clique aqui para abrir em uma nova aba
              </a> e fazer o login normalmente.
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="flex flex-col h-screen w-full bg-[#09090b] text-[#e4e4e7] font-sans overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-4 bg-[#09090b]">
            <div className="max-w-6xl mx-auto h-full">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/import" element={<ImportCatalog />} />
                <Route path="/enhance" element={<EnhanceImages />} />
                <Route path="/new-catalog" element={<NewCatalog />} />
                <Route path="/products" element={<Products />} />
                <Route path="/content" element={<ContentGen />} />
                <Route path="/approval" element={<Approval />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </div>
          </main>
        </div>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
