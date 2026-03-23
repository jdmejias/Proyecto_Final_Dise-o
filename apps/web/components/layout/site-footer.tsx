import Link from 'next/link';
import { Activity, Users, Calendar, Mail, Phone, Heart, Shield, ExternalLink } from 'lucide-react';

const footerLinks = {
  platform: [
    { href: '/activities', label: 'Explorar Actividades' },
    { href: '/community',  label: 'Comunidad' },
    { href: '/calendar',   label: 'Mi Agenda' },
    { href: '/notifications', label: 'Notificaciones' },
  ],
  account: [
    { href: '/auth/register', label: 'Crear Cuenta' },
    { href: '/auth/login',    label: 'Ingresar' },
    { href: '/dashboard',     label: 'Mi Panel' },
    { href: '/profile',       label: 'Mi Perfil' },
  ],
  support: [
    { href: '#', label: 'Cómo funciona' },
    { href: '#', label: 'Preguntas Frecuentes' },
    { href: '#', label: 'Ayuda y Soporte' },
    { href: '#', label: 'Términos de Uso' },
  ],
};

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1e1b26] text-white mt-auto">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-[#5f27cd] to-[#7c3aed] py-10 px-4">
        <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white">¿Todavía no haces parte de la comunidad?</h3>
            <p className="text-purple-200 mt-1">Regístrate gratis. Toma menos de 2 minutos.</p>
          </div>
          <Link
            href="/auth/register"
            className="btn bg-white text-[#5f27cd] hover:bg-gray-50 whitespace-nowrap !px-8 font-bold text-[1.05rem]"
          >
            Unirme Ahora
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5f27cd] to-[#7c3aed] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.5 2 5.5 4.5 5.5 8C5.5 10.5 7 12.5 9 13.5C7 14.5 5 16.5 5 19.5C5 20.3 5.7 21 6.5 21H17.5C18.3 21 19 20.3 19 19.5C19 16.5 17 14.5 15 13.5C17 12.5 18.5 10.5 18.5 8C18.5 4.5 15.5 2 12 2Z" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>
              <div>
                <span className="text-[1.25rem] font-black text-white">Club <span className="text-[#a78bfa]">55+</span></span>
              </div>
            </Link>
            <p className="text-[0.95rem] text-[#9b93b0] leading-relaxed">
              La plataforma digital diseñada especialmente para personas mayores de 55 años en Colombia. 
              Comunidad, bienestar y actividades en un solo lugar.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center gap-2 text-sm text-[#9b93b0]">
                <Shield className="w-4 h-4 text-[#a78bfa]" /> Plataforma segura
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#9b93b0] mb-4">Plataforma</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.platform.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[0.95rem] text-[#c5bcd8] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#9b93b0] mb-4">Mi Cuenta</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[0.95rem] text-[#c5bcd8] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#9b93b0] mb-4">Contacto</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-[0.95rem] text-[#c5bcd8]">
                <Mail className="w-4 h-4 text-[#a78bfa] mt-0.5 flex-shrink-0" />
                <span>hola@club55mas.com.co</span>
              </li>
              <li className="flex items-start gap-3 text-[0.95rem] text-[#c5bcd8]">
                <Phone className="w-4 h-4 text-[#a78bfa] mt-0.5 flex-shrink-0" />
                <span>+57 300 000 0000</span>
              </li>
              <li className="flex items-start gap-3 text-[0.95rem] text-[#c5bcd8]">
                <Activity className="w-4 h-4 text-[#a78bfa] mt-0.5 flex-shrink-0" />
                <span>Colombia · Bogotá, Medellín, Cali</span>
              </li>
            </ul>

            {/* Support links */}
            <div className="mt-6 pt-5 border-t border-white/10">
              {footerLinks.support.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-[0.9rem] text-[#9b93b0] hover:text-white transition-colors mb-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-4">
        <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6b6080] text-center sm:text-left">
            © {currentYear} Club 55+ · Todos los derechos reservados
          </p>
          <p className="text-sm text-[#6b6080] flex items-center gap-1.5">
            Hecho con <Heart className="w-3.5 h-3.5 text-[#a78bfa]" /> para Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}
