import React, { useState, useEffect } from 'react';
import { ShoppingCart, X, Check, Star, Users, Award, Shield, Download, Clock, ChevronDown, ChevronUp, Menu, Filter } from 'lucide-react';

// ============================================================================
// PRODUCT DATA - Chargé depuis products.json
// ============================================================================

const CATEGORIES = [
  { id: 'all', label: 'Tous les ebooks', icon: '📚', color: 'gray' },
  { id: 'adultes', label: 'Adultes', icon: '👤', color: 'blue' },
  { id: 'jeunes', label: 'Jeunes 15-25', icon: '🎓', color: 'orange' },
  { id: 'enfants', label: 'Enfants 6-14', icon: '👶', color: 'green' },
  { id: 'parents', label: 'Parents', icon: '👨‍👩‍👧', color: 'purple' },
  { id: 'entrepreneurs', label: 'Entrepreneurs', icon: '💼', color: 'yellow' }
];

// Bundles pré-configurés
const BUNDLES = [
  {
    id: 'bundle-famille',
    name: 'Pack Famille Épanouie',
    description: '3 ebooks complémentaires pour toute la famille',
    productIds: [16, 11, 14],
    price: 39.90,
    originalPrice: 59.70,
    bonus: 'Checklist harmonie familiale',
    icon: '🎁'
  },
  {
    id: 'bundle-jeune',
    name: 'Pack Jeune Actif',
    description: 'Réussite scolaire et insertion pro',
    productIds: [6, 7, 8],
    price: 39.90,
    originalPrice: 59.70,
    bonus: 'Masterclass orientation gratuite',
    icon: '🚀'
  },
  {
    id: 'bundle-entrepreneur',
    name: 'Pack Entrepreneur Serein',
    description: 'Lancer et développer son activité',
    productIds: [19, 20, 1],
    price: 59.90,
    originalPrice: 89.70,
    bonus: 'Templates complets Notion',
    icon: '💼'
  }
];

// Produits par défaut (fallback si products.json ne charge pas)
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    title: "Les 7 Systèmes Pour Ne Plus Courir Après le Temps",
    subtitle: "Maîtrisez votre quotidien en 30 jours",
    category: "adultes",
    price: 19.90,
    originalPrice: 29.90,
    rating: 4.9,
    reviews: 342,
    pages: 67,
    exercises: 15,
    bonus: "Templates + Checklist quotidienne",
    available: true,
    featured: true,
    bestseller: true,
    problem: "Vous courez après le temps et n'arrivez jamais à tout faire ?",
    solution: "7 systèmes éprouvés pour gagner 2h par jour",
    testimonial: "J'ai retrouvé du temps pour moi et ma famille. Révolutionnaire !",
    testimonialAuthor: "Sophie, 38 ans"
  },
  {
    id: 2,
    title: "Reconversion Professionnelle Réussie",
    subtitle: "Changez de vie sans risque financier",
    category: "adultes",
    price: 24.90,
    originalPrice: 34.90,
    rating: 4.7,
    reviews: 189,
    pages: 82,
    exercises: 12,
    bonus: "Modèles CV + Lettres motivation",
    available: false,
    featured: false,
    bestseller: false,
    problem: "Vous voulez changer de métier mais avez peur de l'échec ?",
    solution: "Méthode pas-à-pas validée par 500+ reconversions",
    testimonial: "En 6 mois j'ai quitté mon CDI pour créer mon activité de rêve",
    testimonialAuthor: "Thomas, 42 ans"
  },
  {
    id: 3,
    title: "Vaincre l'Anxiété Naturellement",
    subtitle: "Retrouvez la sérénité en 21 jours",
    category: "adultes",
    price: 19.90,
    originalPrice: 29.90,
    rating: 4.8,
    reviews: 276,
    pages: 58,
    exercises: 18,
    bonus: "Méditations guidées audio",
    available: false,
    featured: false,
    bestseller: true,
    problem: "L'anxiété vous paralyse au quotidien ?",
    solution: "Techniques scientifiques sans médicaments",
    testimonial: "Plus de crises d'angoisse depuis 3 mois. Merci !",
    testimonialAuthor: "Julie, 31 ans"
  }
];

