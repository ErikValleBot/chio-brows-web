import { motion } from "motion/react";
import { Play, FileText, Download, MessageSquare, ChevronRight, LayoutDashboard, BookOpen, Settings, LogOut, Search } from "lucide-react";
import { useState } from "react";

export default function StudentPanel() {
  const [activeLesson, setActiveLesson] = useState(0);

  const lessons = [
    { title: "Introducción al Microblading", duration: "15:20", status: "completed" },
    { title: "Anatomía de la Piel y Cicatrización", duration: "24:45", status: "active" },
    { title: "Teoría del Color: Pigmentos Master", duration: "32:10", status: "locked" },
    { title: "Diseño de Cejas: Visagismo Pro", duration: "45:00", status: "locked" },
    { title: "Práctica en Látex: Trazos Básicos", duration: "28:30", status: "locked" },
  ];

  return (
    <div className="pt-16 min-h-screen bg-surface-container-lowest flex">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-outline-variant/30 hidden lg:flex flex-col sticky top-16 h-[calc(100vh-64px)]">
        <div className="p-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-full bg-secondary overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdx6f-qpXF0X1K2agIviT759StDo1dUoAsKr8KGsg6mHh4xyQ3rrL6jqZkCplNtqw5MYsk1lEFst1Q5b0IKwaaXKhOxJZ6pNETxEru-j0gus-EVd2TYRMyK_3HNCzfwto5B4CfyE2NbWbLs_9xPGSXiIFDhbyIZev467dcGjN2lrRCu-wHzthVAlbMWExSQHPoYrHrT7NDUdj4gNxER4d316T6VZ4T1JZPE1j3-3-eD1oz2of_fGRm3a5JgqjxlM1b7xNCo5zb1w"
                alt="Student"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="font-headline text-sm">Elena Rodriguez</h4>
              <p className="text-[10px] font-label uppercase tracking-widest text-secondary">Pro Student</p>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { icon: LayoutDashboard, label: "Dashboard", active: false },
              { icon: BookOpen, label: "Mis Cursos", active: true },
              { icon: MessageSquare, label: "Comunidad", active: false },
              { icon: Settings, label: "Ajustes", active: false },
            ].map((item, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-label transition-all ${
                  item.active ? 'bg-secondary/10 text-secondary font-bold' : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-outline-variant/30">
          <button className="w-full flex items-center gap-4 px-4 py-3 text-sm font-label text-error hover:bg-error/5 rounded-lg transition-all">
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">
                <span>Mis Cursos</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-secondary font-bold">Microblading Masterclass</span>
              </div>
              <h1 className="text-3xl font-headline">2. Anatomía de la Piel</h1>
            </div>
            <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-outline-variant/30">
              <div className="w-32 h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="w-[35%] h-full bg-secondary"></div>
              </div>
              <span className="text-xs font-label font-bold text-secondary">35% Completado</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Video Player Section */}
            <div className="lg:col-span-8 space-y-8">
              <div className="aspect-video bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl relative group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHyHmByVH9v94BhyqeeYWv8yAooyBJF2GeUsmpW8k-5FkXcaMduPFchQd5fopmU6HnTFe9ESPfLRTWxgv1-ybWA8bZvC9Qg5FTbo9kfTOgZvb_6MKPSpNmdBSP_Mv1k0_jau0ofQV2QzU5itclQ5zKZ9udWVV91i8bNLSrGkbCqQIdYfm_9-8mGq5Y0ooMM7l_YeVx7OKTCt3_S4TgHVmReyUoizN-6Vp3_Kd1a9B8zsvl8rVJEoygh-A4mf1AfuSEW8aQQBAMAQ"
                  alt="Video Lesson"
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-24 h-24 bg-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center border border-white/20 hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-white fill-current" />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-6">
                      <Play className="w-5 h-5 fill-current" />
                      <div className="w-96 h-1 bg-white/30 rounded-full overflow-hidden">
                        <div className="w-[40%] h-full bg-secondary"></div>
                      </div>
                      <span className="text-xs font-label">12:45 / 24:45</span>
                    </div>
                    <Settings className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-3xl border border-outline-variant/30">
                <div className="flex gap-10 border-b border-outline-variant/30 mb-8">
                  <button className="pb-4 border-b-2 border-secondary text-secondary font-bold text-sm font-label uppercase tracking-widest">Notas de Clase</button>
                  <button className="pb-4 text-on-surface-variant font-medium text-sm font-label uppercase tracking-widest hover:text-on-surface">Recursos</button>
                  <button className="pb-4 text-on-surface-variant font-medium text-sm font-label uppercase tracking-widest hover:text-on-surface">Preguntas</button>
                </div>
                <div className="prose prose-zinc max-w-none">
                  <h3 className="font-headline text-xl mb-4">Puntos Clave de la Lección</h3>
                  <ul className="space-y-4 text-on-surface-variant font-body leading-relaxed">
                    <li>La epidermis es la capa más externa y donde ocurre la retención inicial del pigmento.</li>
                    <li>Debemos trabajar en la unión dermo-epidérmica para evitar migraciones o pérdida total.</li>
                    <li>El proceso de fagocitosis determinará el color final después de 30 días.</li>
                  </ul>
                  <div className="mt-10 p-6 bg-surface-container-low rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <FileText className="w-6 h-6 text-secondary" />
                      <div>
                        <p className="font-bold text-sm">Guía de Anatomía PDF</p>
                        <p className="text-xs text-on-surface-variant">2.4 MB • Descarga Directa</p>
                      </div>
                    </div>
                    <button className="p-3 bg-white rounded-xl shadow-sm hover:bg-secondary hover:text-white transition-all">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson List Section */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl border border-outline-variant/30 overflow-hidden sticky top-24">
                <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center">
                  <h3 className="font-headline text-lg">Contenido del Curso</h3>
                  <span className="text-xs font-label text-on-surface-variant">12 Lecciones</span>
                </div>
                <div className="max-h-[600px] overflow-y-auto">
                  {lessons.map((lesson, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveLesson(i)}
                      className={`w-full p-6 flex gap-4 text-left border-b border-outline-variant/10 transition-colors ${
                        i === activeLesson ? 'bg-secondary/5' : 'hover:bg-surface-container-lowest'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        lesson.status === 'completed' ? 'bg-secondary text-white' : 
                        lesson.status === 'active' ? 'bg-secondary/20 text-secondary border border-secondary/30' : 
                        'bg-zinc-100 text-zinc-400'
                      }`}>
                        {lesson.status === 'completed' ? <CheckCircleIcon /> : <Play className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className={`text-sm font-bold mb-1 ${i === activeLesson ? 'text-secondary' : 'text-on-surface'}`}>
                          {lesson.title}
                        </h4>
                        <div className="flex items-center gap-3 text-[10px] font-label uppercase tracking-widest text-on-surface-variant">
                          <span>{lesson.duration}</span>
                          {lesson.status === 'active' && <span className="text-secondary font-bold">• Reproduciendo</span>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function CheckCircleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
