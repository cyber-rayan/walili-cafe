import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, MapPin, Clock, Phone } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Home() {
  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    email: "",
    rating: 5,
    comments: "",
  });

  const submitFeedback = trpc.feedback.submit.useMutation({
    onSuccess: () => {
      toast.success("Merci pour votre feedback!");
      setFeedbackForm({ name: "", email: "", rating: 5, comments: "" });
    },
    onError: (error) => {
      toast.error("Erreur lors de l'envoi du feedback");
      console.error(error);
    },
  });

  const handleFeedbackChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFeedbackForm((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackForm.name || !feedbackForm.email) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }
    await submitFeedback.mutateAsync(feedbackForm);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-amber-500/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-amber-400">Walili</div>
          <div className="hidden md:flex gap-8">
            <a href="#hero" className="text-slate-300 hover:text-amber-400 transition">
              Accueil
            </a>
            <a href="#gallery" className="text-slate-300 hover:text-amber-400 transition">
              Galerie
            </a>
            <a href="#menu" className="text-slate-300 hover:text-amber-400 transition">
              Menu
            </a>
            <a href="#feedback" className="text-slate-300 hover:text-amber-400 transition">
              Avis
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-amber-500/10 via-transparent to-transparent opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400">
                  Walili
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-8">
                Découvrez notre café urbain moderne, où chaque tasse raconte une histoire
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-900 font-bold"
                  onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Voir le Menu
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-amber-400 text-amber-400 hover:bg-amber-400/10"
                  onClick={() => document.getElementById("feedback")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Laisser un Avis
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-amber-400 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse" />
                <img
                  src="/manus-storage/walili_logo_aeabe4fc.webp"
                  alt="Walili Logo"
                  className="relative w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-32 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              Notre Univers
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-shadow duration-300">
              <img
                src="/manus-storage/walili_style_94b6dfe3.webp"
                alt="Ambiance Walili"
                className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-amber-500/20 transition-shadow duration-300">
              <img
                src="/manus-storage/walili_interior_599e37d8.jpg"
                alt="Intérieur Walili"
                className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-700/50 border-amber-500/30 p-6 hover:border-amber-400/60 transition">
              <MapPin className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-amber-300 mb-2">Localisation</h3>
              <p className="text-slate-300">Situé au cœur de la ville, facile d'accès</p>
            </Card>
            <Card className="bg-slate-700/50 border-amber-500/30 p-6 hover:border-amber-400/60 transition">
              <Clock className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-amber-300 mb-2">Horaires</h3>
              <p className="text-slate-300">Lun-Dim: 7h00 - 22h00</p>
            </Card>
            <Card className="bg-slate-700/50 border-amber-500/30 p-6 hover:border-amber-400/60 transition">
              <Phone className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold text-amber-300 mb-2">Contact</h3>
              <p className="text-slate-300">+33 (0)1 XX XX XX XX</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              Notre Menu
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Boissons */}
            <div>
              <h3 className="text-2xl font-bold text-amber-400 mb-8 pb-4 border-b border-amber-500/30">
                Boissons
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Espresso", desc: "Classique intense et savoureux", price: "2,50€" },
                  { name: "Cappuccino", desc: "Mousse crémeuse et chocolatée", price: "4,00€" },
                  { name: "Latte Macchiato", desc: "Douceur et équilibre parfait", price: "4,50€" },
                  { name: "Flat White", desc: "Microfoam et café riche", price: "4,50€" },
                  { name: "Café Filtre", desc: "Pur et authentique", price: "3,00€" },
                  { name: "Chocolat Chaud", desc: "Réconfort gourmand", price: "3,50€" },
                ].map((item, idx) => (
                  <div key={idx} className="pb-4 border-b border-slate-700/50 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-100">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pâtisseries & Snacks */}
            <div>
              <h3 className="text-2xl font-bold text-amber-400 mb-8 pb-4 border-b border-amber-500/30">
                Pâtisseries & Snacks
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Croissant", desc: "Feuilletage croustillant français", price: "2,50€" },
                  { name: "Pain au Chocolat", desc: "Chocolat fondant et beurre", price: "2,80€" },
                  { name: "Muffin du Jour", desc: "Saveurs changeantes", price: "3,50€" },
                  { name: "Sandwich Gourmet", desc: "Ingrédients frais et savoureux", price: "7,50€" },
                  { name: "Salade Composée", desc: "Légumes frais de saison", price: "8,00€" },
                  { name: "Pâtisserie Maison", desc: "Recettes traditionnelles", price: "4,00€" },
                ].map((item, idx) => (
                  <div key={idx} className="pb-4 border-b border-slate-700/50 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-100">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section id="feedback" className="py-20 md:py-32 bg-slate-800/50">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              Votre Avis
            </span>
          </h2>
          <p className="text-center text-slate-300 mb-12">
            Nous aimerions connaître votre expérience chez Walili
          </p>

          <Card className="bg-slate-700/50 border-amber-500/30 p-8">
            <form onSubmit={handleSubmitFeedback} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-slate-200 mb-2 block">
                  Nom *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={feedbackForm.name}
                  onChange={handleFeedbackChange}
                  placeholder="Votre nom"
                  className="bg-slate-600/50 border-slate-500 text-slate-100 placeholder:text-slate-400"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-slate-200 mb-2 block">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={feedbackForm.email}
                  onChange={handleFeedbackChange}
                  placeholder="votre.email@example.com"
                  className="bg-slate-600/50 border-slate-500 text-slate-100 placeholder:text-slate-400"
                  required
                />
              </div>

              <div>
                <Label className="text-slate-200 mb-4 block">Note *</Label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setFeedbackForm((prev) => ({ ...prev, rating: star }))
                      }
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={32}
                        className={
                          star <= feedbackForm.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-500"
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="comments" className="text-slate-200 mb-2 block">
                  Commentaires
                </Label>
                <Textarea
                  id="comments"
                  name="comments"
                  value={feedbackForm.comments}
                  onChange={handleFeedbackChange}
                  placeholder="Partagez votre expérience..."
                  rows={5}
                  className="bg-slate-600/50 border-slate-500 text-slate-100 placeholder:text-slate-400"
                />
              </div>

              <Button
                type="submit"
                disabled={submitFeedback.isPending}
                className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-900 font-bold py-3"
              >
                {submitFeedback.isPending ? "Envoi en cours..." : "Envoyer mon Avis"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-amber-500/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-amber-400 mb-4">Walili</h3>
              <p className="text-slate-400">Votre café urbain préféré</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-200 mb-4">Horaires</h4>
              <p className="text-slate-400">Lun-Dim: 7h00 - 22h00</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-200 mb-4">Contact</h4>
              <p className="text-slate-400">+33 (0)1 XX XX XX XX</p>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Walili Café. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
