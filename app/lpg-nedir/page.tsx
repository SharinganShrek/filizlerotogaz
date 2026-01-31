export default function LpgNedir() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">LPG Nedir?</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6 leading-relaxed">
            Yaygın olarak "tüpgaz" adıyla bilinen <strong>LPG (sıvılaştırılmış petrol gazı)</strong> ülkemizde 
            ısıtma, ısınma, aydınlatma ve motorlu araçlarda kullanılan yaygın bir enerji kaynağıdır. LPG renksiz 
            ve kokusuz bir gazdır. Ancak oluşabilecek bir sızıntının hemen anlaşılabilmesi için rafinerilerde 
            özellikle kokulandırılmıştır. Ham petrolün, rafinerilerde arıtılması ile veya doğalgazdan elde edilir. 
            Gazın bileşimi %70 bütan (C4 H10), %30 propan (C3 H8)'dir. Havadan ağır yanıcı bir gazdır. LPG havadan 
            ağır olduğu için kaçak durumunda su gibi akar ve en derin yerde birikir.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">LPG'nin Tarihçesi</h2>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6 leading-relaxed">
            İlk olarak A.B.D. San Diago Gas-Electric Company tarafından denenen LPG benzine alternatif bir yakıt 
            olarak kullanılmaya başlanmış ve tüm dünyada kullanımı çok hızlı bir şekilde yayılmıştır. 1975 yılında 
            Rusya'da LPG ile çalışan ilk araç piyasaya çıkarılmıştır. Halen A.B.D ve Avrupa ülkelerinde kullanımı 
            teşvik edilen ve benzinin alternatifi bir yakıttır. Başta A.B.D, HOLLANDA, İTALYA, JAPONYA, FRANSA, 
            BELÇİKA olmak üzere birçok gelişmiş ülkede milyonlarca araç LPG OTOGAZ sistemine sahiptir.
          </p>

          <p className="text-gray-700 mb-6 leading-relaxed">
            Dünyada 1940'lı yıllarda otomobillerde kullanılmaya başlanan LPG 30'u aşkın ülkede 4 milyondan fazla 
            araç sahibi tarafından tercih edilmekte ve bu ülkelerde 22.000'den fazla dolum istasyonu hizmet vermektedir. 
            Sadece İtalya'daki LPG'li araç sayısı 1 milyonun üzerindedir. Avrupa'da son model çok lüks arabalarda bile 
            artık gaz sistemi fabrika çıkışı takılmaktadır. Türkiye'de LPG'li otomobil kullanımı 1995 yılında T.C. 
            Sanayi Bakanlığı tarafından belirlenen yönetmeliklere uymak şartıyla serbest bırakılmıştır.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">LPG Sisteminin Çalışma Prensibi</h2>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6 leading-relaxed">
            Otogaz (LPG) istasyonlarından sıvı haldeki LPG, dolum ağzı vasıtasıyla aracın bagajındaki LPG tanklarına 
            doldurulur. LPG tankı üzerindeki şamandıra vasıtasıyla bakır borudan aracın motor bölümündeki gaz valfine 
            ve oradan da basınç regülatörüne iletilir. Regülatör tarafından sıvı halden gaz haline çevrilen LPG buradan 
            mikser vasıtasıyla aracın karbüratör kısmına aktarılır ve yanma gerçekleşir.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 mt-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">LPG Sistem Bileşenleri:</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-blue-600 mr-3 font-bold">→</span>
              <span><strong>LPG Tankı:</strong> Bagajda yer alan, sıvı LPG'yi depolayan tank</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3 font-bold">→</span>
              <span><strong>Şamandıra:</strong> Tank seviyesini ve güvenlik kontrollerini sağlayan ünite</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3 font-bold">→</span>
              <span><strong>Gaz Valfi:</strong> Motor bölümünde yer alan güvenlik valfi</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3 font-bold">→</span>
              <span><strong>Regülatör:</strong> Sıvı LPG'yi gaz haline çeviren basınç regülatörü</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3 font-bold">→</span>
              <span><strong>Mikser:</strong> Gaz ve hava karışımını sağlayan ünite</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}



