export default function Iletisim() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">İletişim</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">İletişim Bilgileri</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="text-blue-600 mr-3 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Adres</h3>
                  <p className="text-gray-600">
                    129/11 Sokak No:43<br />
                    4. Sanayi Sitesi<br />
                    35050 Bornova/İZMİR
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="text-blue-600 mr-3 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Telefon</h3>
                  <p className="text-gray-600">
                    Tel: <a href="tel:02323755641" className="hover:text-blue-600">0.232.375 56 41</a><br />
                    GSM: <a href="tel:05324652776" className="hover:text-blue-600">0.532.465 27 76</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="text-blue-600 mr-3 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">E-posta</h3>
                  <p className="text-gray-600">
                    <a href="mailto:filizlerotogaz@hotmail.com" className="hover:text-blue-600">
                      filizlerotogaz@hotmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Çalışma Saatleri</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-800">Pazartesi - Cuma</span>
                  <span className="text-gray-600">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-800">Cumartesi</span>
                  <span className="text-gray-600">08:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-800">Pazar</span>
                  <span className="text-gray-600">Kapalı</span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-2">Randevu için</h3>
              <p className="text-gray-700 text-sm mb-4">
                Lütfen önceden telefon ile randevu alınız. Böylece size daha iyi hizmet verebiliriz.
              </p>
              <a
                href="tel:02323755641"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Hemen Ara
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Harita */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Konumumuz</h2>
        <div className="w-full h-96 rounded-lg overflow-hidden">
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
        <p className="text-sm text-gray-500 mt-4">
          <strong>Adres:</strong> 129/11 Sokak, Sanayi Sitesi No:43 4, 35050 Bornova/İzmir
        </p>
        <p className="text-xs text-gray-400 mt-2">
          <a
            href="https://maps.app.goo.gl/2MrgJdZrdKx3mZie8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Google Maps'te tam ekran görüntüle
          </a>
        </p>
      </div>
    </div>
  );
}

