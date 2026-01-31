import Image from 'next/image';

export default function Hakkimizda() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">HAKKIMIZDA</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6 leading-relaxed">
            <strong>Filizler Otogaz</strong> Dönüşüm Merkezi İzmir 4.Sanayi Sitesi'nde LPG dönüşümü ve LPG tadilat konusunda 
            1989 yılından bu yana hizmet vermektedir. Servisimiz, TSE Hizmet Yeri Yeterlilik Belgesi (HYYB), 
            Makine Mühendisleri odasından alınan SMM ve Mühendis Yetki Belgesi'ne sahip olup, yasal ve nizami 
            kurallar çerçevesinde lpg dönüşümü yapmaktadır.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Otogaz dönüşüm sistemlerinde en kaliteli ürünü en uygun fiyata sunmak ana ilkemizdir. Bizim için 
            en büyük reklam memnun kalan müşteridir. "Bir müşteri, bin müşteridir" sözü ile hareket ederek 
            %100 müşteri memnuniyetini sağlamak en büyük hedefimizdir.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Servisimize LPG dönüşümü için gelen araçlar öncelikle test edilir. Araç ile ilgili sorun ve 
            sıkıntılar varsa tespit edilerek çözümü yapılır. Buradaki amaç araçtaki sorunu başından görüp 
            müdahale etmek ve sorunsuz kullanım sağlamaktır. Montaj ustalarımız distribütör firmalarda eğitim 
            almış, sertifikalı ve en kaliteli montajı yapabilecek beceriye sahiptir. Montajını yaptığımız tüm 
            ürünler garantili ve Türkiye genelinde servis ağları mevcuttur.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Yapılan LPG dönüşümü sonrası aracınızda hissedilir en ufak performans kaybı yaşamadan en yüksek 
            tasarrufu elde edersiniz. Montaj sonrası servis konusunda en hızlı ve garantili bir şekilde sorunu 
            çözümleyecek bilgi ve ekipmana sahip olan firmamız periyodik bakım ve kontrollerde gereken hassasiyeti 
            göstermektedir.
          </p>

          <p className="text-gray-700 mb-8 leading-relaxed">
            LPG montajı ve LPG tadilatı konusunda hizmet veren Filizler Otogaz, güleryüzlü hizmet anlayışı, 
            kaliteli işçiliği ve uygun fiyatları ile İzmir bölgesi LPG sektörüne farklı bir bakış açısı kazanmıştır.
          </p>
        </div>
      </div>

      {/* Bayilikler */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Bayiliklerimiz</h2>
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

      {/* Vizyon ve Misyon */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-blue-50 rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Vizyonumuz</h2>
          <p className="text-gray-700 leading-relaxed">
            Hizmet verdiğimiz tüm departmanlarda lider olmak. Sektörde yeniliklere ve gelişim ilkelerine 
            bağlı kalarak kalite ve müşteri odaklılığını ön planda tutmak, profesyonel anlayışla hizmet vermek.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Misyonumuz</h2>
          <p className="text-gray-700 leading-relaxed">
            Lpg sektöründe, günden güne daha bilinçli ve daha bilgili bir toplum olma yolunda ilerliyoruz. 
            Biz bu sektörde bilinçli müşterimize, araçları için gerekli ekipmanı en ileri teknoloji ve titiz 
            bir işçilikle, araçlarına zarar vermeden, montaj ve montaj sonrası hizmetlerini yenilikleri yakından 
            takip edip uygulamalarında yardımcı olmayı; sektörün en iyisi ve daima bir numara olmayı misyon edindik.
          </p>
        </div>
      </div>
    </div>
  );
}