// ============================================================================
// COMPOSANT PRINCIPAL
// ============================================================================

function App() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [loading, setLoading] = useState(true);

  // Charger les produits depuis products.json
  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur chargement products.json:', err);
        setLoading(false);
      });
  }, []);

  // Charger le panier depuis localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('ebook-cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Erreur chargement panier:', e);
      }
    }
  }, []);

  // Sauvegarder le panier dans localStorage
  useEffect(() => {
    localStorage.setItem('ebook-cart', JSON.stringify(cart));
  }, [cart]);

  // Filtrer et trier les produits
  const filteredProducts = products
    .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'rating': return (b.rating || 0) - (a.rating || 0);
        default: return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (!existing) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER STICKY */}
      <Header cartCount={cartCount} onCartClick={() => setShowCart(true)} />

      {/* SECTION 1: HERO */}
      <HeroSection onCTAClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />

      {/* SECTION 2: FILTRAGE CATÉGORIES */}
      <CategoryFilter 
        categories={CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* SECTION 3: SHOWCASE PRODUITS */}
      <ProductShowcase 
        products={filteredProducts}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onAddToCart={addToCart}
        cart={cart}
      />

      {/* SECTION 4: SOCIAL PROOF */}
      <SocialProofSection products={products} />

      {/* SECTION 5: BUNDLES */}
      <BundlesSection bundles={BUNDLES} products={products} onAddToCart={addToCart} />

      {/* SECTION 6: FAQ */}
      <FAQSection />

      {/* SECTION 7: CTA FINAL */}
      <FinalCTASection onCTAClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })} />

      {/* FOOTER */}
      <Footer />

      {/* PANIER SIDEBAR */}
      <CartSidebar 
        show={showCart}
        cart={cart}
        total={cartTotal}
        onClose={() => setShowCart(false)}
        onRemove={removeFromCart}
      />
    </div>
  );
}

// ============================================================================
// HEADER
// ============================================================================

const Header = ({ cartCount, onCartClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-4'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">E</span>
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">Eveil</h1>
            <p className="text-xs text-gray-500">Transformez votre vie</p>
          </div>
        </div>
        
        <button 
          onClick={onCartClick}
          className="relative flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ShoppingCart className="w-5 h-5 text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
              {cartCount}
            </span>
          )}
          <span className="hidden sm:inline text-sm font-medium text-gray-700">Panier</span>
        </button>
      </div>
    </header>
  );
};

// ============================================================================
// SECTION 1: HERO
// ============================================================================

