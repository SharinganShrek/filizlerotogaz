import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative text-white py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/filizlerotogaz.png)',
        }}
      >
        {/* Çok hafif mavi overlay filtre */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-blue-800/20"></div>
        
        {/* İçerik */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              FİLİZLER OTOGAZ
            </h1>
            <p className="text-xl md:text-2xl mb-2">LPG Dönüşüm Merkezi</p>
            <p className="text-lg mb-8">(Sebahattin FİLİZ)</p>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              1989'dan beri İzmir'de LPG dönüşümü ve LPG tadilat konusunda 
              güvenilir hizmet sunuyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                İletişime Geçin
              </Link>
              <Link
                href="/hakkimizda"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Hakkımızda
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Neden Filizler Otogaz?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold mb-3">TSE Belgeli</h3>
              <p className="text-gray-600">
                TSE Hizmet Yeri Yeterlilik Belgesi (HYYB), SMM ve Mühendis Yetki Belgesi'ne sahip, 
                yasal ve nizami kurallar çerçevesinde hizmet veriyoruz.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-semibold mb-3">Sertifikalı Ustalar</h3>
              <p className="text-gray-600">
                Distribütör firmalarda eğitim almış, sertifikalı montaj ustalarımız ile 
                en kaliteli montajı yapıyoruz.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="text-4xl mb-4">💯</div>
              <h3 className="text-xl font-semibold mb-3">%100 Müşteri Memnuniyeti</h3>
              <p className="text-gray-600">
                "Bir müşteri, bin müşteridir" sözü ile hareket ederek 
                %100 müşteri memnuniyetini sağlamak en büyük hedefimizdir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Hizmetlerimiz
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/lpg-nedir" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">LPG Dönüşümü</h3>
              <p className="text-gray-600 text-sm">
                Tüm araçlara profesyonel LPG dönüşüm hizmeti
              </p>
            </Link>
            <Link href="/sirali-sistem" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">Sıralı Sistem</h3>
              <p className="text-gray-600 text-sm">
                Modern araçlar için sıralı LPG sistemleri
              </p>
            </Link>
            <Link href="/guvenlik" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">Güvenlik</h3>
              <p className="text-gray-600 text-sm">
                Güvenli ve sağlıklı montaj garantisi
              </p>
            </Link>
            <Link href="/montajlar" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold mb-2 text-blue-600">Montaj Galerisi</h3>
              <p className="text-gray-600 text-sm">
                Yaptığımız montajlardan örnekler
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Bayiliklerimiz
          </h2>
          <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center p-6 bg-gray-50 rounded-lg flex items-center justify-center">
              <Image
                src="/atiker-vector-logo.png"
                alt="Atiker Otogaz Sistemleri"
                width={200}
                height={100}
                className="object-contain"
              />
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg flex items-center justify-center">
              <Image
                src="/prins-logo-n.webp"
                alt="Prins Otogaz Sistemleri"
                width={200}
                height={100}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            GELİN LPG UYGULAMASININ NASIL SANATA DÖNÜŞTÜĞÜNÜ GÖZLEMLEYİN
          </h2>
          <p className="text-xl mb-8">
            GÜVENİLİR, SAĞLIKLI MONTAJ İÇİN LÜTFEN PROFESYONELLERLE ÇALIŞIN
          </p>
          <Link
            href="/iletisim"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Hemen İletişime Geçin
          </Link>
        </div>
      </section>
    </div>
  );
}
