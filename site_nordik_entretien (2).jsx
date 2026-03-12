import { useState } from "react";

export default function NordikEntretienSite() {
  const services = [
    {
      title: "Tonte de gazon",
      desc: "Service régulier ou ponctuel avec finition soignée pour garder votre terrain propre toute la saison.",
    },
    {
      title: "Coupe-bordures et soufflage",
      desc: "Contours nets, entrée et trottoirs propres pour un résultat professionnel après chaque visite.",
    },
    {
      title: "Nettoyage de terrain",
      desc: "Ramassage de feuilles, branches et débris pour redonner une apparence impeccable à votre propriété.",
    },
    {
      title: "Entretien saisonnier",
      desc: "Forfaits adaptés pour la période du 15 avril au 15 octobre avec options de paiement flexibles.",
    },
  ];

  const avantages = [
    "Entreprise locale en Estrie",
    "Service fiable et professionnel",
    "Paiement mensuel ou saisonnier",
    "Soumissions rapides et claires",
  ];

  const temoignages = [
    {
      nom: "Client résidentiel",
      texte: "Service rapide, terrain impeccable et communication très professionnelle.",
    },
    {
      nom: "Propriété locative",
      texte: "Très bon suivi et entretien constant toute la saison. Je recommande.",
    },
    {
      nom: "Client local",
      texte: "Une belle image professionnelle et un travail vraiment soigné.",
    },
  ];

  const photos = [
    {
      title: "Camion Nordik Entretien",
      src: "/camion-nordik.png",
    },
    {
      title: "Promotion tonte de gazon",
      src: "/promo-tonte.png",
    },
    {
      title: "Logo Nordik Entretien",
      src: "/logo.png",
    },
  ];

  const zones = [
    "Sherbrooke",
    "Bromptonville",
    "Deauville",
    "Rock-Forest",
    "St-Élie",
    "Magog",
  ];

  const estimations = [
    {
      titre: "Petit terrain",
      prix: "35 $ à 40 $ / coupe",
    },
    {
      titre: "Terrain moyen",
      prix: "40 $ à 50 $ / coupe",
    },
    {
      titre: "Grand terrain",
      prix: "50 $ à 65 $ / coupe",
    },
  ];

  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    adresse: "",
    service: "Tonte de gazon",
    paiement: "Mensuel",
    message: "",
  });

  const envoyerEmail = () => {
    const body = encodeURIComponent(
      `Nom: ${form.nom}
Téléphone: ${form.telephone}
Adresse du service: ${form.adresse}
Type de service: ${form.service}
Mode de paiement préféré: ${form.paiement}

Message:
${form.message}`
    );

    const subject = encodeURIComponent("Demande de soumission - Nordik Entretien");
    window.location.href = `mailto:nordikentretien@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a241b] via-[#103126] to-[#0b2119] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(74,222,128,0.14),transparent_30%),linear-gradient(135deg,#0a241b_0%,#103126_48%,#174434_100%)] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-lime-200 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-emerald-300 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-sm backdrop-blur-md">
                Nordik Entretien • Sherbrooke, Bromptonville et environs
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="Logo Nordik Entretien"
                  className="h-16 w-16 rounded-2xl border border-white/10 bg-white/10 p-2 object-contain shadow-lg backdrop-blur"
                />
                <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
                  Entretien extérieur professionnel et fiable
                </h1>
              </div>

              <p className="mt-5 max-w-xl text-lg text-emerald-50/85 md:text-xl">
                Tonte de gazon, coupe-bordures, soufflage et nettoyage de terrain pour les clients résidentiels, locatifs et commerciaux.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:8733390330"
                  className="rounded-2xl bg-white px-6 py-3 font-semibold text-emerald-950 shadow-lg transition hover:scale-[1.02]"
                >
                  Appeler maintenant
                </a>

                <a
                  href="#demande-soumission"
                  className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/15"
                >
                  Demander une soumission
                </a>

                <a
                  href="#prix-rapide"
                  className="rounded-2xl bg-gradient-to-r from-[#24533f] to-[#2f6a50] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:opacity-95"
                >
                  Obtenir un prix en 30 secondes
                </a>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
                {avantages.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm backdrop-blur-md">
                    ✓ {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="rounded-[28px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-2xl backdrop-blur">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      Nordik Entretien
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">Soumission rapide</h2>
                  </div>
                  <img src="/logo.png" alt="Logo" className="h-12 w-12 object-contain" />
                </div>

                <div className="space-y-3 text-sm">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <span className="font-semibold">Téléphone</span>
                    <p className="mt-1 text-base">873-339-0330</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <span className="font-semibold">Courriel</span>
                    <p className="mt-1 break-all text-base">nordikentretien@gmail.com</p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <span className="font-semibold">NEQ</span>
                    <p className="mt-1 text-base">3381281875</p>
                  </div>

                  <a
                    href="https://www.facebook.com/profile.php?id=61580885563120"
                    className="block rounded-2xl bg-gradient-to-r from-[#123c2d] to-[#24533f] px-4 py-3 text-center font-semibold text-white transition hover:opacity-95"
                  >
                    Voir notre page Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="prix-rapide" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Prix rapide
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Obtenir un prix en 30 secondes
            </h2>
            <p className="mt-4 max-w-xl text-white/75">
              Donnez-nous votre adresse et le type de service voulu pour recevoir une estimation rapide par téléphone ou sur Facebook.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/95 p-4 text-slate-900 shadow-sm">
                <p className="text-sm text-slate-500">Téléphone</p>
                <p className="mt-1 text-lg font-bold">873-339-0330</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/95 p-4 text-slate-900 shadow-sm">
                <p className="text-sm text-slate-500">Facebook</p>
                <a href="https://www.facebook.com/profile.php?id=61580885563120" className="mt-1 block text-lg font-bold text-emerald-700">
                  Envoyer un message
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/95 p-5 text-slate-900">
              <p className="font-semibold">Message conseillé</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Bonjour, j’aimerais un prix pour la tonte de gazon. Mon adresse est ________. Je souhaite un service ________.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Calculateur simple
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Estimation rapide
            </h2>
            <p className="mt-4 text-white/75">
              Exemple d’estimation selon le type de terrain.
            </p>

            <div className="mt-6 grid gap-4">
              {estimations.map((item) => (
                <div key={item.titre} className="rounded-2xl border border-white/10 bg-white/95 p-4 text-slate-900">
                  <p className="font-semibold">{item.titre}</p>
                  <p className="mt-1 text-slate-600">{item.prix}</p>
                </div>
              ))}
              <div className="rounded-2xl bg-gradient-to-r from-[#163a2c] to-[#24533f] p-5 text-white">
                <p className="font-semibold">Forfait saison</p>
                <p className="mt-1 text-emerald-50/90">
                  Disponible du 15 avril au 15 octobre avec paiement mensuel, saisonnier ou par visite.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Nos services
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Des services pensés pour une propriété toujours propre
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-[24px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-emerald-100" />
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-transparent">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Réalisations
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Notre travail en images
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {photos.map((photo) => (
              <div key={photo.title} className="overflow-hidden rounded-[24px] border border-white/10 bg-white/95 text-slate-900 shadow-lg">
                <img src={photo.src} alt={photo.title} className="h-56 w-full object-cover" />
                <div className="p-4">
                  <p className="font-semibold">{photo.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-white/10 p-8 shadow-xl backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Secteurs desservis
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Notre zone de service autour de Sherbrooke
            </h2>
            <p className="mt-4 text-white/75">
              Nous desservons plusieurs secteurs pour offrir un service rapide et efficace.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {zones.map((zone) => (
                <div key={zone} className="rounded-2xl border border-white/10 bg-white/95 p-4 text-center font-semibold text-slate-900 shadow-sm">
                  {zone}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#163a2c] to-[#24533f] p-5 text-white">
              <p className="font-semibold">Besoin de confirmer votre secteur ?</p>
              <p className="mt-2 text-sm text-emerald-50/90">
                Contactez-nous et nous vous confirmerons rapidement la disponibilité dans votre secteur.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Pourquoi choisir Nordik Entretien
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Une image professionnelle et un service fiable
            </h2>

            <p className="mt-5 max-w-xl text-white/75">
              Nous offrons un service clair, ponctuel et soigné pour les maisons, plex et propriétés locatives.
            </p>

            <div className="mt-8 grid gap-4">
              {temoignages.map((item) => (
                <div key={item.nom + item.texte} className="rounded-[24px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-lg">
                  <p className="text-slate-700">“{item.texte}”</p>
                  <p className="mt-4 font-semibold text-slate-900">{item.nom}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="demande-soumission" className="bg-transparent">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Demande de soumission
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Faites votre demande rapidement
            </h2>
            <p className="mt-4 text-white/75">
              Remplissez ce formulaire et nous pourrons vous répondre rapidement pour votre tonte de gazon, nettoyage de terrain ou entretien saisonnier.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/95 p-8 text-slate-900 shadow-2xl">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Nom complet</label>
                <input
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Téléphone</label>
                <input
                  value={form.telephone}
                  onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                  placeholder="Votre numéro"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Adresse du service</label>
                <input
                  value={form.adresse}
                  onChange={(e) => setForm({ ...form, adresse: e.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                  placeholder="Adresse complète"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Type de service</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                >
                  <option>Tonte de gazon</option>
                  <option>Coupe-bordures et soufflage</option>
                  <option>Nettoyage de terrain</option>
                  <option>Entretien saisonnier</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Mode de paiement préféré</label>
                <select
                  value={form.paiement}
                  onChange={(e) => setForm({ ...form, paiement: e.target.value })}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                >
                  <option>Mensuel</option>
                  <option>Saisonnier</option>
                  <option>Par visite</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="min-h-[140px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200"
                  placeholder="Décrivez votre besoin"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={envoyerEmail}
                className="rounded-2xl bg-gradient-to-r from-[#123c2d] to-[#24533f] px-6 py-3 font-semibold text-white shadow-lg transition hover:opacity-95"
              >
                Envoyer ma demande
              </button>
              <a
                href="https://www.facebook.com/profile.php?id=61580885563120"
                className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-emerald-50"
              >
                Nous écrire sur Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-transparent text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Prêt à réserver votre place pour la saison ?
              </h2>

              <p className="mt-4 max-w-xl text-emerald-50/90">
                Contactez Nordik Entretien pour obtenir une soumission rapide.
              </p>
            </div>

            <div className="grid gap-4 rounded-[28px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-2xl">
              <div>
                <p className="text-sm text-slate-500">Téléphone</p>
                <a href="tel:8733390330" className="text-xl font-bold">873-339-0330</a>
              </div>

              <div>
                <p className="text-sm text-slate-500">Courriel</p>
                <a href="mailto:nordikentretien@gmail.com" className="text-xl font-bold break-all">
                  nordikentretien@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm text-slate-500">Zones desservies</p>
                <p className="text-lg font-semibold">
                  Sherbrooke • Bromptonville • Deauville • Rock-Forest • St-Élie • Magog
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
