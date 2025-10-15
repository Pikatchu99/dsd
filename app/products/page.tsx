import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Package, MapPin, ArrowRight } from "lucide-react"

const products = [
  {
    name: "Noix de cajou",
    description: "Noix de cajou brutes de qualité supérieure, récoltées et triées avec soin.",
    origin: "Burkina Faso, Côte d'Ivoire",
    packaging: "Sacs de 25kg, 50kg ou conteneurs",
    image: "/cashew-nuts-in-basket.jpg",
    featured: true,
  },
  {
    name: "Karité",
    description: "Noix et beurre de karité pur, produit traditionnel aux multiples vertus.",
    origin: "Burkina Faso, Mali",
    packaging: "Sacs de 25kg pour noix, bidons pour beurre",
    image: "/shea-butter-nuts.jpg",
    featured: true,
  },
  {
    name: "Sésame",
    description: "Graines de sésame blanc et noir, nettoyées et calibrées.",
    origin: "Burkina Faso, Niger",
    packaging: "Sacs de 25kg, 50kg",
    image: "/sesame-seeds.jpg",
  },
  {
    name: "Coton",
    description: "Fibre et graine de coton de première qualité pour l'industrie textile.",
    origin: "Burkina Faso, Mali, Bénin",
    packaging: "Balles de 200kg",
    image: "/cotton-fiber-bales.jpg",
  },
  {
    name: "Cacao",
    description: "Fèves de cacao fermentées et séchées, arômes riches et authentiques.",
    origin: "Côte d'Ivoire, Ghana",
    packaging: "Sacs de 60kg",
    image: "/cocoa-beans.jpg",
    featured: true,
  },
  {
    name: "Café",
    description: "Grains de café arabica et robusta, torréfiés ou verts.",
    origin: "Côte d'Ivoire, Togo",
    packaging: "Sacs de 60kg",
    image: "/pile-of-coffee-beans.png",
  },
  {
    name: "Soja",
    description: "Graines de soja non-OGM, riches en protéines végétales.",
    origin: "Burkina Faso, Bénin",
    packaging: "Sacs de 25kg, 50kg",
    image: "/soybean-grains.jpg",
  },
  {
    name: "Souchet",
    description: "Tubercules de souchet (tiger nuts), produit naturel et nutritif.",
    origin: "Burkina Faso, Niger",
    packaging: "Sacs de 25kg",
    image: "/tiger-nuts.png",
  },
  {
    name: "Gingembre",
    description: "Rhizomes de gingembre frais, séchés ou en poudre.",
    origin: "Burkina Faso, Nigeria",
    packaging: "Sacs de 25kg, cartons de 10kg",
    image: "/fresh-ginger-root.jpg",
  },
  {
    name: "Mangue",
    description: "Mangues fraîches et séchées, variétés Kent, Keitt et autres.",
    origin: "Burkina Faso, Mali",
    packaging: "Cartons de 4kg pour fraîches, sacs pour séchées",
    image: "/fresh-mangoes.jpg",
  },
  {
    name: "Fleurs d'hibiscus",
    description: "Fleurs d'hibiscus séchées (bissap), pour infusions et boissons.",
    origin: "Burkina Faso, Sénégal",
    packaging: "Sacs de 25kg",
    image: "/dried-hibiscus-flowers.jpg",
  },
  {
    name: "Arachide",
    description: "Arachides décortiquées ou en coques, qualité export.",
    origin: "Burkina Faso, Sénégal",
    packaging: "Sacs de 25kg, 50kg",
    image: "/peanuts-in-shells.jpg",
  },
]

export default function ProductsPage() {
  const featuredProducts = products.filter((p) => p.featured)
  const regularProducts = products.filter((p) => !p.featured)

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background" />
        <div
          className="absolute inset-0 bg-accent/5"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)",
          }}
        />

        {/* Floating decorative elements */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-6 py-2 rounded-full glass mb-6 text-sm font-medium border border-white/20">
              12+ produits d'excellence
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-primary animate-fade-in">Nos produits</h1>
            <p className="text-xl md:text-2xl text-muted-foreground animate-fade-in-up leading-relaxed">
              Du producteur au partenaire international : une gamme complète de produits agricoles d'Afrique de l'Ouest.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-primary">Produits phares</h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            {/* Large featured product */}
            <div className="lg:col-span-7 group relative overflow-hidden rounded-[2.5rem] min-h-[500px]">
              <div className="absolute inset-0">
                <img
                  src={featuredProducts[0]?.image || "/placeholder.svg"}
                  alt={featuredProducts[0]?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent" />
              </div>
              <div className="relative z-10 p-10 h-full flex flex-col justify-end text-primary-foreground">
                <div className="inline-block px-4 py-1 rounded-full bg-secondary/90 backdrop-blur-sm mb-4 text-sm font-medium w-fit">
                  Produit vedette
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">{featuredProducts[0]?.name}</h3>
                <p className="text-lg mb-6 leading-relaxed opacity-90 max-w-xl">{featuredProducts[0]?.description}</p>
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-secondary" />
                    <span className="text-sm">{featuredProducts[0]?.origin}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package size={18} className="text-secondary" />
                    <span className="text-sm">{featuredProducts[0]?.packaging}</span>
                  </div>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full w-fit px-8"
                >
                  <Link href="/contact">
                    Demander un devis
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Two stacked featured products */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {featuredProducts.slice(1, 3).map((product, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-[2rem] min-h-[240px] hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="absolute inset-0">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-accent/95 via-accent/70 to-transparent" />
                  </div>
                  <div className="relative z-10 p-8 h-full flex flex-col justify-end text-primary-foreground">
                    <h3 className="text-3xl font-bold mb-3">{product.name}</h3>
                    <p className="text-sm mb-4 opacity-90 line-clamp-2">{product.description}</p>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 rounded-full w-fit"
                    >
                      <Link href="/contact">En savoir plus</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-primary">Tous nos produits</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularProducts.map((product, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl glass hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                style={{
                  gridRow: index % 5 === 0 ? "span 2" : "span 1",
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-primary">{product.name}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{product.description}</p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{product.origin}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Package size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{product.packaging}</span>
                    </div>
                  </div>
                  <Button
                    asChild
                    className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full"
                  >
                    <Link href="/contact">Demander un devis</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-[3rem] p-12 md:p-16 backdrop-blur-xl border border-white/20 hover:scale-[1.02] transition-transform duration-300">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Package size={40} className="text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Disponibilité saisonnière</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                    La disponibilité de certains produits peut varier selon les saisons et les récoltes. Contactez-nous
                    pour connaître les disponibilités actuelles et planifier vos commandes à l'avance.
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8"
                  >
                    <Link href="/contact">
                      Vérifier la disponibilité
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-balance">Intéressé par nos produits ?</h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed opacity-90">
            Contactez-nous pour recevoir un devis personnalisé et discuter de vos besoins spécifiques.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-xl rounded-full px-12 py-7 shadow-2xl"
          >
            <Link href="/contact" className="flex items-center gap-3">
              Demander un devis
              <ArrowRight size={24} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
