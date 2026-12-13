// Jeux de démonstration repris de wef-agency (2) pour afficher la galerie.
const projects = [
  {
    id: "proj-1",
    title: "Identité Visuelle & Papeterie — AgroTerra",
    client: "AgroTerra Industries",
    category: "Branding",
    shortDescription: "Création d'un logotype moderne, de la charte graphique et de la papeterie corporate pour un exportateur agricole.",
    fullDescription: "AgroTerra souhaitait renouveler son image pour conquérir de nouveaux marchés internationaux. WEF Agency a conçu une identité épurée inspirée de la terre et de la modernité, accompagnée de chemises cartonnées à rabats avec vernis sélectif, de cartes de visite en papier vergé et d'un guide complet d'utilisation de la marque.",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
    year: "2026",
    deliverables: ["Logo vectoriel", "Charte graphique", "Cartes de visite", "Chemises à rabats"],
    results: "+35% de notoriété spontanée et retours élogieux lors des salons professionnels."
  },
  {
    id: "proj-2",
    title: "Site Web Institutionnel — BâtiTech Ivoire",
    client: "BâtiTech Kinshasa",
    category: "Web",
    shortDescription: "Conception et mise en ligne du nouveau portail vitrine responsive pour une entreprise générale de construction.",
    fullDescription: "Développement complet d'un site web vitrine responsive présentant le catalogue des réalisations du constructeur, intégrant des fiches techniques détaillées par projet, une galerie photo dynamique et un module de contact optimisé pour la génération de devis qualifiés.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80",
    year: "2026",
    deliverables: ["Design UI/UX sur mesure", "Développement front-end rapide", "Optimisation SEO", "Formulaire devis"],
    results: "Temps de chargement inférieur à 1,2s et 40 demandes de devis reçues le premier mois."
  },
  {
    id: "proj-3",
    title: "Campagne d'Affiches & Roll-ups — Forum Éco-Innovation",
    client: "Chambre de Commerce & Partenaires",
    category: "Design",
    shortDescription: "Conception graphique et impression de la signalétique complète pour un forum économique de 1 200 participants.",
    fullDescription: "Production des affiches urbaines 4x3, kakémonos suspendus, roll-ups d'accueil pour les sponsors et badges nominatifs avec cordons personnalisés pour un forum d'envergure régionale.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
    year: "2025",
    deliverables: ["Affiches urbaines", "14 roll-ups grand format", "Badges VIP sécurisés", "Programmes imprimés"],
    results: "Visibilité unifiée saluée par le comité d'organisation et les sponsors institutionnels."
  },
  {
    id: "proj-4",
    title: "Couverture Multimédia — Sommet Digital Abidjan",
    client: "Innov'Afrique Tech Hub",
    category: "Événementiel",
    shortDescription: "Reportage photo live, captation vidéo 4K et réalisation de l'aftermovie officiel d'un événement tech majeur.",
    fullDescription: "Déploiement d'une équipe de 4 spécialistes pendant 3 jours consécutifs : captation des plénières, interviews exclusives des conférenciers, capsules pour les réseaux sociaux publiées en direct et aftermovie de 2m30 livré en 48 heures.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
    year: "2025",
    deliverables: ["Photothèque de 450 clichés HD", "Aftermovie officiel 4K", "12 capsules Reels/Shorts", "Interviews speakers"],
    results: "Plus de 85 000 vues cumulées sur les plateformes sociales dès la semaine suivant l'événement."
  },
  {
    id: "proj-5",
    title: "Shooting Corporate & Packshots — Lueur Botanique",
    client: "Lueur Botanique Cosmétiques",
    category: "Photo & Vidéo",
    shortDescription: "Photos de produits en studio pour e-commerce et portraits professionnels des fondateurs en lumière naturelle.",
    fullDescription: "Prises de vues soignées d'une gamme de 18 cosmétiques naturels avec mise en scène texturée (bois noble, eau, végétaux) et retouches chromatiques précises pour correspondre à l'exigence du positionnement premium de la marque.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    year: "2024",
    deliverables: ["50 packshots détourés sur fond blanc", "30 photos d'ambiance créative", "Portraits corporate des fondateurs"],
    results: "Taux de conversion produit augmenté de 28% suite à l'intégration des nouveaux visuels."
  },
  {
    id: "proj-6",
    title: "Brochures d'Entreprise & Dépliants — Horizon Finance",
    client: "Horizon Finance & Prévoyance",
    category: "Impression",
    shortDescription: "Impression de 3 000 brochures d'entreprise avec pelliculage mat soft-touch et dorure à chaud dorée.",
    fullDescription: "Réalisation technique de prestige pour un cabinet de conseil financier. Choix d'un papier couché demi-mat de 350g pour la couverture, reliure agrafée invisible et finitions dorées pour une prise en main d'exception.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    year: "2024",
    deliverables: ["3 000 brochures 16 pages A4", "1 500 dépliants 3 volets", "Contrôle qualité feuille par feuille"],
    results: "Outil de prospection clé ayant soutenu la levée d'un fonds d'investissement privé."
  }
]

export default projects
