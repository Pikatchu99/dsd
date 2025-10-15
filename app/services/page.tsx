import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Truck,
  FileText,
  Ship,
  MessageSquare,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  ArrowRight,
  Package,
} from "lucide-react"

const services = [
  {
    icon: Truck,
    title: "Transport",
    description:
      "Solutions de transport terrestre adaptées à vos besoins, avec une flotte moderne et fiable pour acheminer vos marchandises en toute sécurité.",
  },
  {
    icon: Ship,
    title: "Transit",
    description:
      "Gestion complète du transit international vers les ports de Tema, Abidjan, Lomé et Cotonou, avec suivi en temps réel.",
  },
  {
    icon: FileText,
    title: "Documentation",
    description:
      "Prise en charge de toutes les formalités douanières et documents d'export : certificats d'origine, phytosanitaires, et plus.",
  },
  {
    icon: MessageSquare,
    title: "Conseil export",
    description:
      "Accompagnement personnalisé pour optimiser vos opérations d'export et naviguer les réglementations internationales.",
  },
]

const ports = [
  { name: "Tema", country: "Ghana", color: "bg-secondary" },
  { name: "Abidjan", country: "Côte d'Ivoire", color: "bg-accent" },
  { name: "Lomé", country: "Togo", color: "bg-primary" },
  { name: "Cotonou", country: "Bénin", color: "bg-secondary" },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-block px-6 py-2 rounded-full bg-secondary/10 mb-6 text-sm font-medium text-secondary border border-secondary/20">
                Solutions logistiques complètes
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-8 text-primary animate-fade-in leading-tight">
                Votre partenaire export,
                <br />
                <span className="text-secondary">de la récolte au port</span>
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up leading-relaxed mb-8">
                Des solutions logistiques sur mesure pour vos exportations agricoles.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg rounded-full px-10"
              >
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>

            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -top-8 -right-8 w-64 h-64 bg-secondary/10 rounded-[3rem] -z-10" />
                <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent/10 rounded-[3rem] -z-10" />
                <img
                  src="/logistics-trucks-and-shipping-containers.jpg"
                  alt="Services logistiques"
                  className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-primary">Nos prestations</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Large featured service */}
            <div className="md:col-span-2 md:row-span-2 glass rounded-[3rem] p-12 hover:shadow-2xl transition-all duration-500 border border-white/20 bg-primary/5 flex flex-col justify-between">
              <div>
                <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mb-8 shadow-lg">
                  <Truck size={48} className="text-secondary" />
                </div>
                <h3 className="text-4xl font-bold mb-6 text-primary">{services[0].title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg mb-8">{services[0].description}</p>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 p-4 rounded-2xl bg-secondary/10 border border-secondary/20">
                  <div className="text-2xl font-bold text-secondary mb-1">24/7</div>
                  <div className="text-xs text-muted-foreground">Disponibilité</div>
                </div>
                <div className="flex-1 p-4 rounded-2xl bg-accent/10 border border-accent/20">
                  <div className="text-2xl font-bold text-accent mb-1">GPS</div>
                  <div className="text-xs text-muted-foreground">Suivi temps réel</div>
                </div>
              </div>
            </div>

            {/* Other services in smaller cards */}
            {services.slice(1).map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="md:col-span-2 glass rounded-[3rem] p-8 hover:shadow-2xl transition-all duration-500 border border-white/20"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6 shadow-lg">
                    <Icon size={32} className="text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-primary">Notre processus logistique</h2>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-secondary/20 hidden lg:block" />

              <div className="space-y-12">
                {[
                  {
                    step: "01",
                    title: "Collecte",
                    description:
                      "Récupération des produits auprès des producteurs locaux avec contrôle qualité rigoureux.",
                    icon: Package,
                    color: "bg-secondary",
                  },
                  {
                    step: "02",
                    title: "Conditionnement",
                    description: "Emballage et préparation selon les normes internationales d'export.",
                    icon: Package,
                    color: "bg-accent",
                  },
                  {
                    step: "03",
                    title: "Documentation",
                    description: "Préparation de tous les documents nécessaires pour le dédouanement.",
                    icon: FileText,
                    color: "bg-primary",
                  },
                  {
                    step: "04",
                    title: "Transport",
                    description: "Acheminement sécurisé vers le port de destination choisi.",
                    icon: Truck,
                    color: "bg-secondary",
                  },
                  {
                    step: "05",
                    title: "Livraison",
                    description: "Suivi jusqu'à la réception finale par le client international.",
                    icon: Ship,
                    color: "bg-accent",
                  },
                ].map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div key={index} className="relative flex items-start gap-8 group">
                      {/* Step indicator */}
                      <div className="relative z-10 flex-shrink-0">
                        <div
                          className={`w-16 h-16 rounded-full ${item.color} text-white flex items-center justify-center font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          {item.step}
                        </div>
                      </div>

                      {/* Content card */}
                      <div className="flex-1 glass rounded-3xl p-8 hover:shadow-xl transition-all duration-300 border border-white/20 group-hover:translate-x-2">
                        <div className="flex items-start gap-6">
                          <div
                            className={`w-14 h-14 rounded-2xl ${item.color}/20 flex items-center justify-center flex-shrink-0`}
                          >
                            <Icon size={28} className={item.color.replace("bg-", "text-")} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-3 text-primary">{item.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-primary">Ports couverts</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Nous assurons le transit vers les principaux ports d'Afrique de l'Ouest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {ports.map((port, index) => (
              <div
                key={index}
                className="glass rounded-[2.5rem] p-8 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-white/20"
                style={{
                  transform: `translateY(${index % 2 === 0 ? "0" : "20px"})`,
                }}
              >
                <div
                  className={`w-20 h-20 rounded-full ${port.color}/20 flex items-center justify-center mx-auto mb-6`}
                >
                  <Ship size={36} className={port.color.replace("bg-", "text-")} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">{port.name}</h3>
                <p className="text-muted-foreground">{port.country}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20">Pourquoi nous choisir ?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: CheckCircle,
                title: "Expertise régionale",
                description: "Connaissance approfondie des marchés et réglementations d'Afrique de l'Ouest.",
              },
              {
                icon: Clock,
                title: "Fiabilité et délais",
                description: "Respect des engagements et des délais de livraison pour votre tranquillité d'esprit.",
              },
              {
                icon: Users,
                title: "Suivi personnalisé",
                description: "Un interlocuteur dédié pour chaque client et un suivi transparent de bout en bout.",
              },
              {
                icon: TrendingUp,
                title: "Flotte en expansion",
                description: "Investissement continu dans nos infrastructures pour mieux vous servir.",
              },
            ].map((advantage, index) => {
              const Icon = advantage.icon
              return (
                <div
                  key={index}
                  className="glass rounded-[2.5rem] p-8 backdrop-blur-xl border border-white/20 hover:scale-105 transition-transform duration-300"
                  style={{
                    transform: `translateY(${index % 2 === 0 ? "0" : "20px"})`,
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/30 flex items-center justify-center mb-6">
                    <Icon size={32} className="text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{advantage.title}</h3>
                  <p className="leading-relaxed opacity-90">{advantage.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="glass rounded-[3rem] p-12 md:p-20 backdrop-blur-xl border border-white/20 hover:scale-[1.02] transition-transform duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary text-balance">
                    Besoin d'une solution logistique ?
                  </h2>
                  <p className="text-xl mb-8 text-muted-foreground leading-relaxed">
                    Discutons de vos besoins en transport et logistique pour vos exportations.
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg rounded-full px-10"
                  >
                    <Link href="/contact">
                      Contactez-nous
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </Button>
                </div>
                <div className="relative">
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 rounded-[2rem] -z-10" />
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-[2rem] -z-10" />
                  <div className="bg-secondary/5 rounded-[2.5rem] p-8 border border-secondary/20">
                    <div className="space-y-6">
                      {[
                        { label: "Réponse rapide", value: "< 24h" },
                        { label: "Devis gratuit", value: "0€" },
                        { label: "Satisfaction", value: "100%" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-background/50 rounded-2xl">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="text-2xl font-bold text-secondary">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
