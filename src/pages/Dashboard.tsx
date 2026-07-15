import { Activity, Image as ImageIcon, BookCopy, Share2 } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { label: "Catálogos Processados", value: "0", icon: BookCopy, color: "text-blue-500" },
    { label: "Imagens Aprimoradas", value: "0", icon: ImageIcon, color: "text-purple-500" },
    { label: "Posts Gerados", value: "0", icon: Activity, color: "text-green-500" },
    { label: "Publicados", value: "0", icon: Share2, color: "text-orange-500" },
  ];

  return (
    <div className="flex flex-col gap-4 h-full animate-in fade-in duration-500">
      <header className="flex items-center justify-between pb-2 border-b border-[#27272a]">
        <div>
          <h2 className="text-sm font-semibold text-[#e4e4e7]">Dashboard Overview</h2>
          <p className="text-[10px] text-[#a1a1aa] uppercase mt-0.5">System Status & Metrics</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#18181b] border border-[#27272a] p-4 rounded-xl flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <p className="text-[10px] font-bold text-[#71717a] uppercase">{stat.label}</p>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold mt-2 text-[#e4e4e7]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#18181b] border border-[#27272a] rounded-xl p-4 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded bg-[#27272a] border border-[#3f3f46] flex items-center justify-center mb-3">
          <Activity className="w-6 h-6 text-[#71717a]" />
        </div>
        <h3 className="text-xs font-semibold text-[#e4e4e7]">No Recent Activity</h3>
        <p className="text-[10px] text-[#a1a1aa] mt-1 max-w-sm">Import a new catalog to start the automated pipeline.</p>
      </div>
    </div>
  );
}