const HeroSection = ({ onCTAClick }) => {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
      {/* Décoration arrière-plan */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-8 animate-fade-in">
            <Award className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">+10 000 lecteurs transformés</span>
          </div>

          {/* Titre principal */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up">
           Découvrez Votre Prochaine  <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Lecture 
            </span>
          </h1>

          {/* Sous-titre */}
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Des ebooks pratiques pour résoudre vos défis quotidiens. 
            Des solutions concrètes, testées et approuvées par des milliers de lecteurs.
          </p>

          {/* CTA Principal */}
          <button 
            onClick={onCTAClick}
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Trouver Mon Ebook
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>

          {/* Preuves sociales */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-green-600" />
              <span>Garantie 30 jours</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5 text-green-600" />
              <span>Téléchargement immédiat</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span>Paiement sécurisé</span>
            </div>
          </div>

          {/* Mockup ebooks */}
          <div className="mt-16 relative">
            <div className="flex items-center justify-center gap-4">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i}
                  className="w-32 h-44 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-2xl transform hover:scale-110 transition-transform duration-300 animate-float"
                  style={{ 
                    transform: `rotate(${(i-2) * 5}deg) translateY(${i === 2 ? -10 : 0}px)`,
                    zIndex: i === 2 ? 10 : i,
                    animationDelay: `${i * 0.2}s`
                  }}
                >
                  <div className="w-full h-full p-4 flex flex-col justify-between">
                    <div className="w-full h-1 bg-white/20 rounded"></div>
                    <div className="space-y-1">
                      <div className="w-3/4 h-2 bg-white/40 rounded"></div>
                      <div className="w-1/2 h-2 bg-white/40 rounded"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 2: FILTRAGE CATÉGORIES
// ============================================================================

const CategoryFilter = ({ categories, selected, onSelect }) => {
  return (
    <section className="py-12 bg-white border-b border-gray-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Quel est votre profil ?
        </h2>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.map((cat) => {
            const isSelected = selected === cat.id;
            const colorClasses = {
              gray: 'from-gray-500 to-gray-600',
              blue: 'from-blue-500 to-blue-600',
              orange: 'from-orange-500 to-orange-600',
              green: 'from-green-500 to-green-600',
              purple: 'from-purple-500 to-purple-600',
              yellow: 'from-yellow-500 to-yellow-600'
            };

            return (
              <button
                key={cat.id}
                onClick={() => onSelect(cat.id)}
                className={`
                  flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105
                  ${isSelected 
                    ? `bg-gradient-to-r ${colorClasses[cat.color]} text-white shadow-lg` 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                <span className="text-2xl">{cat.icon}</span>
                <span>{cat.label}</span>
                {isSelected && <Check className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 3: SHOWCASE PRODUITS
// ============================================================================

const ProductShowcase = ({ products, sortBy, onSortChange, onAddToCart, cart }) => {
  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header avec tri */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <h2 className="text-3xl font-bold text-gray-900">
            Nos Ebooks ({products.length})
          </h2>
          
          <select 
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="popular">Plus populaires</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Meilleures notes</option>
          </select>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
              inCart={cart.some(item => item.id === product.id)}
            />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Aucun ebook dans cette catégorie pour le moment</p>
          </div>
        )}
      </div>
    </section>
  );
};

const ProductCard = ({ product, onAddToCart, inCart }) => {
  const [showQuickView, setShowQuickView] = useState(false);

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
      onMouseEnter={() => setShowQuickView(true)}
      onMouseLeave={() => setShowQuickView(false)}
    >
      {/* Image / Mockup */}
      <div className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500 p-8 flex items-center justify-center">
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.bestseller && (
            <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full shadow-lg">
              🔥 Best-seller
            </span>
          )}
          {product.featured && (
            <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full shadow-lg">
              ⭐ Coup de cœur
            </span>
          )}
          {!product.available && (
            <span className="px-3 py-1 bg-yellow-500 text-white text-xs font-bold rounded-full shadow-lg">
              Bientôt disponible
            </span>
          )}
        </div>

        {/* Mockup 3D Book */}
        <div className="w-40 h-56 bg-white rounded-lg shadow-2xl transform group-hover:rotate-3 transition-transform duration-300 p-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-full h-2 bg-gray-200 rounded"></div>
            <div className="w-3/4 h-2 bg-gray-200 rounded"></div>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-gray-700 line-clamp-2">{product.title}</p>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-1">
          {product.subtitle}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviews || 0} avis)
            </span>
          </div>
        )}

        {/* Caractéristiques */}
        <div className="space-y-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>{product.pages} pages</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>{product.exercises} exercices pratiques</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span className="line-clamp-1">{product.bonus}</span>
          </div>
        </div>

        {/* Prix */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl font-bold text-gray-900">
            {product.price.toFixed(2)}€
          </span>
          <div className="flex flex-col">
            <span className="text-sm text-gray-400 line-through">
              {product.originalPrice.toFixed(2)}€
            </span>
            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => product.available && onAddToCart(product)}
          disabled={!product.available || inCart}
          className={`
            w-full py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2
            ${product.available && !inCart
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transform hover:scale-105'
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {inCart ? (
            <>
              <Check className="w-5 h-5" />
              Dans le panier
            </>
          ) : product.available ? (
            <>
              <ShoppingCart className="w-5 h-5" />
              Ajouter au panier
            </>
          ) : (
            <>
              <Clock className="w-5 h-5" />
              Pré-commander
            </>
          )}
        </button>

        {/* Quick view overlay */}
        {showQuickView && product.available && product.problem && (
          <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200 text-sm animate-fade-in">
            <p className="font-medium text-blue-900 mb-1">"{product.problem}"</p>
            <p className="text-blue-700">✓ {product.solution}</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SECTION 4: SOCIAL PROOF
// ============================================================================

const SocialProofSection = ({ products }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = products
    .filter(p => p.bestseller && p.testimonial)
    .slice(0, 5)
    .map(p => ({
      text: p.testimonial,
      author: p.testimonialAuthor,
      rating: p.rating || 5,
      ebook: p.title
    }));

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Ils ont transformé leur vie
        </h2>

        {/* Carousel témoignages */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-xl">
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-xl mb-4 italic">
              "{testimonials[activeTestimonial]?.text}"
            </p>
            <div>
              <p className="font-semibold">- {testimonials[activeTestimonial]?.author}</p>
              <p className="text-sm text-white/80">
                A lu : {testimonials[activeTestimonial]?.ebook}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`h-3 rounded-full transition-all ${
                  i === activeTestimonial ? 'bg-white w-8' : 'bg-white/50 w-3'
                }`}
                aria-label={`Témoignage ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Chiffres clés */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">10 000+</div>
            <div className="text-white/80">Lecteurs satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">4.8/5</div>
            <div className="text-white/80">Note moyenne</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">98%</div>
            <div className="text-white/80">Taux de satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 5: BUNDLES
// ============================================================================

const BundlesSection = ({ bundles, products, onAddToCart }) => {
  const getBundleProducts = (bundle) => {
    return bundle.productIds.map(id => products.find(p => p.id === id)).filter(Boolean);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Packs Économiques
          </h2>
          <p className="text-xl text-gray-600">
            Économisez jusqu'à 33% avec nos packs thématiques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundles.map((bundle) => {
            const bundleProducts = getBundleProducts(bundle);
            const savings = bundle.originalPrice - bundle.price;
            const savingsPercent = Math.round((savings / bundle.originalPrice) * 100);

            if (bundleProducts.length === 0) return null;

            return (
              <div 
                key={bundle.id}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-6 hover:shadow-xl transition-shadow duration-300"
              >
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="text-5xl mb-3">{bundle.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {bundle.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {bundle.description}
                  </p>
                </div>

                {/* Mini covers */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  {bundleProducts.slice(0, 3).map((product, i) => (
                    <div 
                      key={product.id}
                      className="w-16 h-22 bg-gradient-to-br from-blue-400 to-purple-500 rounded shadow-lg transform transition-transform hover:scale-110"
                      style={{ transform: `rotate(${(i-1) * 5}deg)` }}
                      title={product.title}
                    />
                  ))}
                </div>

                {/* Caractéristiques */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>{bundleProducts.length} ebooks complémentaires</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Économisez {savings.toFixed(2)}€</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span>Bonus : {bundle.bonus}</span>
                  </div>
                </div>

                {/* Prix */}
                <div className="text-center mb-6">
                  <div className="text-gray-400 line-through text-lg mb-1">
                    {bundle.originalPrice.toFixed(2)}€
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-4xl font-bold text-gray-900">
                      {bundle.price.toFixed(2)}€
                    </span>
                    <span className="px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded-full">
                      -{savingsPercent}%
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => bundleProducts.forEach(p => p.available && onAddToCart(p))}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 transform hover:scale-105"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Ajouter le pack
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 6: FAQ
// ============================================================================

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "💳 Quels moyens de paiement acceptez-vous ?",
      answer: "Nous acceptons toutes les cartes bancaires (Visa, Mastercard, American Express) ainsi que PayPal. Le paiement est 100% sécurisé via Stripe."
    },
    {
      question: "📥 Comment vais-je recevoir mon ebook ?",
      answer: "Immédiatement après votre achat, vous recevrez un email avec un lien de téléchargement. Vous pourrez télécharger l'ebook en format PDF compatible avec tous les appareils. Le lien reste actif à vie."
    },
    {
      question: "↩️ Puis-je être remboursé si je ne suis pas satisfait ?",
      answer: "Absolument ! Nous offrons une garantie satisfait ou remboursé de 30 jours. Si l'ebook ne répond pas à vos attentes, contactez-nous et nous vous rembourserons intégralement, sans poser de questions."
    },
    {
      question: "📱 Sur quels appareils puis-je lire l'ebook ?",
      answer: "Nos ebooks au format PDF sont lisibles sur ordinateur (Windows, Mac, Linux), tablette (iPad, Android), smartphone (iOS, Android) et liseuses électroniques compatibles PDF."
    },
    {
      question: "🔒 Mes données personnelles sont-elles sécurisées ?",
      answer: "Oui, nous utilisons un cryptage SSL et ne conservons aucune donnée bancaire. Nous respectons le RGPD et ne partageons jamais vos informations avec des tiers."
    },
    {
      question: "⏱️ Combien de temps ai-je accès à l'ebook ?",
      answer: "L'accès est illimité et à vie ! Une fois téléchargé, l'ebook vous appartient. Vous pouvez le télécharger autant de fois que vous voulez depuis votre espace client."
    },
    {
      question: "🎁 Puis-je offrir un ebook en cadeau ?",
      answer: "Oui ! Au moment de l'achat, cochez l'option 'Offrir en cadeau' et indiquez l'email du destinataire. Il recevra directement le lien de téléchargement avec un message personnalisé."
    },
    {
      question: "📧 Et si j'ai une question après mon achat ?",
      answer: "Notre support client est disponible 7j/7 par email à support@ebooksuccess.com. Nous nous engageons à répondre sous 24h maximum."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Questions Fréquentes
          </h2>
          <p className="text-xl text-gray-600">
            Tout ce que vous devez savoir avant d'acheter
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 animate-fade-in">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SECTION 7: CTA FINAL
// ============================================================================

const FinalCTASection = ({ onCTAClick }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Icône garantie */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-8 animate-pulse">
            <Shield className="w-12 h-12 text-blue-600" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à transformer votre vie ?
          </h2>

          <p className="text-xl mb-8 text-white/90">
            Rejoignez les 10 000+ personnes qui ont déjà changé leur quotidien grâce à nos ebooks
          </p>

          {/* Garantie */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-lg mb-4 font-semibold">
              Garantie Satisfait ou Remboursé 30 Jours
            </p>
            <p className="text-white/90">
              Si vous n'êtes pas satisfait, nous vous remboursons intégralement sous 30 jours. Sans question, sans justification.
            </p>
          </div>

          {/* Points de réassurance */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-10 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Paiement 100% sécurisé</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              <span>Téléchargement instantané</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Support 7j/7</span>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={onCTAClick}
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-600 text-xl font-bold rounded-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-200"
          >
            Parcourir les ebooks
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// FOOTER
// ============================================================================

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Colonne 1 : À propos */}
          <div>
            <h3 className="font-bold text-lg mb-4">Eveil</h3>
            <p className="text-gray-400 text-sm">
              Des ebooks pratiques pour transformer votre vie, un chapitre à la fois.
            </p>
          </div>

          {/* Colonne 2 : Liens */}
          <div>
            <h4 className="font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Nos ebooks</a></li>
              <li><a href="/admin.html" className="hover:text-white transition-colors">Admin (CMS)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Légal */}
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>

          {/* Colonne 4 : Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Recevez nos nouveautés et offres exclusives
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Votre email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-semibold">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Eveil. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// PANIER SIDEBAR
// ============================================================================

const CartSidebar = ({ show, cart, total, onClose, onRemove }) => {
  if (!show) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Votre Panier ({cart.length})
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Fermer le panier"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Votre panier est vide</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-16 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex-shrink-0 shadow-md" />
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-lg font-bold text-gray-900">
                      {item.price.toFixed(2)}€
                    </p>
                  </div>

                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors self-start"
                    aria-label={`Retirer ${item.title}`}
                  >
                    <X className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-200 space-y-4 bg-gray-50">
            <div className="flex items-center justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-blue-600">{total.toFixed(2)}€</span>
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
              Procéder au paiement
            </button>

            <p className="text-xs text-gray-500 text-center">
              🔒 Paiement 100% sécurisé • Garantie 30 jours
            </p>
          </div>
        )}
      </div>
    </>
  );
};

// ============================================================================
// ANIMATIONS CSS (à ajouter dans index.css)
// ============================================================================

const style = document.createElement('style');
style.textContent = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slide-in-right {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .animate-fade-in {
    animation: fade-in 0.5s ease-out;
  }

  .animate-fade-in-up {
    animation: fade-in-up 0.6s ease-out;
  }

  .animate-slide-in-right {
    animation: slide-in-right 0.3s ease-out;
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
`;
document.head.appendChild(style);

export default App;