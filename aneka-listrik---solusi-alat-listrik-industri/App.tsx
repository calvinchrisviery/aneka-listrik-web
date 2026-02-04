
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { products } from './data/products';
import { Search } from 'lucide-react';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  // Menentukan urutan kategori secara manual sesuai permintaan
  const categories = ['Semua', 'Ohm Saklar AJ', 'Ohm Saklar AL', 'Nol Klem', 'Aksesori'];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'Semua' || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />

        {/* Product Catalog Section */}
        <section id="products" className="py-20 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
                  Katalog Produk Unggulan
                </h2>
                <p className="text-slate-500 max-w-xl">
                  Telusuri koleksi lengkap alat listrik kami. Gunakan pencarian atau filter kategori untuk menemukan komponen yang Anda butuhkan.
                </p>
              </div>

              {/* Search Area */}
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Cari produk..."
                    className="pl-10 pr-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 w-full outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Pills - Urutan diperbarui */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-blue-900 text-white shadow-lg scale-105' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Produk */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400 text-lg">Tidak ada produk yang ditemukan dengan kriteria tersebut.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setActiveCategory('Semua'); }}
                  className="mt-4 text-blue-600 font-bold hover:underline"
                >
                  Lihat Semua Produk
                </button>
              </div>
            )}
          </div>
        </section>

        <About />
      </main>

      <Footer />
    </div>
  );
};

export default App;
