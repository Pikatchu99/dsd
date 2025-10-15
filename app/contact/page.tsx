"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send, Clock, Globe } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.")
    setFormData({ name: "", company: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-6 py-2 rounded-full bg-secondary/10 mb-6 text-sm font-medium text-secondary border border-secondary/20">
                Parlons de votre projet
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-8 text-primary animate-fade-in leading-tight">
                Contactez-nous
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                Notre équipe est à votre écoute pour répondre à toutes vos questions et vous accompagner dans vos
                projets d'export.
              </p>

              {/* Quick contact cards */}
              <div className="space-y-4">
                <a
                  href="tel:+22660909595"
                  className="flex items-center gap-4 p-6 glass rounded-3xl hover:shadow-xl transition-all duration-300 border border-white/20 group"
                >
                  <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone size={24} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Appelez-nous</div>
                    <div className="text-lg font-semibold text-primary">+226 60 90 95 95</div>
                  </div>
                </a>

                <a
                  href="mailto:contact@dstradinggroup.com"
                  className="flex items-center gap-4 p-6 glass rounded-3xl hover:shadow-xl transition-all duration-300 border border-white/20 group"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail size={24} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Écrivez-nous</div>
                    <div className="text-lg font-semibold text-primary">contact@dstradinggroup.com</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-secondary/10 rounded-[3rem] -z-10" />
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent/10 rounded-[3rem] -z-10" />

              {/* Stats cards */}
              <div className="grid grid-cols-2 gap-6">
                <div className="glass rounded-[2.5rem] p-8 border border-white/20 text-center">
                  <Clock size={32} className="text-secondary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary mb-2">24h</div>
                  <div className="text-sm text-muted-foreground">Temps de réponse</div>
                </div>
                <div className="glass rounded-[2.5rem] p-8 border border-white/20 text-center mt-12">
                  <Globe size={32} className="text-accent mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary mb-2">4</div>
                  <div className="text-sm text-muted-foreground">Pays couverts</div>
                </div>
                <div className="glass rounded-[2.5rem] p-8 border border-white/20 text-center -mt-6 col-span-2">
                  <MapPin size={32} className="text-primary mx-auto mb-4" />
                  <div className="text-2xl font-bold text-primary mb-2">Bobo-Dioulasso</div>
                  <div className="text-sm text-muted-foreground">Burkina Faso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Form - Takes more space */}
              <div className="lg:col-span-3">
                <div className="glass rounded-[3rem] p-10 md:p-12 border border-white/20">
                  <h2 className="text-4xl font-bold mb-8 text-primary">Envoyez-nous un message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                          Nom complet *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full h-12 rounded-2xl"
                          placeholder="Votre nom"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-medium mb-2 text-foreground">
                          Société
                        </label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full h-12 rounded-2xl"
                          placeholder="Nom de votre société"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full h-12 rounded-2xl"
                        placeholder="votre@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full min-h-[180px] rounded-2xl"
                        placeholder="Décrivez votre projet ou vos besoins..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground h-14 rounded-full text-lg"
                    >
                      <Send className="mr-2" size={20} />
                      Envoyer le message
                    </Button>
                  </form>
                </div>
              </div>

              {/* Contact info sidebar */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact details */}
                <div className="glass rounded-[2.5rem] p-8 border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Coordonnées</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                          <Phone size={18} className="text-secondary" />
                        </div>
                        <h4 className="font-semibold text-foreground">Téléphone</h4>
                      </div>
                      <div className="ml-13 space-y-1">
                        <a
                          href="tel:+22660909595"
                          className="block text-muted-foreground hover:text-secondary transition-colors"
                        >
                          +226 60 90 95 95
                        </a>
                        <a
                          href="tel:+22674367535"
                          className="block text-muted-foreground hover:text-secondary transition-colors"
                        >
                          +226 74 36 75 35
                        </a>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                          <Mail size={18} className="text-accent" />
                        </div>
                        <h4 className="font-semibold text-foreground">Email</h4>
                      </div>
                      <a
                        href="mailto:contact@dstradinggroup.com"
                        className="ml-13 text-muted-foreground hover:text-accent transition-colors"
                      >
                        contact@dstradinggroup.com
                      </a>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <MapPin size={18} className="text-primary" />
                        </div>
                        <h4 className="font-semibold text-foreground">Adresse</h4>
                      </div>
                      <p className="ml-13 text-muted-foreground">
                        Bobo-Dioulasso
                        <br />
                        Burkina Faso
                      </p>
                    </div>
                  </div>
                </div>

                {/* Legal info */}
                <div className="glass rounded-[2.5rem] p-8 border border-white/20 bg-primary/5">
                  <h3 className="text-xl font-bold mb-4 text-primary">Informations légales</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      <span className="font-semibold text-foreground">Raison sociale :</span>
                      <br />
                      D&S TRADING and Services SARL
                    </p>
                    <p>
                      <span className="font-semibold text-foreground">IFU :</span> N° 00284731L
                    </p>
                    <p>
                      <span className="font-semibold text-foreground">RCCM :</span> N° BFBBD012025B1202218
                    </p>
                  </div>
                </div>

                {/* WhatsApp button */}
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-14 rounded-full"
                >
                  <a href="https://wa.me/22660909595" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2" size={20} />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-6 text-primary">Notre localisation</h2>
              <p className="text-xl text-muted-foreground">Au cœur de Bobo-Dioulasso, Burkina Faso</p>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/10 rounded-[2rem] -z-10" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-[2rem] -z-10" />

              <div className="glass rounded-[3rem] overflow-hidden border border-white/20">
                <div className="aspect-video bg-muted flex items-center justify-center p-12">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <MapPin size={48} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-2">Bobo-Dioulasso</h3>
                    <p className="text-muted-foreground">Burkina Faso, Afrique de l'Ouest</p>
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
