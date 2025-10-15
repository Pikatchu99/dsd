import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sprout, Truck, Shield, ArrowRight, Globe, Award, TrendingUp } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Background with diagonal split */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
          <div
            className="absolute top-0 right-0 w-1/2 h-full bg-cover bg-center opacity-30"
            style={{
              backgroundImage: "url(/african-agricultural-fields-with-golden-sunset.jpg)",
              clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)",
            }}
          />
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-secondary/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-40 h-40 rounded-full bg-accent/20 blur-3xl animate-pulse delay-1000" />

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground">
              <div className="inline-block px-4 py-2 rounded-full bg-secondary/20 backdrop-blur-sm mb-6 text-sm font-medium">
                Export agricole d'excellence
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in leading-tight">
                Valoriser les richesses agricoles d'Afrique
              </h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed animate-fade-in-up opacity-90">
                Avec rigueur et transparence, nous connectons les producteurs africains aux marchés internationaux.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg rounded-full px-8"
                >
                  <Link href="/products">
                    Découvrir nos produits
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg rounded-full px-8"
                >
                  <Link href="/contact">Nous contacter</Link>
                </Button>
              </div>
            </div>

            {/* Floating stats cards */}
            <div className="hidden lg:flex flex-col gap-6">
              <div className="glass rounded-3xl p-6 ml-auto max-w-xs backdrop-blur-xl border border-white/20 hover:scale-105 transition-transform duration-300">
                <Globe size={32} className="text-secondary mb-3" />
                <div className="text-4xl font-bold text-primary-foreground mb-2">12+</div>
                <div className="text-primary-foreground/80">Produits agricoles d'excellence</div>
              </div>
              <div className="glass rounded-3xl p-6 mr-auto max-w-xs backdrop-blur-xl border border-white/20 hover:scale-105 transition-transform duration-300">
                <Award size={32} className="text-secondary mb-3" />
                <div className="text-4xl font-bold text-primary-foreground mb-2">100%</div>
                <div className="text-primary-foreground/80">Qualité certifiée export</div>
              </div>
              <div className="glass rounded-3xl p-6 ml-auto max-w-xs backdrop-blur-xl border border-white/20 hover:scale-105 transition-transform duration-300">
                <TrendingUp size={32} className="text-secondary mb-3" />
                <div className="text-4xl font-bold text-primary-foreground mb-2">4</div>
                <div className="text-primary-foreground/80">Ports internationaux couverts</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-primary mb-4">Nos enjeux principaux</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Une approche complète pour vos besoins en export agricole
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {/* Large feature - Products */}
            <Link href="/products" className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/90 to-accent">
                <img
                  src="/cashew-nuts-in-basket.jpg"
                  alt="Produits"
                  className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="relative z-10 p-12 h-full flex flex-col justify-between min-h-[400px]">
                <div>
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Sprout size={40} className="text-white" />
                  </div>
                  <h3 className="text-4xl font-bold mb-4 text-white">Produits</h3>
                  <p className="text-white/90 text-lg leading-relaxed max-w-md">
                    Une gamme complète de produits agricoles d'excellence : noix de cajou, karité, sésame, coton, cacao
                    et plus encore.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  Découvrir nos produits
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>

            {/* Medium feature - Services */}
            <Link href="/services" className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/90 to-secondary">
                <img
                  src="/logistics-trucks-and-shipping-containers.jpg"
                  alt="Services"
                  className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-between min-h-[400px]">
                <div>
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Truck size={32} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-white">Services</h3>
                  <p className="text-white/90 leading-relaxed">Solutions logistiques complètes pour vos exportations</p>
                </div>
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  En savoir plus
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>

            {/* Small feature - Commitments */}
            <Link href="/about" className="md:col-span-2 group relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary" />
              <div className="relative z-10 p-8 h-full flex flex-col justify-between min-h-[200px]">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Engagements</h3>
                  <p className="text-white/90 text-sm">Qualité et transparence</p>
                </div>
              </div>
            </Link>

            {/* Stats cards */}
            <div className="md:col-span-2 rounded-3xl glass p-8 flex flex-col justify-center items-center text-center min-h-[200px] hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-primary mb-2">12+</div>
              <div className="text-muted-foreground">Produits agricoles</div>
            </div>

            <div className="md:col-span-2 rounded-3xl glass p-8 flex flex-col justify-center items-center text-center min-h-[200px] hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-secondary mb-2">4</div>
              <div className="text-muted-foreground">Ports couverts</div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-background" />
        <div
          className="absolute inset-0 bg-primary/5"
          style={{
            clipPath: "polygon(0 10%, 100% 0, 100% 90%, 0 100%)",
          }}
        />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Partenaire de confiance</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Nous travaillons avec des producteurs locaux et des partenaires internationaux pour garantir la qualité et
              la traçabilité de nos produits.
            </p>

            {/* Floating partner cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:shadow-xl"
                  style={{
                    transform: `translateY(${i % 2 === 0 ? "20px" : "0"})`,
                  }}
                >
                  <div className="aspect-square flex items-center justify-center">
                    <span className="text-sm text-muted-foreground">Partenaire {i}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent" />
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-20">
          <img
            src="/african-agricultural-fields-with-golden-sunset.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating decorative circles */}
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-[3rem] p-12 md:p-16 text-center backdrop-blur-xl border border-white/20">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary-foreground text-balance">
                Prêt à collaborer avec nous ?
              </h2>
              <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed max-w-2xl mx-auto">
                Contactez-nous dès aujourd'hui pour discuter de vos besoins en produits agricoles et services
                logistiques.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg rounded-full px-10"
                >
                  <Link href="/products">Voir nos produits</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
