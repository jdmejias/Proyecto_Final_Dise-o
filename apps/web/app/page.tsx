import Link from "next/link";
import Image from "next/image";
import {
  Users, Calendar, ArrowRight, CheckCircle2, Shield, Heart,
  Star, Zap, BookOpen, Music, Dumbbell, Camera, ChevronRight,
  MapPin, Activity,
} from "lucide-react";

const stats = [
  { value: "+5.000", label: "Miembros activos" },
  { value: "+200",   label: "Actividades al mes" },
  { value: "50+",    label: "Aliados y proveedores" },
  { value: "20+",    label: "Ciudades en Colombia" },
];

const benefits = [
  {
    icon: Activity,
    title: "Actividades Físicas",
    desc: "Yoga, caminatas, natación y más. Mantente activo cerca de ti.",
    color: "#5f27cd", bg: "#ede8fb",
  },
  {
    icon: BookOpen,
    title: "Talleres Culturales",
    desc: "Clases de pintura, escritura, idiomas y aprendizaje continuo.",
    color: "#0e6fcc", bg: "#dbeafe",
  },
  {
    icon: Users,
    title: "Comunidad Vibrante",
    desc: "Conoce personas con tus mismos intereses. Haz amigos de verdad.",
    color: "#0a8f5c", bg: "#d0f5e8",
  },
  {
    icon: Calendar,
    title: "Agenda Personal",
    desc: "Tu calendario propio. Recibe recordatorios y organiza tu semana.",
    color: "#e07b00", bg: "#fff3d6",
  },
  {
    icon: Music,
    title: "Cultura y Arte",
    desc: "Conciertos, teatro, música. Disfruta la vida cultural de tu ciudad.",
    color: "#d62d2d", bg: "#ffe4e4",
  },
  {
    icon: Camera,
    title: "Viajes y Turismo",
    desc: "Planes especiales para ti. Descubre Colombia con personas de tu edad.",
    color: "#6b21a8", bg: "#f3e8ff",
  },
];

const features = [
  { step: "01", title: "Crea tu cuenta gratis", desc: "En 2 minutos. Sin tecnicismos, sin complicaciones." },
  { step: "02", title: "Completa tu perfil", desc: "Dinos tus intereses y ciudad para mostrarte lo que más te gusta." },
  { step: "03", title: "Descubre actividades", desc: "Explora cientos de opciones cerca de ti o virtuales desde casa." },
  { step: "04", title: "Únete y disfruta", desc: "Inscríbete, asiste y conecta con tu comunidad 55+." },
];

