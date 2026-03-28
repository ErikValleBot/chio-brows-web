import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Play, CheckCircle2, Clock, Users, Star, ArrowRight, Download, MessageSquare } from "lucide-react";

export default function CourseDetailPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Course Hero */}
      <section className="bg-surface-dim py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-label uppercase tracking-widest rounded-full border border-secondary/20">Masterclass</span>
              <div className="flex items-center gap-1 text-secondary">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-label font-bold">4.9 (124 reviews)</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline leading-tight text-primary mb-8">
              Microblading: <span className="italic">La Guía Definitiva</span> para Artistas
            </h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed mb-10 max-w-xl">
              Desde la teoría del color hasta la técnica de trazos hiper-realistas. El programa más completo para dominar el arte del microblading desde cero.
            </p>
            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Clock className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Duración</p>
                  <p className="text-sm font-bold">12 Horas HD</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Users className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Estudiantes</p>
                  <p className="text-sm font-bold">2,450+ Inscritos</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="aspect-video bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHyHmByVH9v94BhyqeeYWv8yAooyBJF2GeUsmpW8k-5FkXcaMduPFchQd5fopmU6HnTFe9ESPfLRTWxgv1-ybWA8bZvC9Qg5FTbo9kfTOgZvb_6MKPSpNmdBSP_Mv1k0_jau0ofQV2QzU5itclQ5zKZ9udWVV91i8bNLSrGkbCqQIdYfm_9-8mGq5Y0ooMM7l_YeVx7OKTCt3_S4TgHVmReyUoizN-6Vp3_Kd1a9B8zsvl8rVJEoygh-A4mf1AfuSEW8aQQBAMAQ"
                  alt="Course Preview"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white fill-current" />
                  </button>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-secondary text-on-secondary p-8 rounded-2xl shadow-xl max-w-[280px]">
                <p className="text-[10px] font-label uppercase tracking-widest mb-2 opacity-80">Oferta Limitada</p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-headline">$299.00</span>
                  <span className="text-sm line-through opacity-50">$550.00</span>
                </div>
                <Link
                  to="/student-panel"
                  className="w-full py-3 bg-white text-secondary font-bold rounded-lg hover:bg-zinc-100 transition-colors mb-4 block text-center"
                >
                  Inscribirme Ahora
                </Link>
                <p className="text-[10px] text-center opacity-70">Acceso de por vida • Certificado Incluido</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Details */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-headline mb-12">Lo que aprenderás</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-20">
            {[
              "Teoría del color avanzada y pigmentología",
              "Diseño de cejas según la morfología facial",
              "Técnica de trazo 'Hair by Hair' realista",
              "Protocolos de higiene y bioseguridad",
              "Manejo de herramientas y agujas",
              "Cuidados posteriores y retoques"
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                <p className="text-on-surface-variant font-body leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-headline mb-12">Contenido del Curso</h2>
          <div className="space-y-4">
            {[
              { title: "Módulo 1: Fundamentos y Teoría", lessons: "4 Lecciones • 2h 15m" },
              { title: "Módulo 2: Diseño y Visagismo", lessons: "6 Lecciones • 3h 45m" },
              { title: "Módulo 3: Técnica Práctica en Látex", lessons: "8 Lecciones • 4h 20m" },
              { title: "Módulo 4: Procedimiento en Modelo Real", lessons: "5 Lecciones • 2h 50m" }
            ].map((mod, i) => (
              <div key={i} className="border border-outline-variant/30 rounded-xl p-6 hover:bg-surface-container-low transition-colors cursor-pointer group">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-headline text-lg mb-1 group-hover:text-secondary transition-colors">{mod.title}</h4>
                    <p className="text-xs text-on-surface-variant font-label uppercase tracking-widest">{mod.lessons}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-outline group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-12">
          <div className="bg-surface-container-high p-10 rounded-2xl">
            <h3 className="font-headline text-2xl mb-8">Tu Instructora</h3>
            <div className="flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-secondary p-1">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdx6f-qpXF0X1K2agIviT759StDo1dUoAsKr8KGsg6mHh4xyQ3rrL6jqZkCplNtqw5MYsk1lEFst1Q5b0IKwaaXKhOxJZ6pNETxEru-j0gus-EVd2TYRMyK_3HNCzfwto5B4CfyE2NbWbLs_9xPGSXiIFDhbyIZev467dcGjN2lrRCu-wHzthVAlbMWExSQHPoYrHrT7NDUdj4gNxER4d316T6VZ4T1JZPE1j3-3-eD1oz2of_fGRm3a5JgqjxlM1b7xNCo5zb1w"
                  alt="Chio"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-headline text-xl">Chio Brows</h4>
                <p className="text-xs font-label uppercase tracking-widest text-secondary">Master Artist</p>
              </div>
            </div>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed mb-8 italic">
              "Mi misión es empoderar a mujeres a través del arte de la mirada. Con más de 10 años de experiencia, he destilado mis mejores secretos en este curso."
            </p>
            <div className="flex gap-4">
              <button className="p-3 bg-white rounded-lg hover:bg-secondary hover:text-white transition-all"><MessageSquare className="w-5 h-5" /></button>
              <button className="flex-grow py-3 bg-on-surface text-white rounded-lg text-xs font-label uppercase tracking-widest hover:bg-secondary transition-colors">Ver Perfil</button>
            </div>
          </div>

          <div className="border border-outline-variant/30 p-8 rounded-2xl">
            <h3 className="font-headline text-xl mb-6">Recursos Incluidos</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-on-surface-variant">
                <Download className="w-4 h-4 text-secondary" />
                <span>Guía de Pigmentología PDF</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface-variant">
                <Download className="w-4 h-4 text-secondary" />
                <span>Plantillas de Práctica Imprimibles</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface-variant">
                <Download className="w-4 h-4 text-secondary" />
                <span>Lista de Proveedores Recomendados</span>
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
