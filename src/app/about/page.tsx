'use client'

import { ArrowLeft, Building2, Users, Target, Award, MapPin, Phone, Mail, Clock, TrendingUp, Globe, Heart } from 'lucide-react'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <img
                  src="/logo.png"
                  alt="PT GLOBAL NASIONAL VENTURA"
                  className="h-10 w-auto rounded-lg mr-3"
                />
                <div>
                  <h1 className="text-lg font-bold text-green-800">PT GLOBAL NASIONAL VENTURA</h1>
                  <p className="text-xs text-amber-600 font-medium">Perdagangan Besar Beras</p>
                </div>
              </Link>
            </div>
            
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center text-gray-700 hover:text-green-600 transition-colors"
              >
                <ArrowLeft size={20} className="mr-2" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <Building2 className="text-white" size={48} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perusahaan terkemuka dalam perdagangan besar beras yang berkomitmen untuk 
              mendukung ketahanan pangan nasional dengan produk berkualitas tinggi dan layanan terpercaya.
            </p>
          </div>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Profil Perusahaan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <span className="font-semibold text-green-700">PT GLOBAL NASIONAL VENTURA</span> adalah perusahaan yang 
                  bergerak di bidang perdagangan besar beras. Didirikan dengan visi untuk menjadi mitra terpercaya 
                  dalam memenuhi kebutuhan pangan nasional, kami telah melayani berbagai segmen pasar di seluruh Indonesia.
                </p>
                <p>
                  Dengan lokasi strategis di Jakarta Selatan, kami mengoptimalkan jaringan distribusi untuk 
                  memastikan ketersediaan beras berkualitas tinggi bagi masyarakat Indonesia. 
                  Pengalaman kami dalam industri perdagangan beras membuat kami memahami kebutuhan pasar 
                  dan dapat memberikan solusi terbaik untuk setiap pelanggan.
                </p>
                <p>
                  Kami berdedikasi untuk menjaga kualitas produk, integritas bisnis, dan kepuasan pelanggan 
                  sebagai fondasi kesuksesan perusahaan.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-amber-100 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-green-800 mb-3">Identitas Perusahaan</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li><strong>Nama:</strong> PT GLOBAL NASIONAL VENTURA</li>
                    <li><strong>Bidang Usaha:</strong> Perdagangan Besar Beras</li>
                    <li><strong>Status:</strong> Perseroan Terbatas</li>
                    <li><strong>Tahun Berdiri:</strong> 2024</li>
                  </ul>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-semibold text-amber-800 mb-3">Lokasi Strategis</h3>
                  <p className="text-gray-600">
                    Gedung Office EightyEight Kasablanka, Jakarta Selatan - 
                    Pusat bisnis modern dengan aksesibilitas prima.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Visi & Misi</h2>
            <p className="text-lg text-gray-600">Arah dan tujuan kami untuk masa depan</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <Target className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-green-800">Visi</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Menjadi perusahaan perdagangan beras terkemuka di Indonesia yang 
                mendukung ketahanan pangan nasional melalui inovasi, kualitas, 
                dan keunggulan layanan.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mr-4">
                  <Heart className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-amber-800">Misi</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Menyediakan beras berkualitas tinggi dengan harga kompetitif</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Membangun jaringan distribusi yang efisien dan terpercaya</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Memberikan layanan terbaik dan kepuasan pelanggan</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Berkontribusi pada ketahanan pangan nasional</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nilai-Nilai Inti</h2>
            <p className="text-lg text-gray-600">Prinsip yang memandu setiap tindakan kami</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Integritas</h3>
              <p className="text-gray-600">
                Menjalankan bisnis dengan jujur, transparan, dan etika yang tinggi
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Kualitas</h3>
              <p className="text-gray-600">
                Berkomitmen pada produk dan layanan terbaik untuk pelanggan
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Profesionalisme</h3>
              <p className="text-gray-600">
                Tim berpengalaman yang siap melayani dengan dedikasi penuh
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="text-white" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Tanggung Jawab</h3>
              <p className="text-gray-600">
                Berkontribusi positif bagi masyarakat dan lingkungan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Activities */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kegiatan Bisnis</h2>
            <p className="text-lg text-gray-600">Layanan utama yang kami sediakan</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Building2 className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Perdagangan Besar</h3>
              <p className="text-gray-600">
                Distribusi beras skala besar untuk berbagai segmen pasar dengan 
                jaminan kualitas dan ketersediaan stok yang stabil.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                <Globe className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Jaringan Distribusi</h3>
              <p className="text-gray-600">
                Membangun dan mengelola jaringan distribusi yang efisien untuk 
                mencapai pasar di seluruh Indonesia.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Konsultasi</h3>
              <p className="text-gray-600">
                Memberikan konsultasi profesional mengenai kebutuhan beras dan 
                solusi distribusi yang tepat untuk bisnis Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
            <p className="text-lg text-gray-600">Kami siap melayani kebutuhan beras Anda</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Alamat Kantor</h3>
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
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="text-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Jam Operasional</h3>
                  <p className="text-gray-600">
                    Senin - Jumat: 08:00 - 17:00<br />
                    Sabtu: 08:00 - 12:00<br />
                    Minggu & Hari Libur: Tutup
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-amber-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Mengapa Memilih Kami?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Pengalaman bertahun-tahun dalam industri perdagangan beras</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Jaringan distribusi yang luas dan terpercaya</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Produk berkualitas dengan standar SNI</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Harga kompetitif dan transparan</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Layanan pelanggan yang responsif</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Komitmen pada kepuasan pelanggan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-amber-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Bekerja Sama dengan Kami?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Bergabunglah dengan mitra bisnis terpercaya dalam industri perdagangan beras
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-medium flex items-center justify-center"
            >
              Hubungi Kami Sekarang
            </Link>
            <Link
              href="/"
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}