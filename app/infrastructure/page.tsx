'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// ─── Tipos ────────────────────────────────────────────────────────────────────

type VideoStatus = 'todo' | 'doing' | 'done' | 'blocked';

interface Video {
  id: string;
  title: string;
  status: VideoStatus;
  duration: string;
  assignee: string;
}

// ─── Datos de prueba (Mock data) ──────────────────────────────────────────────

const STATS = {
  ytSubscribers: 124500,
  appSubscriptions: 8320,
  videosPerWeek: 4.5,
};

const VIDEOS: Video[] = [
  { id: 'v1', title: 'La tarjeta amarilla', status: 'todo', duration: '12:30', assignee: 'Teo' },
  { id: 'v2', title: 'Tutorial de Renderizado 3D', status: 'doing', duration: '08:45', assignee: 'Isabela' },
  { id: 'v3', title: 'Entrevista: Futuro del Urbanismo', status: 'done', duration: '15:20', assignee: 'Beto' },
  { id: 'v4', title: 'Detrás de Cámaras: Redainess', status: 'blocked', duration: '05:10', assignee: 'Teo' },
  { id: 'v5', title: 'Review de Equipos de Iluminación', status: 'todo', duration: '10:00', assignee: 'Isabela' },
  { id: 'v6', title: 'Animación de Personajes: Teo e Isa', status: 'doing', duration: '03:30', assignee: 'Beto' },
  { id: 'v7', title: 'Q&A con la Comunidad', status: 'done', duration: '20:15', assignee: 'Teo' },
  { id: 'v8', title: 'Cortometraje: La Casa Roja', status: 'blocked', duration: '07:45', assignee: 'Isabela' },
];

// ─── Funciones auxiliares (Helpers) ───────────────────────────────────────────

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

// ─── Barra de navegación superior ─────────────────────────────────────────────

function TopNavbar() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/logout', { method: 'POST' });
      window.location.href = '/'; 
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <header className="h-14 bg-black flex items-center justify-between px-6 shadow-md z-10">
      <div className="flex items-center gap-4">
        <Image
          src="/motionLogo.png"
          alt="Motion Canada"
          width={120}
          height={36}
          className="object-contain"
          priority
        />
        <span className="hidden sm:block text-xs font-semibold uppercase tracking-widest text-gray-400 border-l border-gray-700 pl-4">
          Video Production & Performance
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 hidden md:block">Creator Portal</span>
        <div className="w-8 h-8 rounded-full bg-[#CC0000] flex items-center justify-center text-white text-xs font-bold select-none">
          PM
        </div>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white bg-transparent hover:bg-gray-800 border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded transition-all disabled:opacity-50"
        >
          {loggingOut ? (
            <>
              <span className="animate-spin text-sm">⟳</span> Cerrando sesión…
            </>
          ) : (
            <>
              <span className="text-sm">→</span> Cerrar sesión
            </>
          )}
        </button>
      </div>
    </header>
  );
}

// ─── Tarjetas de Estadísticas (Stats Cards) ───────────────────────────────────

function StatsCards() {
  const cards = [
    { title: 'YouTube Subscribers', value: formatNumber(STATS.ytSubscribers), icon: '▶️', color: 'text-red-600', bg: 'bg-red-50' },
    { title: 'App Subscriptions', value: formatNumber(STATS.appSubscriptions), icon: '📱', color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Videos / Week', value: STATS.videosPerWeek.toFixed(1), icon: '🎥', color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {cards.map((card) => (
        <div key={card.title} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full ${card.bg} flex items-center justify-center text-2xl`}>
            {card.icon}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{card.title}</p>
            <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Banner Lateral (Side Banner) ─────────────────────────────────────────────

function SideBanner() {
  const router = useRouter();
  const buttons = [
    { label: 'Video Library', icon: '🎬', path: '/dashboard/library/videos' },
    { label: 'Escenas Library', icon: '🎞️', path: '/dashboard/library/escenas' },
    { label: 'Support Helpdesk', icon: '🎧', path: '/dashboard/support' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-2 shadow-sm min-h-full">
      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">Navigation</h3>
      {buttons.map((btn) => (
        <button
          key={btn.path}
          onClick={() => router.push(btn.path)}
          className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-[#CC0000] hover:text-white transition-colors"
        >
          <span className="text-xl">{btn.icon}</span>
          {btn.label}
        </button>
      ))}
    </aside>
  );
}

// ─── Tablero de Producción (Cartesian Plane) ──────────────────────────────────

function ProductionBoard() {
  const router = useRouter();
  const statuses: { key: VideoStatus; label: string; color: string; bgColor: string; borderColor: string }[] = [
    { key: 'todo', label: 'To Do', color: 'text-gray-700', bgColor: 'bg-gray-50', borderColor: 'border-gray-200' },
    { key: 'doing', label: 'Doing', color: 'text-amber-700', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' },
    { key: 'blocked', label: 'Blocked', color: 'text-red-700', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
    { key: 'done', label: 'Done', color: 'text-green-700', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Video Production Pipeline</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statuses.map((status) => {
          const videosInStatus = VIDEOS.filter((v) => v.status === status.key);
          return (
            <div key={status.key} className={`border ${status.borderColor} rounded-lg overflow-hidden ${status.bgColor}`}>
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-white/50">
                <h3 className={`text-sm font-bold uppercase tracking-wide ${status.color}`}>
                  {status.label} ({videosInStatus.length})
                </h3>
              </div>
              <div className="p-2 max-h-72 overflow-y-auto">
                {videosInStatus.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">No videos in this status</p>
                ) : (
                  <table className="w-full text-sm">
                    <tbody>
                      {videosInStatus.map((video) => (
                        <tr
                          key={video.id}
                          onClick={() => router.push(`/dashboard/video/${video.id}`)}
                          className="cursor-pointer hover:bg-white/80 transition-colors border-b border-gray-100 last:border-0 group"
                        >
                          <td className="py-2.5 px-3">
                            <div className="font-medium text-gray-800 truncate group-hover:text-[#CC0000] transition-colors">
                              {video.title}
                            </div>
                            <div className="text-xs text-gray-500 flex gap-3 mt-0.5">
                              <span>⏱️ {video.duration}</span>
                              <span>👤 {video.assignee}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className="text-gray-400 text-xs group-hover:text-[#CC0000] transition-colors">→</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Página principal (Dashboard) ─────────────────────────────────────────────

export default function VideoProductionDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <TopNavbar />
      <div className="flex flex-1 overflow-hidden">
        <SideBanner />
        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-8 bg-[#CC0000] rounded-full" />
            <h1 className="text-2xl font-bold text-black">Creator Dashboard</h1>
          </div>
          <p className="text-sm text-gray-500 mb-6 ml-4">
            Video Production & Channel Performance · Motion Canada
          </p>

          <StatsCards />
          <ProductionBoard />
        </main>
      </div>
    </div>
  );
}