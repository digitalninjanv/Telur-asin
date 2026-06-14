import React from "react";
import Image from "next/image";
import { MessageCircle, MapPin, CheckCircle, Package, Map, ArrowRight, Store, Truck, ChevronDown, Award } from "lucide-react";

export default function LandingPage() {
  const whatsappNumber = "6287820004135";
  const whatsappMessage = "Halo, saya ingin pesan telur asin. Apakah stok masih tersedia?";
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const mapsUrl = "https://maps.app.goo.gl/7fFF7nDbxf2kYsXZ9";

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://telurasinmagelang.vercel.app/#organization",
        "name": "Telur Asin & Telur Bebek Ambartawang",
        "image": "https://picsum.photos/seed/telurasin/1200/800",
        "description": "Supplier grosir dan eceran telur asin, telur bebek mentah, dan telur bebek pangon berkualitas langsung dari peternak di Mungkid, Magelang.",
        "url": "https://telurasinmagelang.vercel.app",
        "telephone": "+6287820004135",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Dusun Srikuwe Utara, Ambartawang",
          "addressLocality": "Mungkid",
          "addressRegion": "Jawa Tengah",
          "addressCountry": "ID"
        },
        "priceRange": "Rp 3.000 - Rp 100.000"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Berapa harga telur asin?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Harga sangat terjangkau, mulai dari Rp3.000 per butir, menyesuaikan jenis dan jumlah pengambilan."
            }
          },
          {
            "@type": "Question",
            "name": "Apakah bisa pesan banyak untuk hajatan atau reseller?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tentu saja! Kami sangat menyambut pesanan dalam partai besar untuk kebutuhan hajatan, warung makan, oleh-oleh, maupun bagi Anda yang ingin menjadi reseller."
            }
          },
          {
            "@type": "Question",
            "name": "Apakah melayani pesanan custom?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ya, kami bisa menyesuaikan pesanan sesuai kebutuhan Anda, baik dari tingkat keasinan, kemasan, maupun jumlah tertentu."
            }
          },
          {
            "@type": "Question",
            "name": "Dimana lokasi toko telur asin ini?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Lokasi kami berada di Dusun Srikuwe Utara, Ambartawang, Mungkid, Kabupaten Magelang, Jawa Tengah. Dapat dicari dengan mudah di Google Maps."
            }
          }
        ]
      }
    ]
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* JSON-LD Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Floating WA Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd59] text-white px-5 py-3 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
        title="Pesan via WhatsApp"
        aria-label="Hubungi kami di WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-semibold hidden sm:inline">Pesan Sekarang</span>
      </a>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Store className="w-6 h-6 text-amber-600" />
            <span className="font-bold text-lg text-stone-900 tracking-tight">Telur Asin <span className="font-medium text-stone-500">Mungkid</span></span>
          </div>
          <nav className="hidden md:flex gap-6 items-center text-sm font-medium text-stone-600">
            <a href="#produk" className="hover:text-amber-600 transition-colors">Produk</a>
            <a href="#keunggulan" className="hover:text-amber-600 transition-colors">Keunggulan</a>
            <a href="#lokasi" className="hover:text-amber-600 transition-colors">Lokasi</a>
            <a href="#faq" className="hover:text-amber-600 transition-colors">FAQ</a>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 px-4 sm:px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 to-stone-50 -z-10" />
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-medium mb-4">
              <Award className="w-4 h-4" />
              <span>Langsung dari Peternak Lokal Magelang</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight tracking-tight">
              Pusat Jual <span className="text-amber-600">Telur Asin Magelang</span> & Bebek Asin Kualitas Terbaik
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
              Pilihan terpercaya untuk konsumsi keluarga, kebutuhan warung, hidangan hajatan, hingga opsi menarik bagi reseller. Mencari telur asin Magelang terenak? Harga grosir sangat terjangkau <strong>mulai dari Rp3.000 / butir</strong>. Melayani pesanan custom sesuai kebutuhan Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd59] text-white px-8 py-3.5 rounded-lg font-semibold text-lg transition-colors shadow-sm"
              >
                <MessageCircle className="w-5 h-5" />
                Pesan via WhatsApp
              </a>
              <a
                href="#lokasi"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-stone-50 border-2 border-stone-200 text-stone-700 px-8 py-3.5 rounded-lg font-semibold text-lg transition-colors shadow-sm"
              >
                <MapPin className="w-5 h-5 text-stone-400" />
                Lihat Lokasi Toko
              </a>
            </div>
          </div>
        </section>

        {/* Produk Section */}
        <section id="produk" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-stone-900 mb-4">Varian Produk Kami</h2>
              <p className="text-stone-600 text-lg">Menyediakan berbagai olahan telur bebek yang segar, bergizi, dan diawetkan dengan cara yang tepat untuk menjamin kualitas rasa.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Telur Asin Matang", desc: "Masir, gurih, bumbu meresap pas. Cocok untuk sarapan pagi, lauk pauk, atau camilan sehat keluarga." },
                { title: "Telur Bebek Asin", desc: "Kualitas premium dengan proses pengasinan yang terukur, menjaga kesegaran rasa dan keawetannya lebih lama." },
                { title: "Telur Bebek Pangon", desc: "Telur dari bebek yang digembalakan alami di persawahan, kuning telur lebih merah dan sangat kaya nutrisi." },
                { title: "Telur Bebek Mentah", desc: "Pilihan segar langsung dari kandang. Sangat cocok untuk kebutuhan bahan baku roti, jamu, dan kuliner lainnya." },
                { title: "Pesanan Custom", desc: "Kami melayani penyesuaian pesanan skala besar (hajatan/catering), maupun custom tingkat keasinan khusus." },
              ].map((item, idx) => (
                <div key={idx} className="bg-stone-50 border border-stone-100 rounded-2xl p-6 hover:shadow-md transition-shadow group">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Package className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{item.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Keunggulan Section */}
        <section id="keunggulan" className="py-20 bg-stone-900 text-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  Mengapa Pelanggan Lebih Memilih Telur Asin Kami?
                </h2>
                <p className="text-stone-300 text-lg leading-relaxed">
                  Kami mengutamakan kualitas, kebersihan, dan transparansi harga. Komitmen kami adalah memberikan olahan bahan pangan lokal terbaik bagi konsumen Magelang sekitarnya.
                </p>
                
                <div className="space-y-6">
                  {[
                    "Harga Grosir Sangat Terjangkau (Mulai Rp3.000)",
                    "Mudah Dipesan dan Custom Jumlah Sesuai Kebutuhan",
                    "Cocok untuk Segala Kebutuhan (Rumahan, Warung Makan, Hajatan)",
                    "Akses Lokasi Toko Sangat Jelas di Ambartawang, Mungkid",
                    "Pemesanan Super Cepat dan Praktis Melalui WhatsApp"
                  ].map((text, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-stone-200 font-medium text-lg">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Abstract / Minimalist UI Visual Representing Trust */}
              <div className="relative rounded-2xl bg-stone-800 p-8 border border-stone-700 shadow-2xl">
                <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl" />
                
                <div className="space-y-6 relative z-10">
                  <div className="bg-stone-900/80 backdrop-blur rounded-xl p-6 border border-stone-700/50">
                    <h4 className="text-amber-500 font-semibold mb-2">Testimoni Kualitas</h4>
                    <p className="text-stone-300 italic">"Telurnya masir banget, harganya juga miring buat dijual lagi di warung bakso saya. Mantap buat distributor lokal."</p>
                  </div>
                  <div className="bg-stone-900/80 backdrop-blur rounded-xl p-6 border border-stone-700/50">
                    <h4 className="text-amber-500 font-semibold mb-2">Pelayanan</h4>
                    <p className="text-stone-300 italic">"Pesan untuk acara keluarga 500 butir, H-1 langsung ready. Sangat membantu dan respon WA cepat sekali."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cara Pesan */}
        <section className="py-20 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-stone-900 mb-4">Cara Mudah Melakukan Pemesanan</h2>
              <p className="text-stone-600 text-lg">Proses pemesanan sangat transparan, tanpa ribet, langsung terhubung dengan pemilik usaha.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Optional connecting line across steps for md+ */}
              <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-stone-200 z-0" />
              
              {[
                { num: "01", title: "Pilih Produk", desc: "Tentukan jenis & varian telur yang Anda butuhkan" },
                { num: "02", title: "Hubungi WhatsApp", desc: "Klik tombol WA untuk konsultasi stok & ketersediaan" },
                { num: "03", title: "Tentukan Jumlah", desc: "Informasikan nominal pesanan atau detail custom" },
                { num: "04", title: "Terima Pesanan", desc: "Silahkan ambil pesanan di toko atau atur via kurir" }
              ].map((step, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center text-amber-600 font-bold text-xl shadow-sm mb-6">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{step.title}</h3>
                  <p className="text-stone-600">{step.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd59] text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-md"
              >
                Mulai Pesanan Sekarang <ArrowRight className="w-5 h-5 ml-1" />
              </a>
            </div>
          </div>
        </section>

        {/* Lokasi Toko */}
        <section id="lokasi" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className="space-y-6">
                <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-2xl mb-2">
                  <MapPin className="w-8 h-8 text-amber-600" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-stone-900">Kunjungi Lokasi Kami</h2>
                <p className="text-lg text-stone-600 leading-relaxed">
                  Kami selalu terbuka untuk pelanggan yang ingin melihat langsung atau mengambil pesanan partainya. Silakan mampir ke alamat kami di Magelang.
                </p>
                
                <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
                  <h3 className="font-semibold text-stone-900 text-lg mb-2">Alamat Lengkap:</h3>
                  <p className="text-stone-700 leading-relaxed mb-6">
                    Dusun Srikuwe Utara, Ambartawang<br />
                    Kec. Mungkid, Kabupaten Magelang<br />
                    Jawa Tengah
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    >
                      <Map className="w-5 h-5" />
                      Buka di Google Maps
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Map Embed - Minimalist Implementation to maintain performance and avoid API Key issue */}
              <div className="w-full h-[400px] lg:h-[500px] bg-stone-100 rounded-3xl overflow-hidden shadow-inner border border-stone-200 relative group">
                <iframe
                  title="Peta Lokasi Jual Telur Asin Magelang Mungkid"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15814.739077271816!2d110.224160411322!3d-7.599908902517614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a8db8c0a87611%3A0xc3c5e8b61c164741!2sAmbartawang%2C%20Mungkid%2C%20Magelang%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1717000000000!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 grayscale-[20%] contrast-[1.1] transition-all duration-500 group-hover:grayscale-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 bg-stone-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-stone-900 mb-4">Pertanyaan yang Sering Diajukan</h2>
              <p className="text-stone-600">Panduan singkat bagi pelanggan baru kami.</p>
            </div>
            
            <div className="space-y-4">
              {[
                { 
                  q: "Berapa harga telur asin?", 
                  a: "Harga eceran dan grosir sangat terjangkau, yaitu mulai dari Rp3.000 per butir. Harga dapat disesuaikan kembali untu pengambilan dalam jumlah besar/partai."
                },
                { 
                  q: "Apakah bisa pesan banyak untuk reseller atau hajatan?", 
                  a: "Sangat bisa! Kami mengutamakan pasokan bagi reseller skala warung hingga pesanan skala besar untuk acara hajatan keluarga."
                },
                { 
                  q: "Apakah bisa custom tingkat keasinan?", 
                  a: "Bisa, untuk pesanan pre-order dalam jumlah tertentu, Anda bisa mengkonsultasikan tingkat keasinan, jenis bungkus, maupun olahannya kepada kami."
                },
                { 
                  q: "Lokasinya alamat tepatnya di mana?", 
                  a: "Lokasi produksi kami berada di Dusun Srikuwe Utara, Ambartawang, Mungkid, Kabupaten Magelang, Jawa Tengah. Sangat mudah dijangkau kendaraan dan bisa disearch di Google Maps untuk 'Telur Asin Magelang'."
                },
                { 
                  q: "Bagaimana cara melakukan pemesanan agar cepat direspon?", 
                  a: "Cara tercepat adalah dengan menekan tombol 'Pesan via WhatsApp' yang tertera di website ini. Admin kami akan segera memeriksa ketersediaan stok produk yang Anda butuhkan."
                }
              ].map((faq, idx) => (
                <details key={idx} className="group bg-white rounded-xl border border-stone-200 overflow-hidden [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-lg text-stone-900 hover:bg-stone-50 transition-colors">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-stone-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="p-6 pt-0 text-stone-600 leading-relaxed border-t border-stone-100">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8 pb-8 border-b border-stone-800">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Store className="w-6 h-6 text-amber-500" />
                <span className="font-bold text-xl text-stone-50">Telur Asin Magelang</span>
              </div>
              <p className="max-w-md text-stone-400">
                Pusat jual telur asin terdekat dan termurah di Ambartawang, Mungkid, Magelang. Pilihan tepat untuk grosir telur asin Magelang dan telur bebek berkualitas.
              </p>
            </div>
            
            <div className="md:text-right space-y-2">
              <p className="text-stone-300 font-medium">Bantuan & Pemesanan</p>
              <a href={waUrl} className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                 +62 878-2000-4135
              </a>
              <p className="text-sm">Buka Setiap Hari</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between text-sm">
            <p>&copy; {new Date().getFullYear()} Telur Asin & Telur Bebek Ambartawang - Magelang. All rights reserved.</p>
            <p className="mt-2 md:mt-0 text-stone-500">Optimized for Local SEO Performance</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
