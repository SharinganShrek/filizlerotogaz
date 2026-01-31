export default function NedenLpg() {
  const advantages = [
    {
      title: "Ekonomik Avantaj",
      content: "Lpg benzine göre çok daha ucuz bir yakıttır: Benzine göre şehir içi trafiğinde %40-45, uzun yolda % 45-50 oranında daha ekonomiktir. Bu oranların doğruluğu için aracın benzin ve LPG ve bakımları düzenli yapılmalıdır."
    },
    {
      title: "Motor Ömrünü Uzatır",
      content: "LPG'li araçlarda silindirlere gönderilen gazın yanmasından sonra motorda asit ve karbon bırakmadığından aracın motor yağını eritmez, kalitesini bozmaz. Motor yağının azalması yada kirlenmesi silindirlerdeki aşınmayı hızlandırdığından LPG'li araçlarda temiz kalan motor yağı araç silindir ve gömleklerinin zarar görmesini engeller."
    },
    {
      title: "Düşük Yağ Sarfiyatı",
      content: "Benzinli araçlarda motor yağı takriben 5.000-6.000 km'de bir değişirken LPG'li araçlarda 8.000-10.000 km'ye çıkmaktadır."
    },
    {
      title: "Yüksek Oktan Değeri",
      content: "Yüksek oktan numarası motorun yüksek sıkıştırma oranları ile herhangi bir vuruntu olmadan çalışabilmesinde faydalıdır. Böylece bir motordan daha yüksek bir güç, dolayısıyla yakıt ekonomisi sağlanır. LPG 'nin oktan sayısı benzinden yüksek olduğundan, motorlarda daha yüksek kompresyon oranı ile kullanılabilir."
    },
    {
      title: "Kolay Buharlaşma",
      content: "LPG benzine nazaran daha düşük sıcaklıklarda buharlaştığı için havayla kolayca karışır. Böylece kurum oluşturmayan tam yanma sağlanır. LPG yüksek termodinamik özelliklere sahip olduğundan daha kolay ve iyi yanma sağlar."
    },
    {
      title: "Kapalı Yakıt Sistemi",
      content: "Tamamen kapalı yakıt sistemi akıtma ve buharlaşma kaybını ortadan kaldırır. LPG gaz olduğundan hava /gaz karışım oranı uygun olduğundan (hava ile iyi karıştığından) tam olarak yanar. Dolayısıyla yanma verimi yüksektir. Bu da egzostun kötü koku yaymasını engeller."
    },
    {
      title: "Buji Ömrünü Uzatır",
      content: "Yanma odalarında yada ateşleme bujilerinde tortu oluşmaz, zira LPG'nin farklı karışımlardaki kuvvetlendiricilere ihtiyacı bulunmamaktadır. Ateşleme bujileri, diğer yakıtlardan özellikle kurşunlu benzin kullanan araç motorlarındaki bujilere nazaran daha uzun ömürlüdür."
    },
    {
      title: "Karbüratör Masrafı Azalır",
      content: "LPG yakıtlı motorlardaki karbüratör birkaç hareketi, parça ve kirliliği engelleyecek havalandırmasız basit bir mekanizma olup, karbüratör servisi ve tamiri yok denecek kadar azdır."
    },
    {
      title: "Yakıt Pompası Gerekmez",
      content: "LPG kendinden tazyikli olduğu için, benzinli motorlarda olduğu gibi yakıt pompasına ihtiyaç yoktur. Bu durum tamirat veya değişimden doğacak masrafları da azaltır."
    },
    {
      title: "Temiz Yakıt",
      content: "LPG saf olduğundan karter yağını sulandırmaz ve motor yağının değiştirilme süresini uzatır. Motoru temiz tutar, karbon ve kurum oluşturmaz, dolayısıyla motorun ömrünü uzatır. Motor karterini yada motorun yanma odalarını kirletmez."
    },
    {
      title: "Doğa Dostu",
      content: "LPG, benzine oranla doğa dostu bir yakıttır. Kurşunlu ve kurşunsuz, eski ve yeni teknoloji tüm motorlara uyum sağlar. Yanma prosesi sonucu ortaya çıkan HC, CO ve NOX gibi zararlı atık maddeler benzine oranla daha azdır."
    },
    {
      title: "Az Bakım Gerektirir",
      content: "LPG sistemi komplike olmadığından ve çok sayıda parça içermediğinden sıklıkla bakım gerektirmez. Lpg Sisteminin bakım zamanı daha uzun olduğu için çok daha masrafsızdır. Tamir için harcanan parayı ve zamanı azaltır."
    },
    {
      title: "Çift Yakıt Sistemi",
      content: "LPG'li araçlar hem gaz ile hem benzinle çalışır. Aracın gazdan benzine benzinden gaza geçişi araç içinde monte edilen kontrol düğmesi ile mümkün olur ayrıca belirlenen devirde geçmesi de mümkündür."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Neden LPG?</h1>
        <p className="text-lg text-gray-700 mb-8">
          LPG kullanmanın birçok avantajı bulunmaktadır. İşte LPG tercih etmeniz için önemli nedenler:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {advantages.map((advantage, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold text-blue-600 mb-3">{advantage.title}</h3>
            <p className="text-gray-700 leading-relaxed">{advantage.content}</p>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 rounded-lg shadow-md p-8 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Performans Hakkında</h2>
        <p className="text-gray-700 leading-relaxed">
          LPG kullanan taşıtların benzin kullanan taşıtlara göre performanslarında çok fazla değişiklik olmaz. 
          Bu durum hacimsel olarak kalorifik değerinin benzine göre düşük olmasından kaynaklanır. İhmal edilebilir. 
          Bu dezavantajına karşılık sahip olduğu %10 oktan fazlalığı sayesinde motor vuruntusunu (detonasyon) 
          yapmaması önemli bir avantaj oluşturmaktadır.
        </p>
      </div>
    </div>
  );
}



