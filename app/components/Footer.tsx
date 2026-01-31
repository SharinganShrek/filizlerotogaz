import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">FİLİZLER OTOGAZ</h3>
            <p className="text-gray-400 text-sm">
              LPG Dönüşüm Merkezi
              <br />
              (Sebahattin FİLİZ)
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">İletişim</h4>
            <div className="text-gray-400 text-sm space-y-2">
              <p>
                129/11 Sokak No:43<br />
                4. Sanayi Sitesi<br />
                Bornova/İZMİR
              </p>
              <p>
                <a href="mailto:filizlerotogaz@hotmail.com" className="hover:text-white">
                  filizlerotogaz@hotmail.com
                </a>
              </p>
              <p>
                Tel: 0.232.375 56 41<br />
                GSM: 0.532.465 27 76
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>
                <Link href="/hakkimizda" className="hover:text-white">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/guvenlik" className="hover:text-white">
                  Güvenlik
                </Link>
              </li>
              <li>
                <Link href="/montajlar" className="hover:text-white">
                  Montajlar
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-white">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Konumumuz</h4>
            <div className="w-full h-48 rounded-lg overflow-hidden">
            <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1865.1918201454152!2d27.249418434819496!3d38.46330796044736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b97d7f33f973cf%3A0x3715ce06a7844d2e!2sFilizler%20Otogaz!5e1!3m2!1str!2str!4v1769788829573!5m2!1str!2str" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade" 
            title="Filizler Otogaz Konum"
          ></iframe>
            </div>
            <a
              href="https://maps.app.goo.gl/2MrgJdZrdKx3mZie8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-white mt-2 inline-block"
            >
              Haritada aç →
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>1989-2024 © Filizler Otogaz - Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

