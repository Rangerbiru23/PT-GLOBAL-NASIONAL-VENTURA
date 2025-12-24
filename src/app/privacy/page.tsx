'use client'

import { ArrowLeft, Shield, Eye, Lock, User, Database } from 'lucide-react'
import Link from 'next/link'

export default function Privacy() {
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
              <Shield className="text-green-600" size={40} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi <span className="text-green-700">PT GLOBAL NASIONAL VENTURA</span>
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
                Di <span className="font-semibold text-green-700">PT GLOBAL NASIONAL VENTURA</span>, kami berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. 
                Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda 
                ketika Anda menggunakan layanan kami atau mengunjungi website kami.
              </p>
              <p>
                Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini. 
                Kami mendorong Anda untuk membaca kebijakan ini dengan seksama untuk memahami bagaimana kami menangani informasi Anda.
              </p>
            </div>
          </div>

          {/* Information Collection */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Database className="text-green-600 mr-3" size={28} />
              Informasi yang Kami Kumpulkan
            </h2>
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Informasi Pribadi</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Nama lengkap</li>
                  <li>Alamat email</li>
                  <li>Nomor telepon</li>
                  <li>Alamat perusahaan atau rumah</li>
                  <li>Informasi perusahaan (jika berlaku)</li>
                </ul>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Informasi Teknis</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Alamat IP</li>
                  <li>Jenis browser</li>
                  <li>Informasi perangkat</li>
                  <li>Data penggunaan website</li>
                  <li>Cookies dan teknologi serupa</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Usage of Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Eye className="text-green-600 mr-3" size={28} />
              Penggunaan Informasi
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Kami menggunakan informasi yang kami kumpulkan untuk tujuan berikut:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Layanan Pelanggan</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Merespons pertanyaan Anda</li>
                    <li>• Memproses permintaan layanan</li>
                    <li>• Memberikan dukungan teknis</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Pengembangan Bisnis</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Meningkatkan layanan kami</li>
                    <li>• Analisis pasar dan tren</li>
                    <li>• Pengembangan produk baru</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Komunikasi</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Mengirim informasi produk</li>
                    <li>• Newsletter dan update</li>
                    <li>• Notifikasi penting</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Kepatuhan Hukum</h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• Memenuhi kewajiban hukum</li>
                    <li>• Melindungi hak-hak kami</li>
                    <li>• Mencegah aktivitas ilegal</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Data Protection */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Lock className="text-green-600 mr-3" size={28} />
              Perlindungan Data
            </h2>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-amber-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Keamanan Informasi</h3>
                <p className="text-gray-600 mb-4">
                  <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> mengimplementasikan berbagai langkah keamanan 
                  untuk melindungi informasi pribadi Anda:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Enkripsi data selama transmisi dan penyimpanan</li>
                  <li>Akses terbatas ke informasi pribadi</li>
                  <li>Firewall dan sistem keamanan yang canggih</li>
                  <li>Audit keamanan berkala</li>
                  <li>Pelatihan staf tentang keamanan data</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Retensi Data</h3>
                <p className="text-gray-600">
                  Kami hanya menyimpan informasi pribadi Anda selama diperlukan untuk tujuan pengumpulan atau 
                  sebagaimana diwajibkan oleh hukum. Setelah periode retensi berakhir, kami akan menghapus 
                  atau menganonimkan data Anda dengan aman.
                </p>
              </div>
            </div>
          </div>

          {/* User Rights */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <User className="text-green-600 mr-3" size={28} />
              Hak Anda sebagai Pengguna
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Sebagai pengguna layanan kami, Anda memiliki hak-hak berikut terkait data pribadi Anda:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Hak Akses</h4>
                  <p className="text-gray-600 text-sm">Mengakses dan mengetahui data pribadi yang kami simpan</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Hak Koreksi</h4>
                  <p className="text-gray-600 text-sm">Memperbaiki data pribadi yang tidak akurat</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Hak Penghapusan</h4>
                  <p className="text-gray-600 text-sm">Meminta penghapusan data pribadi Anda</p>
                </div>
                
                <div className="border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Hak Pembatasan</h4>
                  <p className="text-gray-600 text-sm">Membatasi pengolahan data pribadi Anda</p>
                </div>
              </div>
            </div>
          </div>

          {/* Third Party Sharing */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pembagian dengan Pihak Ketiga</h2>
            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl">
              <p className="text-gray-600 mb-4">
                Kami tidak menjual, memperdagangkan, atau mentransfer informasi pribadi Anda kepada pihak ketiga 
                tanpa persetujuan Anda, kecuali dalam keadaan berikut:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Penyedia layanan yang membantu operasional bisnis kami</li>
                <li>Partner bisnis terpercaya dengan persetujuan Anda</li>
                <li>Otoritas hukum atau pemerintah sesuai ketentuan yang berlaku</li>
                <li>Untuk melindungi hak, properti, atau keselamatan kami atau pihak lain</li>
              </ul>
            </div>
          </div>

          {/* Cookies */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Kebijakan Cookies</h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies adalah file kecil 
                yang disimpan di browser Anda. Kami menggunakan:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Cookies Esensial</h4>
                  <p className="text-gray-600 text-sm">Diperlukan untuk fungsi dasar website</p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Cookies Analitik</h4>
                  <p className="text-gray-600 text-sm">Membantu kami memahami penggunaan website</p>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Cookies Pemasaran</h4>
                  <p className="text-gray-600 text-sm">Digunakan untuk iklan yang relevan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Changes to Policy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Perubahan Kebijakan</h2>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-gray-600">
                <span className="font-semibold">PT GLOBAL NASIONAL VENTURA</span> dapat memperbarui kebijakan privasi ini dari waktu ke waktu. 
                Setiap perubahan akan diposting di halaman ini dengan tanggal "Terakhir diperbarui" yang baru. 
                Kami akan memberitahu Anda tentang perubahan signifikan melalui email atau notifikasi di website kami.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Kami</h2>
            <div className="bg-gradient-to-br from-green-50 to-amber-50 p-8 rounded-xl">
              <p className="text-gray-600 mb-6">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak-hak Anda, 
                silakan hubungi kami:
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
                    <strong>Email:</strong> privacy@ptglobalnasionalventura.com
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
              Kebijakan Privasi ini berlaku untuk semua layanan dan website yang disediakan oleh 
              <span className="font-semibold text-green-700"> PT GLOBAL NASIONAL VENTURA</span>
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