const testimonials = [
  {
    name: "María Teresa Rincón",
    age: 68,
    city: "Bogotá",
    text: "Volví a encontrar mi pasión por el arte. Ahora tengo amigas que comparten mi amor por la pintura.",
    initial: "M",
  },
  {
    name: "Carlos Hernández",
    age: 71,
    city: "Medellín",
    text: "La agenda me ayuda a no perderme ningún evento. Mis hijos están felices de verme tan activo.",
    initial: "C",
  },
  {
    name: "Rosa Elena Vargas",
    age: 63,
    city: "Cali",
    text: "Pensaba que las plataformas digitales eran difíciles, pero aquí todo es muy fácil e intuitivo.",
    initial: "R",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0b1a] via-[#1a0d30] to-[#2d1060] min-h-[90vh] flex items-center">
        {/* Blobs */}
        <div className="absolute w-[700px] h-[700px] rounded-full bg-[#5f27cd] opacity-20 blur-[140px] -top-40 -left-40 pointer-events-none" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[#7c3aed] opacity-15 top-1/2 -right-20 pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[#e07b00] opacity-10 bottom-0 left-1/3 pointer-events-none" />

        <div className="container-wide relative z-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
            {/* Left */}
            <div className="flex flex-col gap-7 text-white">
              <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-2.5 rounded-full w-fit">
                <span className="w-2 h-2 rounded-full bg-[#e07b00] animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-wider text-white/90">
                  Diseñado para la Generación 55+
                </span>
              </div>

              <h1 className="text-[2.75rem] lg:text-[3.5rem] font-black leading-[1.08] tracking-tight">
                Tu nueva<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#e07b00]">
                  etapa. Tu comunidad.
                </span>
              </h1>

              <p className="text-[1.15rem] text-white/75 leading-relaxed max-w-[520px]">
                Descubre actividades, conecta con personas como tú y organiza tu agenda personal.
                Todo diseñado especialmente para que la vida después de los 55 sea mejor que nunca.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <Link href="/auth/register" className="btn bg-gradient-to-r from-[#5f27cd] to-[#7c3aed] text-white !px-8 text-[1.1rem] shadow-[0_8px_32px_rgba(95,39,205,0.5)] hover:shadow-[0_12px_40px_rgba(95,39,205,0.65)] hover:-translate-y-1 transition-all">
                  <Heart className="w-5 h-5" /> Unirme Gratis
                </Link>
                <Link href="/activities" className="btn bg-white/10 text-white border border-white/25 backdrop-blur-sm !px-8 text-[1.1rem] hover:bg-white/20 transition-all group">
                  Ver Actividades
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Trust */}
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-white/70 font-medium">
                  <Shield className="w-5 h-5 text-[#a78bfa]" /> Plataforma segura
                </div>
                <div className="flex items-center gap-2 text-white/70 font-medium">
                  <Star className="w-5 h-5 text-[#e07b00]" /> Fácil de usar
                </div>
                <div className="flex items-center gap-2 text-white/70 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-400" /> 100% gratis
                </div>
              </div>
            </div>

            {/* Right — Hero Image */}
            <div className="relative">
              <div className="relative w-full h-[480px] lg:h-[560px] rounded-[2rem] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] border-4 border-white/10">
                <Image
                  src="/images/hero/hero-main.jpg"
                  alt="Adultos mayores disfrutando actividades en comunidad"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Quote overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                    <p className="text-white font-bold text-[1.05rem]">
                      "Volví a encontrar mi pasión por el arte"
                    </p>
                    <p className="text-white/70 text-sm mt-1">— María Teresa, 68 años · Bogotá</p>
                  </div>
                </div>
              </div>

              {/* Floating stats card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-[#e4dff5]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#ede8fb] rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#5f27cd]" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[#1e1b26]">+5.000</p>
                    <p className="text-sm text-[#9b93b0] font-semibold">Miembros activos</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#e07b00] rounded-2xl shadow-lg p-3 text-white font-bold text-sm flex items-center gap-2">
                <Zap className="w-4 h-4" /> Activo hoy
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS STRIP ===== */}
      <section className="bg-white border-y border-[#e4dff5] py-10">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-black text-[#5f27cd]">{s.value}</p>
                <p className="text-base text-[#6b6080] font-semibold mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section className="section-padding bg-[#f7f5f2]">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-block badge badge-brand mb-4">¿Qué ofrecemos?</div>
            <h2 className="text-[2rem] lg:text-[2.5rem] font-black text-[#1e1b26] mb-5">
              Todo lo que necesitas en un solo lugar
            </h2>
            <p className="text-[1.1rem] text-[#6b6080] leading-relaxed">
              Diseñado con letras grandes, contrastes claros y navegación sencilla.
              Sin complicaciones tecnológicas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="card p-7 flex flex-col gap-4 group cursor-default"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: b.bg }}
                >
                  <b.icon className="w-8 h-8" style={{ color: b.color }} />
                </div>
                <h3 className="text-[1.2rem] font-bold text-[#1e1b26]">{b.title}</h3>
                <p className="text-[#6b6080] leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block badge badge-brand mb-4">Paso a paso</div>
              <h2 className="text-[2rem] lg:text-[2.5rem] font-black text-[#1e1b26] mb-3">
                Empezar es muy fácil
              </h2>
              <p className="text-[1.05rem] text-[#6b6080] mb-10 leading-relaxed">
                Sin tecnicismos. Sin pasos complicados. En minutos estarás disfrutando de tu comunidad.
              </p>

              <div className="flex flex-col gap-6">
                {features.map((f) => (
                  <div key={f.step} className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] text-white font-black text-base flex items-center justify-center flex-shrink-0 shadow-md">
                      {f.step}
                    </div>
                    <div>
                      <h4 className="text-[1.1rem] font-bold text-[#1e1b26]">{f.title}</h4>
                      <p className="text-[#6b6080] mt-1 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/auth/register" className="btn btn-primary mt-10 text-[1.05rem]">
                Crear mi cuenta gratis <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Visual placeholder */}
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#ede8fb] to-[#f7f4fe] p-10 border border-[#e4dff5] shadow-xl">
                <div className="flex flex-col gap-4">
                  {["Inscripción a clase de yoga — Mañana 9am", "Taller de pintura — Sábado 2pm", "Caminata en el parque — Domingo 7am"].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-[#e4dff5]">
                      <div className="w-10 h-10 rounded-xl bg-[#5f27cd] flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-[#1e1b26] text-sm">{item}</p>
                        <p className="text-xs text-[#9b93b0] mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> Bogotá
                        </p>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    </div>
                  ))}
                  <div className="bg-[#5f27cd] text-white rounded-2xl p-4 flex items-center justify-between mt-2">
                    <div>
                      <p className="font-bold">Próxima actividad:</p>
                      <p className="text-sm text-white/80 mt-0.5">Yoga — Mañana a las 9:00am</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <Zap className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding bg-[#f7f5f2]">
        <div className="container-wide">
          <div className="text-center mb-14">
            <div className="inline-block badge badge-brand mb-4">Testimonios</div>
            <h2 className="text-[2rem] lg:text-[2.5rem] font-black text-[#1e1b26]">
              Lo que dicen nuestros miembros
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-7 flex flex-col gap-5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-[#e07b00]" />
                  ))}
                </div>
                <p className="text-[#42394f] leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#f0ecfa]">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-bold text-[#1e1b26] text-sm">{t.name}</p>
                    <p className="text-xs text-[#9b93b0]">{t.age} años · {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="bg-gradient-to-br from-[#1e1b26] via-[#2d1060] to-[#5f27cd] rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#a78bfa] opacity-10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#e07b00] opacity-10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-white/90 font-bold text-sm uppercase tracking-wider mb-8">
                <Heart className="w-4 h-4 text-[#f59e0b]" /> Gratis para siempre
              </div>
              <h2 className="text-[2.5rem] lg:text-[3rem] font-black text-white leading-tight mb-6">
                Es hora de empezar tu
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a78bfa] to-[#f59e0b]">
                  nueva aventura
                </span>
              </h2>
              <p className="text-[1.125rem] text-white/70 mb-10 leading-relaxed">
                Únete a más de 5.000 personas que ya están disfrutando de su comunidad digital.
                El registro toma solo 2 minutos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/register" className="btn bg-white text-[#5f27cd] hover:bg-gray-50 text-[1.1rem] !px-10 font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  Crear mi cuenta gratis
                </Link>
                <Link href="/activities" className="btn bg-transparent border-2 border-white/30 text-white hover:bg-white/10 text-[1.1rem] !px-10 transition-all group">
                  Explorar actividades <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
