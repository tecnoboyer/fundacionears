'use client';

import { useParams, useRouter } from 'next/navigation';

// ─── Tipos ────────────────────────────────────────────────────────────────────

type VideoStatus = 'todo' | 'doing' | 'done' | 'blocked';

interface Video {
  id: string;
  title: string;
  status: VideoStatus;
  duration: string;
  assignee: string;
  description: string;
  uploadDate: string;
  views: number;
  likes: number;
  tags: string[];
}

// ─── Datos de prueba (Mock data) ──────────────────────────────────────────────

const VIDEOS_DB: Record<string, Video> = {
  v1: {
    id: 'v1',
    title: 'La tarjeta amarilla',
    status: 'todo',
    duration: '12:30',
    assignee: 'Teo',
    description: 'Un análisis profundo sobre las reglas del juego en la arquitectura sostenible y cómo las tarjetas amarillas pueden cambiar el rumbo de un proyecto.',
    uploadDate: '15 junio, 2026',
    views: 0,
    likes: 0,
    tags: ['arquitectura', 'sostenibilidad', 'reglas'],
  },
  v2: {
    id: 'v2',
    title: 'Tutorial de Renderizado 3D',
    status: 'doing',
    duration: '08:45',
    assignee: 'Isabela',
    description: 'Aprende las técnicas más avanzadas de renderizado 3D para crear visualizaciones arquitectónicas impresionantes.',
    uploadDate: '10 junio, 2026',
    views: 2450,
    likes: 189,
    tags: ['3D', 'tutorial', 'renderizado'],
  },
  v3: {
    id: 'v3',
    title: 'Entrevista: Futuro del Urbanismo',
    status: 'done',
    duration: '15:20',
    assignee: 'Beto',
    description: 'Una conversación con expertos sobre las tendencias que definirán las ciudades del mañana.',
    uploadDate: '5 junio, 2026',
    views: 8920,
    likes: 654,
    tags: ['entrevista', 'urbanismo', 'futuro'],
  },
  v4: {
    id: 'v4',
    title: 'Detrás de Cámaras: Redainess',
    status: 'blocked',
    duration: '05:10',
    assignee: 'Teo',
    description: 'Un vistazo exclusivo al proceso creativo detrás de la serie Redainess.',
    uploadDate: '1 junio, 2026',
    views: 0,
    likes: 0,
    tags: ['behind-the-scenes', 'redainess'],
  },
  v5: {
    id: 'v5',
    title: 'Review de Equipos de Iluminación',
    status: 'todo',
    duration: '10:00',
    assignee: 'Isabela',
    description: 'Comparativa de los mejores equipos de iluminación para producción de video en 2026.',
    uploadDate: '20 junio, 2026',
    views: 0,
    likes: 0,
    tags: ['equipos', 'iluminación', 'review'],
  },
  v6: {
    id: 'v6',
    title: 'Animación de Personajes: Teo e Isa',
    status: 'doing',
    duration: '03:30',
    assignee: 'Beto',
    description: 'El proceso de animación de nuestros personajes principales Teo e Isabela.',
    uploadDate: '18 junio, 2026',
    views: 1200,
    likes: 95,
    tags: ['animación', 'personajes'],
  },
  v7: {
    id: 'v7',
    title: 'Q&A con la Comunidad',
    status: 'done',
    duration: '20:15',
    assignee: 'Teo',
    description: 'Respondiendo las preguntas más frecuentes de nuestra comunidad de creadores.',
    uploadDate: '12 junio, 2026',
    views: 5670,
    likes: 432,
    tags: ['Q&A', 'comunidad'],
  },
  v8: {
    id: 'v8',
    title: 'Cortometraje: La Casa Roja',
    status: 'blocked',
    duration: '07:45',
    assignee: 'Isabela',
    description: 'Un cortometraje animado que cuenta la historia de una casa muy especial.',
    uploadDate: '8 junio, 2026',
    views: 0,
    likes: 0,
    tags: ['cortometraje', 'animación'],
  },
};

// ─── Funciones auxiliares ─────────────────────────────────────────────────────

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

const STATUS_STYLES: Record<VideoStatus, { label: string; bg: string; text: string }> = {
  todo: { label: 'To Do', bg: 'bg-gray-100', text: 'text-gray-700' },
  doing: { label: 'Doing', bg: 'bg-amber-100', text: 'text-amber-700' },
  done: { label: 'Done', bg: 'bg-green-100', text: 'text-green-700' },
  blocked: { label: 'Blocked', bg: 'bg-red-100', text: 'text-red-700' },
};

// ─── Página de Detalle de Video ───────────────────────────────────────────────

export default function VideoDetailPage() {
  const router = useRouter();
  const params = useParams();
  const videoId = params.id as string;
  const video = VIDEOS_DB[videoId];

  if (!video) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Video no encontrado</h1>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-[#CC0000] text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Volver al Dashboard
          </button>
        </div>
      </div>
    );
  }

  const statusStyle = STATUS_STYLES[video.status];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-black text-white py-4 px-6 shadow-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <span className="text-xl">←</span>
            <span className="text-sm font-semibold">Volver al Dashboard</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Video Player Placeholder */}
          <div className="relative bg-black aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">🎬</div>
              <p className="text-lg font-semibold">{video.title}</p>
              <p className="text-sm text-gray-400 mt-2">Duración: {video.duration}</p>
            </div>
          </div>

          {/* Video Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h1>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span>👤 {video.assignee}</span>
                  <span>📅 {video.uploadDate}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusStyle.bg} ${statusStyle.text}`}>
                    {statusStyle.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{formatNumber(video.views)}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Vistas</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{formatNumber(video.likes)}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Likes</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{video.duration}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Duración</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{video.tags.length}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Tags</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Descripción</h2>
              <p className="text-gray-700 leading-relaxed">{video.description}</p>
            </div>

            {/* Tags */}
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {video.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="flex-1 bg-[#CC0000] text-white py-2.5 rounded font-semibold hover:bg-red-700 transition-colors">
                Editar Video
              </button>
              <button className="flex-1 bg-black text-white py-2.5 rounded font-semibold hover:bg-gray-800 transition-colors">
                Publicar
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}