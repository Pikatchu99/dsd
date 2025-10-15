import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 font-serif">D&S TRADING</h3>
            <p className="text-sm leading-relaxed opacity-90 mb-4">
              Valoriser les richesses agricoles d'Afrique de l'Ouest avec rigueur et transparence.
            </p>
            <div className="space-y-2 text-sm">
              <p>IFU N° 00284731L</p>
              <p>RCCM N° BFBBD012025B1202218</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-serif">Liens rapides</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors duration-300">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-secondary transition-colors duration-300">
                  Nos produits
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-secondary transition-colors duration-300">
                  Nos services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 font-serif">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={20} className="mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contact@dstradinggroup.com"
                  className="hover:text-secondary transition-colors duration-300"
                >
                  contact@dstradinggroup.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={20} className="mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+22660909595" className="hover:text-secondary transition-colors duration-300 block">
                    +226 60 90 95 95
                  </a>
                  <a href="tel:+22674367535" className="hover:text-secondary transition-colors duration-300 block">
                    +226 74 36 75 35
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                <span>Bobo-Dioulasso, Burkina Faso</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} D&S TRADING and Services SARL. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
