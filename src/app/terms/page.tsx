'use client'

import { ArrowLeft, FileText, Scale, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

export default function Terms() {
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

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="text-green-600" size={40} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Syarat dan Ketentuan <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
            </h1>
            <p className="text-lg text-gray-600">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pendahuluan</h2>
            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                Selamat datang di website dan layanan <span className="font-semibold text-green-700">PT GLOBAL NASIONAL VENTURA</span>. 
                Syarat dan Ketentuan ini mengatur penggunaan website, layanan, dan produk yang kami sediakan. 
                Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.
              </p>
              <p>
                Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, 
                Anda tidak boleh menggunakan website atau layanan kami.
              </p>
            </div>
          </div>

          {/* Definitions */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Definisi</h2>
            <div className="bg-green-50 p-6 rounded-xl">
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">"Perusahaan":</span>
                    <span className="text-gray-600"> PT GLOBAL NASIONAL VENTURA, perusahaan perdagangan besar beras.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">"Website":</span>
                    <span className="text-gray-600"> Platform online yang disediakan oleh Perusahaan.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">"Layanan":</span>
                    <span className="text-gray-600"> Semua produk dan jasa yang ditawarkan oleh Perusahaan.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">"Pengguna":</span>
                    <span className="text-gray-600"> Individu atau entitas yang menggunakan Website atau Layanan kami.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-gray-900">"Produk":</span>
                    <span className="text-gray-600"> Beras dan komoditas terkait yang diperdagangkan oleh Perusahaan.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Scope of Services */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="text-green-600 mr-3" size={28} />
              Ruang Lingkup Layanan
            </h2>
            <div className="space-y-6">
              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Layanan Utama</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Perdagangan besar beras kualitas premium</li>
                  <li>Distribusi beras ke berbagai segmen pasar</li>
                  <li>Konsultasi mengenai kebutuhan beras</li>
                  <li>Informasi harga dan pasar</li>
                  <li>Layanan pelanggan dan dukungan teknis</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Area Layanan</h3>
                <p className="text-gray-600 mb-3">
                  Kami melayani:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Pasar nasional di seluruh Indonesia</li>
                  <li>Bisnis B2B (Business to Business)</li>
                  <li>Distributor dan reseller</li>
                  <li>Institusi pemerintah dan swasta</li>
                </ul>
              </div>
            </div>
          </div>

          {/* User Responsibilities */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <AlertCircle className="text-green-600 mr-3" size={28} />
              Tanggung Jawab Pengguna
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Sebagai Pengguna, Anda setuju untuk:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Informasi Akurat</h4>
                  <p className="text-gray-600 text-sm">Memberikan informasi yang benar dan terkini</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Penggunaan yang Sah</h4>
                  <p className="text-gray-600 text-sm">Menggunakan layanan sesuai hukum yang berlaku</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Keamanan Akun</h4>
                  <p className="text-gray-600 text-sm">Menjaga kerahasiaan informasi akses</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Respect IP</h4>
                  <p className="text-gray-600 text-sm">Menghormati hak kekayaan intelektual</p>
                </div>
              </div>
            </div>
          </div>

          {/* Terms of Sale */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Syarat Penjualan</h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-amber-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Pemesanan</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Pemesanan minimum berlaku untuk setiap transaksi</li>
                  <li>Harga dapat berubah sewaktu-waktu tanpa pemberitahuan</li>
                  <li>Ketersediaan produk tergantung pada stok yang ada</li>
                  <li>Pemesanan dikonfirmasi melalui email atau telepon</li>
                </ul>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Pembayaran</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Pembayaran harus dilakukan sesuai dengan syarat yang disepakati</li>
                  <li>Metode pembayaran yang tersedia: Transfer Bank, Tunai, atau sesuai kesepakatan</li>
                  <li>Pembayaran ditunda dapat dikenakan bunga</li>
                  <li>Invoice akan diterbitkan untuk setiap transaksi</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Pengiriman</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Pengiriman dilakukan sesuai dengan jadwal yang disepakati</li>
                  <li>Biaya pengiriman dapat ditanggung oleh pembeli atau penjual</li>
                  <li>Risiko pengiriman beralih setelah barang diterima pembeli</li>
                  <li>Inspeksi produk harus dilakukan pada saat penerimaan</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quality and Standards */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Kualitas dan Standar</h2>
            <div className="bg-green-50 p-6 rounded-xl">
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> berkomitmen untuk menyediakan produk beras yang:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Memenuhi standar kualitas nasional (SNI)</li>
                <li>Bebas dari kontaminan dan bahan berbahaya</li>
                <li>Diproses dengan higienis dan modern</li>
                <li>Mempunyai umur simpan yang memadai</li>
                <li>Dikemas dengan baik dan aman</li>
              </ul>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Scale className="text-green-600 mr-3" size={28} />
              Kekayaan Intelektual
            </h2>
            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Hak Cipta</h3>
                <p className="text-gray-600">
                  Semua konten di website ini, termasuk namun tidak terbatas pada teks, gambar, logo, 
                  desain, dan software, adalah milik <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> 
                  atau dilisensikan kepada kami dan dilindungi oleh hukum hak cipta.
                </p>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Merek Dagang</h3>
                <p className="text-gray-600">
                  Nama "PT GLOBAL NASIONAL VENTURA" dan logo terkait adalah merek dagang terdaftar. 
                  Penggunaan tanpa izin tertulis adalah pelanggaran hukum.
                </p>
              </div>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pembatasan Tanggung Jawab</h2>
            <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
              <p className="text-gray-600 mb-4">
                Sejauh diizinkan oleh hukum, <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> tidak bertanggung jawab atas:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                <li>Kehilangan data atau keuntungan</li>
                <li>Gangguan layanan di luar kendali kami</li>
                <li>Kesalahan atau kelalaian dari pihak ketiga</li>
                <li>Penggunaan website yang tidak sesuai dengan tujuan</li>
              </ul>
            </div>
          </div>

          {/* Termination */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Clock className="text-green-600 mr-3" size={28} />
              Pengakhiran Layanan
            </h2>
            <div className="space-y-4">
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Hak Pengakhiran</h3>
                <p className="text-gray-600 mb-3">
                  Kami berhak untuk:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Mengakhiri akses pengguna yang melanggar syarat</li>
                  <li>Mengubah atau menghentikan layanan sewaktu-waktu</li>
                  <li>Membatasi akses untuk pemeliharaan sistem</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Hak Pengguna</h3>
                <p className="text-gray-600">
                  Pengguna dapat menghentikan penggunaan layanan kapan saja dengan memberikan 
                  pemberitahuan tertulis kepada kami.
                </p>
              </div>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Penyelesaian Sengketa</h2>
            <div className="bg-gradient-to-r from-green-50 to-amber-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Prosedur</h3>
              <ol className="list-decimal list-inside text-gray-600 space-y-3">
                <li>Negosiasi damai antara kedua belah pihak</li>
                <li>Mediasi melalui pihak ketiga yang netral</li>
                <li>Arbitrase sesuai dengan hukum Indonesia</li>
                <li>Pengadilan Negeri Jakarta Selatan sebagai yurisdiksi terakhir</li>
              </ol>
              <p className="text-gray-600 mt-4">
                Semua sengketa akan diselesaikan sesuai dengan hukum yang berlaku di Republik Indonesia.
              </p>
            </div>
          </div>

          {/* Force Majeure */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Force Majeure</h2>
            <div className="bg-yellow-50 p-6 rounded-xl">
              <p className="text-gray-600">
                <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> tidak bertanggung jawab atas kegagalan 
                atau keterlambatan dalam melaksanakan kewajiban jika disebabkan oleh kejadian di luar kendali kami, 
                termasuk namun tidak terbatas pada: bencana alam, perang, kerusuhan, pemogokan, atau perubahan regulasi pemerintah.
              </p>
            </div>
          </div>

          {/* Amendments */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Perubahan Syarat dan Ketentuan</h2>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-600">
                Kami berhak untuk mengubah syarat dan ketentuan ini dari waktu ke waktu. 
                Perubahan akan efektif segera setelah diposting di website. 
                Penggunaan berkelanjutan dari layanan kami constitutes acceptance dari perubahan tersebut.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h2>
            <div className="bg-gradient-to-br from-green-50 to-amber-50 p-8 rounded-xl">
              <p className="text-gray-600 mb-6">
                Untuk pertanyaan mengenai Syarat dan Ketentuan ini, silakan hubungi:
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">GNV</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">PT GLOBAL NASIONAL VENTURA</h3>
                    <p className="text-gray-600">Perdagangan Besar Beras</p>
                  </div>
                </div>
                
                <div className="ml-16 space-y-2">
                  <p className="text-gray-600">
                    <strong>Alamat:</strong> GEDUNG OFFICE EIGHTYEIGHT KASABLANKA, JL. CASABLANCA KAV. 88, 
                    Desa/Kelurahan Menteng Dalam, Kec. Tebet, Kota Adm. Jakarta Selatan, Provinsi DKI Jakarta
                  </p>
                  <p className="text-gray-600">
                    <strong>Email:</strong> legal@ptglobalnasionalventura.com
                  </p>
                  <p className="text-gray-600">
                    <strong>Telepon:</strong> 085285704297
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-8 text-center">
            <p className="text-gray-500 text-sm">
              Syarat dan Ketentuan ini berlaku untuk semua layanan dan website yang disediakan oleh 
              <span className="font-semibold text-green-700"> PT GLOBAL NASIONAL VENTURA</span>
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Dengan menggunakan layanan kami, Anda mengakui telah membaca, memahami, dan menyetujui syarat dan ketentuan ini.
            </p>
            <Link
              href="/"
              className="inline-flex items-center mt-4 text-green-600 hover:text-green-700 transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}