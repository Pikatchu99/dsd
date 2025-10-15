import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Target, Eye, Heart, Award, Sprout, Users, Globe, TrendingUp } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative pt-32 pb-0 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[70vh]">
            {/* Left side - Text content */}
            <div className="flex flex-col justify-center py-20 lg:pr-16 relative z-10">
              <div className="inline-block px-6 py-2 rounded-full bg-secondary/10 mb-6 text-sm font-medium text-secondary border border-secondary/20 w-fit">
                Notre histoire
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-8 text-primary animate-fade-in leading-tight">
                Ancrés en Afrique,
                <br />
                <span className="text-secondary">Connectés au monde</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Depuis Bobo-Dioulasso, nous valorisons les richesses agricoles de l'Afrique de l'Ouest sur les marchés
                internationaux.
              </p>
              <div className="flex gap-12">
                <div>
                  <div className="text-5xl font-bold text-secondary mb-2">12+</div>
                  <div className="text-sm text-muted-foreground">Produits d'excellence</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-accent mb-2">4</div>
                  <div className="text-sm text-muted-foreground">Ports couverts</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Traçabilité</div>
                </div>
              </div>
            </div>

            {/* Right side - Image with diagonal overlay */}
            <div className="relative lg:absolute lg:right-0 lg:top-0 lg:w-1/2 lg:h-full">
              <div className="absolute inset-0 bg-primary/5 lg:clip-diagonal-left" />
              <img
                src="/african-team-working-in-agricultural-warehouse.jpg"
                alt="Notre équipe"
                className="w-full h-full object-cover lg:clip-diagonal-left"
              />
              <div className="absolute inset-0 bg-primary/20 lg:clip-diagonal-left" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Floating image card */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-32">
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="/african-agricultural-production-facility.jpg"
                    alt="Notre site de production"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-primary/90 to-transparent">
                    <div className="text-primary-foreground">
                      <div className="text-4xl font-bold mb-2">2024</div>
                      <div className="text-sm opacity-90">Année de fondation</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="text-5xl font-bold mb-8 text-primary">Notre histoire</h2>
                <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                  <p className="text-xl">
                    Fondée à Bobo-Dioulasso, au cœur du Burkina Faso, D&S TRADING and Services SARL est née de la
                    volonté de valoriser les richesses agricoles de l'Afrique de l'Ouest sur les marchés internationaux.
                  </p>
                  <p>
                    Nous croyons fermement que la qualité des produits africains mérite d'être reconnue mondialement.
                    C'est pourquoi nous nous engageons à offrir des produits d'excellence, traçables et certifiés, tout
                    en respectant les producteurs locaux.
                  </p>
                  <p>
                    Notre expertise en logistique et notre connaissance approfondie du marché régional font de nous un
                    partenaire de confiance pour vos besoins d'export.
                  </p>
                </div>
              </div>

              {/* Stats cards */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Users, label: "Équipe dédiée", value: "Experts locaux" },
                  { icon: Globe, label: "Portée", value: "Internationale" },
                  { icon: TrendingUp, label: "Croissance", value: "Continue" },
                  { icon: Award, label: "Qualité", value: "Certifiée" },
                ].map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={index}
                      className="glass rounded-3xl p-6 hover:shadow-xl transition-all duration-300 border border-white/20"
                    >
                      <Icon size={32} className="text-secondary mb-4" />
                      <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                      <div className="text-xl font-bold text-primary">{stat.value}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Mission - Left side with solid color */}
            <div className="relative p-12 lg:p-16 bg-primary text-primary-foreground rounded-[3rem] lg:rounded-r-none min-h-[400px] flex flex-col justify-center">
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center">
                <Target size={48} className="text-secondary" />
              </div>
              <h3 className="text-4xl font-bold mb-6">Notre mission</h3>
              <p className="text-lg leading-relaxed opacity-90">
                Connecter les producteurs africains aux marchés internationaux en garantissant qualité, traçabilité et
                transparence à chaque étape du processus d'export.
              </p>
            </div>

            {/* Vision - Right side with solid color */}
            <div className="relative p-12 lg:p-16 bg-secondary text-secondary-foreground rounded-[3rem] lg:rounded-l-none min-h-[400px] flex flex-col justify-center lg:-ml-8 lg:mt-12">
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center">
                <Eye size={48} className="text-accent" />
              </div>
              <h3 className="text-4xl font-bold mb-6">Notre vision</h3>
              <p className="text-lg leading-relaxed opacity-90">
                Devenir le leader régional de l'export de produits agricoles en Afrique de l'Ouest, reconnu pour notre
                fiabilité et notre engagement envers le développement durable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 text-primary">Nos valeurs</h2>

          {/* Bento grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {/* Large card - Quality */}
            <div className="md:col-span-3 md:row-span-2 glass rounded-[3rem] p-12 hover:shadow-2xl transition-all duration-300 border border-white/20 flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-8">
                  <Award size={40} className="text-primary" />
                </div>
                <h3 className="text-4xl font-bold mb-6 text-primary">Qualité</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Nous sélectionnons rigoureusement nos produits pour garantir les plus hauts standards de qualité à nos
                  clients internationaux. Chaque lot est contrôlé et certifié.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-primary/10">
                <div className="text-5xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Produits certifiés</div>
              </div>
            </div>

            {/* Medium card - Trust */}
            <div className="md:col-span-3 glass rounded-[3rem] p-10 hover:shadow-2xl transition-all duration-300 border border-white/20 bg-secondary/5">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-6">
                <Heart size={32} className="text-secondary" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-primary">Confiance</h3>
              <p className="text-muted-foreground leading-relaxed">
                La transparence et l'honnêteté guident toutes nos relations avec nos partenaires, producteurs et
                clients.
              </p>
            </div>

            {/* Medium card - Sustainability */}
            <div className="md:col-span-3 glass rounded-[3rem] p-10 hover:shadow-2xl transition-all duration-300 border border-white/20 bg-accent/5">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                <Sprout size={32} className="text-accent" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-primary">Durabilité</h3>
              <p className="text-muted-foreground leading-relaxed">
                Nous nous engageons pour un commerce équitable et des pratiques respectueuses de l'environnement et des
                communautés locales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary" />
          <div className="absolute bottom-0 left-0 w-1/3 h-full bg-accent" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block px-6 py-2 rounded-full bg-secondary/20 mb-6 text-sm font-medium border border-secondary/20">
                Notre équipe
              </div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8">Une équipe passionnée</h2>
            </div>

            <div className="glass rounded-[3rem] p-12 md:p-16 backdrop-blur-xl border border-white/20">
              <blockquote className="text-2xl md:text-3xl font-light italic leading-relaxed mb-8 text-center">
                "Notre force réside dans notre connaissance approfondie du terrain et notre engagement indéfectible
                envers l'excellence. Chaque produit que nous exportons porte en lui l'histoire et le savoir-faire des
                producteurs africains."
              </blockquote>
              <p className="text-lg text-center opacity-80">— Direction de D&S TRADING</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
