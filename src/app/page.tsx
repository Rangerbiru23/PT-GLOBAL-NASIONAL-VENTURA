'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Users, TrendingUp, Award, Shield } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img
                src="/logo.png"
                alt="PT GLOBAL NASIONAL VENTURA"
                className="h-12 w-auto rounded-lg"
              />
              <div className="ml-4">
                <h1 className="text-xl font-bold text-green-800">PT GLOBAL NASIONAL VENTURA</h1>
                <p className="text-xs text-amber-600 font-medium">Perdagangan Besar Beras</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors">Beranda</a>
              <a href="#about" className="text-gray-700 hover:text-green-600 transition-colors">Tentang</a>
              <a href="#services" className="text-gray-700 hover:text-green-600 transition-colors">Layanan</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</a>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-green-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-green-600">Beranda</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-green-600">Tentang</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-green-600">Layanan</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-green-600">Kontak</a>
              <a href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-green-600">Privacy</a>
              <a href="/terms" className="block px-3 py-2 text-gray-700 hover:text-green-600">Terms</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
                <br />
                <span className="text-2xl md:text-3xl text-amber-600">Partner Terpercaya dalam Perdagangan Besar Beras</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Kami adalah perusahaan terkemuka dalam perdagangan besar beras yang menyediakan 
                produk berkualitas tinggi dengan harga kompetitif. Berpengalaman dalam memenuhi 
                kebutuhan beras nasional dengan dedikasi dan integritas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                  Hubungi Kami
                  <ChevronRight className="ml-2" size={20} />
                </button>
                <button className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-lg hover:bg-amber-50 transition-colors">
                  Pelajari Lebih Lanjut
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/logo.png"
                alt="PT GLOBAL NASIONAL VENTURA"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
            </h2>
            <p className="text-lg text-gray-600">Kami berkomitmen untuk memberikan layanan terbaik</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-green-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Profesional</h3>
              <p className="text-gray-600">Tim berpengalaman yang siap melayani kebutuhan Anda</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-amber-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Berkualitas</h3>
              <p className="text-gray-600">Produk beras terbaik dengan standar kualitas tinggi</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-green-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Terpercaya</h3>
              <p className="text-gray-600">Reputasi terbaik dalam industri perdagangan beras</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-amber-50 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Amanah</h3>
              <p className="text-gray-600">Komitmen penuh pada kepuasan pelanggan</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Tentang <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                PT GLOBAL NASIONAL VENTURA adalah perusahaan yang bergerak di bidang perdagangan besar beras. 
                Dengan lokasi strategis di Jakarta Selatan, kami melayani kebutuhan beras berkualitas tinggi 
                untuk berbagai segmen pasar di seluruh Indonesia.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Kami berdedikasi untuk menjadi mitra terpercaya dalam memenuhi kebutuhan pangan nasional, 
                khususnya beras sebagai komoditas strategis. Dengan pengalaman dan jaringan yang luas, 
                kami memastikan pasokan beras yang stabil dan berkualitas.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Berlokasi di Jakarta Selatan</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Fokus pada perdagangan besar beras</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Melayani pasar nasional</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-amber-100 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-green-800 mb-2">Visi</h3>
                  <p className="text-gray-600">
                    Menjadi perusahaan perdagangan beras terkemuka di Indonesia yang 
                    mendukung ketahanan pangan nasional.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-amber-800 mb-2">Misi</h3>
                  <p className="text-gray-600">
                    Menyediakan beras berkualitas tinggi dengan harga kompetitif 
                    melalui sistem distribusi yang efisien dan terpercaya.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-green-700">Kami</span>
            </h2>
            <p className="text-lg text-gray-600">Siap melayani kebutuhan beras Anda</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Alamat</h3>
                  <p className="text-gray-600">
                    GEDUNG OFFICE EIGHTYEIGHT KASABLANKA, JL. CASABLANCA KAV. 88, 
                    Desa/Kelurahan Menteng Dalam, Kec. Tebet, Kota Adm. Jakarta Selatan, 
                    Provinsi DKI Jakarta
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Telepon</h3>
                  <p className="text-gray-600">085285704297</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">info@ptglobalnasionalventura.com</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-amber-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nama</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Pesan Anda"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img
                  src="/logo.png"
                  alt="PT GLOBAL NASIONAL VENTURA"
                  className="h-10 w-auto rounded-lg mr-3"
                />
                <div>
                  <h3 className="text-lg font-bold text-green-400">PT GLOBAL NASIONAL VENTURA</h3>
                  <p className="text-xs text-amber-400">Perdagangan Besar Beras</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Partner terpercaya dalam memenuhi kebutuhan beras berkualitas tinggi di Indonesia.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-green-400 transition-colors">Perdagangan Besar</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Distribusi Beras</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Konsultasi</a></li>
                <li><a href="#" className="hover:text-green-400 transition-colors">Partnership</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#about" className="hover:text-green-400 transition-colors">Tentang Kami</a></li>
                <li><a href="/privacy" className="hover:text-green-400 transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-green-400 transition-colors">Terms & Conditions</a></li>
                <li><a href="#contact" className="hover:text-green-400 transition-colors">Kontak</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center">
                  <Phone size={16} className="mr-2 text-green-400" />
                  085285704297
                </li>
                <li className="flex items-center">
                  <Mail size={16} className="mr-2 text-green-400" />
                  info@ptglobalnasionalventura.com
                </li>
                <li className="flex items-start">
                  <MapPin size={16} className="mr-2 text-green-400 mt-1" />
                  <span>Jakarta Selatan, DKI Jakarta</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 PT GLOBAL NASIONAL VENTURA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}