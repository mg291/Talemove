/* TALEMOVE prototype: shared sample data (all people, companies and schools are fictional) */
window.TM = window.TM || {};
TM.data = (() => {
  const FIELDS = {
    mech: { en: 'Mechatronics', id: 'Mekatronika', de: 'Mechatronik', smk: 'Teknik Mekatronika' },
    elec: { en: 'Electrical engineering', id: 'Teknik Elektro', de: 'Elektrotechnik', smk: 'Teknik Instalasi Tenaga Listrik' },
    mecheng: { en: 'Mechanical engineering', id: 'Teknik Mesin', de: 'Maschinenbau', smk: 'Teknik Pemesinan' },
    hosp: { en: 'Hospitality', id: 'Perhotelan', de: 'Gastgewerbe', smk: 'Perhotelan' }
  };

  const TYPES = {
    mechatroniker: { field: 'mech', years: 3.5,
      title: { de: 'Mechatroniker/in', en: 'Mechatronics Technician', id: 'Teknisi Mekatronika' },
      tasks: {
        de: ['Montage und Verdrahtung mechatronischer Systeme', 'Programmierung und Prüfung von Steuerungen (SPS)', 'Inbetriebnahme von Anlagen beim Kunden', 'Wartung und Fehlersuche an Maschinen'],
        en: ['Assembling and wiring mechatronic systems', 'Programming and testing controllers (PLC)', 'Commissioning machines at customer sites', 'Maintenance and troubleshooting'],
        id: ['Merakit dan memasang kabel sistem mekatronika', 'Memprogram dan menguji pengendali (PLC)', 'Commissioning mesin di lokasi pelanggan', 'Perawatan dan pencarian gangguan mesin'] } },
    elektroniker: { field: 'elec', years: 3.5,
      title: { de: 'Elektroniker/in für Betriebstechnik', en: 'Industrial Electronics Technician', id: 'Teknisi Elektronika Industri' },
      tasks: {
        de: ['Installation elektrischer Anlagen in der Produktion', 'Messen und Prüfen nach VDE-Vorschriften', 'Wartung von Schaltschränken und Antrieben', 'Fehlersuche und Reparatur im Schichtbetrieb'],
        en: ['Installing electrical systems in production', 'Measuring and testing to VDE safety standards', 'Maintaining control cabinets and drives', 'Fault finding and repair in shift operation'],
        id: ['Memasang instalasi listrik di area produksi', 'Mengukur dan menguji sesuai standar keselamatan VDE', 'Merawat panel kontrol dan sistem penggerak', 'Mencari dan memperbaiki gangguan dalam sistem shift'] } },
    industriemechaniker: { field: 'mecheng', years: 3.5,
      title: { de: 'Industriemechaniker/in', en: 'Industrial Mechanic', id: 'Mekanik Industri' },
      tasks: {
        de: ['Fertigen von Bauteilen an Dreh- und Fräsmaschinen', 'Montage von Baugruppen nach technischer Zeichnung', 'Instandhaltung von Produktionsanlagen', 'Qualitätsprüfung mit Messmitteln'],
        en: ['Making parts on lathes and milling machines', 'Assembling components from technical drawings', 'Maintaining production equipment', 'Quality checks with measuring tools'],
        id: ['Membuat komponen dengan mesin bubut dan frais', 'Merakit komponen berdasarkan gambar teknik', 'Merawat peralatan produksi', 'Pemeriksaan kualitas dengan alat ukur'] } },
    hotelfach: { field: 'hosp', years: 3,
      title: { de: 'Hotelfachmann/-frau', en: 'Hotel Management Assistant', id: 'Staf Perhotelan' },
      tasks: {
        de: ['Empfang und Betreuung der Gäste an der Rezeption', 'Service im Restaurant und an der Bar', 'Arbeit im Housekeeping und in der Reservierung', 'Organisation von Veranstaltungen'],
        en: ['Welcoming and looking after guests at reception', 'Serving in the restaurant and bar', 'Housekeeping and reservations', 'Organising events'],
        id: ['Menyambut dan melayani tamu di resepsionis', 'Pelayanan di restoran dan bar', 'Housekeeping dan reservasi', 'Mengatur acara'] } },
    koch: { field: 'hosp', years: 3,
      title: { de: 'Koch/Köchin', en: 'Chef', id: 'Juru Masak' },
      tasks: {
        de: ['Vorbereiten und Zubereiten von Speisen', 'Arbeiten nach Rezepturen und Hygieneregeln (HACCP)', 'Warenannahme und Lagerhaltung', 'Mitarbeit bei der Menüplanung'],
        en: ['Preparing and cooking dishes', 'Working to recipes and hygiene rules (HACCP)', 'Receiving goods and managing stock', 'Helping plan menus'],
        id: ['Menyiapkan dan memasak hidangan', 'Bekerja sesuai resep dan aturan kebersihan (HACCP)', 'Menerima barang dan mengelola stok', 'Membantu menyusun menu'] } }
  };

  const PERKS = {
    flat: { de: 'Möbliertes Zimmer wird gestellt', en: 'Furnished room provided', id: 'Kamar berperabot disediakan' },
    housing: { de: 'Hilfe bei der Wohnungssuche', en: 'Help finding a place to live', id: 'Bantuan mencari tempat tinggal' },
    course: { de: 'Bezahlter Deutschkurs bis B2', en: 'Paid German course up to B2', id: 'Kursus bahasa Jerman hingga B2 dibiayai' },
    mentor: { de: 'Persönliche Patin oder persönlicher Pate im Betrieb', en: 'Personal mentor at work', id: 'Mentor pribadi di tempat kerja' },
    flight: { de: 'Zuschuss zum Flugticket', en: 'Contribution to your flight', id: 'Subsidi tiket pesawat' },
    meals: { de: 'Verpflegung im Dienst', en: 'Meals during your shift', id: 'Makan selama jam kerja' },
    ticket: { de: 'Deutschlandticket bezahlt', en: 'Public transport ticket paid', id: 'Tiket transportasi umum dibayar' },
    takeover: { de: 'Gute Übernahmechancen', en: 'Good chance of a permanent job', id: 'Peluang besar diangkat karyawan tetap' }
  };

  const REGIONS = { north: { en: 'North', id: 'Utara', de: 'Nord' }, east: { en: 'East', id: 'Timur', de: 'Ost' }, central: { en: 'Central', id: 'Tengah', de: 'Mitte' }, south: { en: 'South', id: 'Selatan', de: 'Süd' }, west: { en: 'West', id: 'Barat', de: 'West' } };

  // company colour = logo tile colour
  const J = (id, type, company, short, city, state, region, lang, start, pay, staff, perks, contact, color, about) =>
    ({ id, type, field: TYPES[type].field, company, short, city, state, region, lang, start, pay, staff, perks, contact, color, about });
  const JOBS = [
    J('j1', 'mechatroniker', 'Brennecke Antriebstechnik GmbH', 'Brennecke', 'Heilbronn', 'Baden-Württemberg', 'south', 'B1', '2027-08', 1180, 240, ['flat', 'course', 'mentor', 'flight'], 'Thomas Brandt', '#13294B',
      { de: 'Familienunternehmen, das Getriebemotoren für Förderanlagen baut.', en: 'Family business building gear motors for conveyor systems.', id: 'Perusahaan keluarga yang membuat motor roda gigi untuk sistem konveyor.' }),
    J('j2', 'mechatroniker', 'Kessler Fördertechnik GmbH', 'Kessler', 'Bielefeld', 'Nordrhein-Westfalen', 'west', 'B1', '2027-08', 1150, 180, ['housing', 'course', 'ticket'], 'Sabine Kessler', '#2E6B5E',
      { de: 'Baut automatische Lagersysteme für Logistikzentren.', en: 'Builds automated storage systems for logistics centres.', id: 'Membangun sistem gudang otomatis untuk pusat logistik.' }),
    J('j3', 'mechatroniker', 'Sanders Automation GmbH', 'Sanders', 'Dresden', 'Sachsen', 'east', 'B2', '2027-09', 1120, 95, ['mentor', 'course', 'takeover'], 'Jens Sanders', '#7A4B9A',
      { de: 'Entwickelt Roboterzellen für die Lebensmittelindustrie.', en: 'Develops robot cells for the food industry.', id: 'Mengembangkan sel robot untuk industri makanan.' }),
    J('j4', 'elektroniker', 'Volkmann Elektro GmbH', 'Volkmann', 'Leipzig', 'Sachsen', 'east', 'B1', '2027-08', 1100, 320, ['flat', 'course', 'mentor'], 'Anja Volkmann', '#B5562E',
      { de: 'Industrieelektrik und Schaltschrankbau für Automobilzulieferer.', en: 'Industrial electrics and control cabinets for car suppliers.', id: 'Kelistrikan industri dan panel kontrol untuk pemasok otomotif.' }),
    J('j5', 'elektroniker', 'Nordlicht Elektrotechnik GmbH', 'Nordlicht', 'Kiel', 'Schleswig-Holstein', 'north', 'B1', '2027-08', 1090, 60, ['housing', 'ticket', 'takeover'], 'Lars Petersen', '#1F6F9F',
      { de: 'Elektrotechnik für Werften und Hafenanlagen.', en: 'Electrical engineering for shipyards and port facilities.', id: 'Teknik listrik untuk galangan kapal dan fasilitas pelabuhan.' }),
    J('j6', 'elektroniker', 'Weber Gebäudetechnik GmbH', 'Weber', 'Mainz', 'Rheinland-Pfalz', 'west', 'A2', '2027-09', 1060, 45, ['course', 'mentor', 'housing'], 'Markus Weber', '#5A6B2E',
      { de: 'Moderne Gebäudetechnik für Gewerbekunden. Deutschkurs bis B1 vor Beginn inklusive.', en: 'Modern building services for commercial clients. German course to B1 before you start included.', id: 'Teknik bangunan modern untuk klien komersial. Termasuk kursus bahasa Jerman hingga B1 sebelum mulai.' }),
    J('j7', 'industriemechaniker', 'Hartwig Präzisionsteile GmbH', 'Hartwig', 'Pforzheim', 'Baden-Württemberg', 'south', 'B1', '2027-08', 1170, 150, ['flat', 'course', 'flight'], 'Claudia Hartwig', '#8C2F39',
      { de: 'Präzisionsteile für Medizintechnik und Luftfahrt.', en: 'Precision parts for medical technology and aviation.', id: 'Komponen presisi untuk teknologi medis dan penerbangan.' }),
    J('j8', 'industriemechaniker', 'Seiler Maschinenbau GmbH', 'Seiler', 'Regensburg', 'Bayern', 'south', 'B1', '2027-09', 1190, 410, ['housing', 'course', 'mentor', 'takeover'], 'Florian Seiler', '#33507A',
      { de: 'Sondermaschinen für die Verpackungsindustrie.', en: 'Custom machines for the packaging industry.', id: 'Mesin khusus untuk industri pengemasan.' }),
    J('j9', 'industriemechaniker', 'Lindner & Söhne Metallbau', 'Lindner', 'Kassel', 'Hessen', 'central', 'A2', '2027-08', 1030, 38, ['flat', 'mentor'], 'Peter Lindner', '#6B4F2E',
      { de: 'Metallbau und Stahlkonstruktionen seit 1962.', en: 'Metalwork and steel structures since 1962.', id: 'Konstruksi logam dan baja sejak 1962.' }),
    J('j10', 'hotelfach', 'Hotel Uferlicht', 'Uferlicht', 'Konstanz', 'Baden-Württemberg', 'south', 'B1', '2027-08', 1000, 70, ['flat', 'meals', 'course'], 'Miriam Roth', '#2D7F8C',
      { de: '4-Sterne-Hotel direkt am Bodensee.', en: 'Four-star hotel right on Lake Constance.', id: 'Hotel bintang empat di tepi Danau Konstanz.' }),
    J('j11', 'koch', 'Gasthof Zur Lärche', 'Zur Lärche', 'Garmisch-Partenkirchen', 'Bayern', 'south', 'A2', '2027-09', 1020, 25, ['flat', 'meals', 'mentor'], 'Josef Huber', '#3F6B3A',
      { de: 'Traditionelle bayerische Küche mit regionalen Zutaten.', en: 'Traditional Bavarian cooking with regional produce.', id: 'Masakan tradisional Bavaria dengan bahan lokal.' }),
    J('j12', 'hotelfach', 'Hotel Lindengarten', 'Lindengarten', 'Erfurt', 'Thüringen', 'central', 'B1', '2027-08', 980, 55, ['housing', 'meals', 'ticket'], 'Katrin Böhme', '#9A6B1F',
      { de: 'Stadthotel mit Restaurant in der Altstadt.', en: 'City hotel with a restaurant in the old town.', id: 'Hotel kota dengan restoran di kota tua.' }),
    J('j13', 'koch', 'Landgasthof Heidelerche', 'Heidelerche', 'Celle', 'Niedersachsen', 'north', 'A2', '2027-08', 1000, 30, ['flat', 'meals', 'course'], 'Henrik Meyer', '#7D3C5A',
      { de: 'Landgasthof mit 40 Zimmern und Hochzeitssaal.', en: 'Country inn with 40 rooms and a wedding hall.', id: 'Penginapan pedesaan dengan 40 kamar dan aula pernikahan.' }),
    J('j14', 'hotelfach', 'Strandhotel Kiefernwind', 'Kiefernwind', 'Binz (Rügen)', 'Mecklenburg-Vorpommern', 'north', 'B1', '2027-08', 1010, 90, ['flat', 'meals', 'flight'], 'Svenja Krüger', '#2B5D8A',
      { de: 'Ferienhotel an der Ostsee mit Spa-Bereich.', en: 'Holiday hotel on the Baltic Sea with a spa.', id: 'Hotel liburan di tepi Laut Baltik dengan spa.' })
  ];

  const STUDENT = {
    id: 'putri', name: 'Putri Ayu Lestari', first: 'Putri', initials: 'PL', born: '2007-03-14', age: 19,
    email: 'putri.lestari@example.com', phone: '+62 812 5550 1942', town: 'Bandung, Jawa Barat',
    school: 'SMK Karya Teknik Bandung', code: 'KTB-2026', field: 'mech', grad: 'Juni 2026', grade: '86,4 / 100',
    internship: { co: 'PT Sinar Presisi Otomasi', place: 'Cikarang', months: 6 },
    skills: ['SPS / PLC', 'Pneumatik', 'Elektrische Messtechnik', 'Schweißen (Grundlagen)'],
    german: 'B1', english: 'B1',
    certs: [
      { key: 'a2', name: 'Goethe-Zertifikat A2', level: 'A2', year: 2025, state: 'verified' },
      { key: 'b1', name: 'telc Deutsch B1', level: 'B1', year: 2026, state: 'review' }
    ]
  };

  // the profile check items; state comes from the store
  const CHECKS = ['personal', 'smk', 'schooldocs', 'langcert', 'passport', 'cv'];

  const JOURNEY = [
    { key: 'c1', owner: 'you', t: { en: 'Sign the apprenticeship contract', id: 'Tanda tangani kontrak Ausbildung', de: 'Ausbildungsvertrag unterschreiben' },
      d: { en: 'Read it with your SMK teacher or the TALEMOVE partner before you sign. It states your pay, working hours and holidays.', id: 'Baca bersama guru SMK atau mitra TALEMOVE sebelum tanda tangan. Kontrak berisi gaji, jam kerja, dan cuti.', de: 'Lies ihn vor der Unterschrift mit deiner SMK-Lehrkraft oder dem TALEMOVE-Partner. Er regelt Vergütung, Arbeitszeit und Urlaub.' } },
    { key: 'c2', owner: 'co', t: { en: 'Contract registered with the chamber', id: 'Kontrak didaftarkan ke kamar dagang', de: 'Vertrag bei der Kammer eingetragen' },
      d: { en: 'Your company registers the contract with the IHK or HWK.', id: 'Perusahaan mendaftarkan kontrak ke IHK atau HWK.', de: 'Dein Betrieb trägt den Vertrag bei der IHK oder HWK ein.' } },
    { key: 'c3', owner: 'tm', t: { en: 'Approval from the Federal Employment Agency', id: 'Persetujuan Badan Ketenagakerjaan Federal', de: 'Zustimmung der Bundesagentur für Arbeit' },
      d: { en: 'The agency checks pay and working conditions. Your company and the TALEMOVE partner apply for it.', id: 'Badan ini memeriksa gaji dan kondisi kerja. Perusahaan dan mitra TALEMOVE yang mengajukannya.', de: 'Die Agentur prüft Vergütung und Arbeitsbedingungen. Betrieb und TALEMOVE-Partner beantragen sie.' } },
    { key: 'c4', owner: 'you', guide: 'a_visa', t: { en: 'Book your visa appointment', id: 'Pesan jadwal visa', de: 'Visumstermin buchen' },
      d: { en: 'Book early at the German Embassy in Jakarta. Waiting times can be several weeks.', id: 'Pesan lebih awal di Kedutaan Besar Jerman di Jakarta. Waktu tunggu bisa beberapa minggu.', de: 'Buche früh bei der Deutschen Botschaft in Jakarta. Die Wartezeit kann mehrere Wochen betragen.' } },
    { key: 'c5', owner: 'you', guide: 'a_visa', t: { en: 'Visa interview and documents', id: 'Wawancara dan dokumen visa', de: 'Visumsgespräch und Unterlagen' },
      d: { en: 'Bring your passport, contract, B1 certificate, the agency approval and proof of health insurance.', id: 'Bawa paspor, kontrak, sertifikat B1, persetujuan badan ketenagakerjaan, dan bukti asuransi kesehatan.', de: 'Mitbringen: Reisepass, Vertrag, B1-Zertifikat, Zustimmung der Agentur und Nachweis der Krankenversicherung.' } },
    { key: 'c6', owner: 'tm', t: { en: 'Travel health insurance', id: 'Asuransi kesehatan perjalanan', de: 'Reisekrankenversicherung' },
      d: { en: 'Covers you until your German health insurance starts on your first working day.', id: 'Melindungimu sampai asuransi kesehatan Jerman aktif di hari pertama kerja.', de: 'Schützt dich, bis deine deutsche Krankenversicherung am ersten Arbeitstag beginnt.' } },
    { key: 'c7', owner: 'co', t: { en: 'Flight and pick-up', id: 'Penerbangan dan penjemputan', de: 'Flug und Abholung' },
      d: { en: 'Arrive one to two weeks before you start. Your company picks you up or explains the way.', id: 'Tiba satu sampai dua minggu sebelum mulai. Perusahaan menjemputmu atau menjelaskan rutenya.', de: 'Reise ein bis zwei Wochen vor Beginn an. Dein Betrieb holt dich ab oder erklärt dir den Weg.' } },
    { key: 'c8', owner: 'you', guide: 'a_life', t: { en: 'Register your address', id: 'Daftarkan alamatmu', de: 'Wohnsitz anmelden' },
      d: { en: 'Within 14 days at the local citizens’ office (Bürgeramt). Then apply for your residence permit.', id: 'Dalam 14 hari di kantor warga setempat (Bürgeramt). Lalu ajukan izin tinggal.', de: 'Innerhalb von 14 Tagen beim Bürgeramt. Danach den Aufenthaltstitel beantragen.' } },
    { key: 'c9', owner: 'you', t: { en: 'First day at work and vocational school', id: 'Hari pertama kerja dan sekolah kejuruan', de: 'Erster Tag im Betrieb und in der Berufsschule' },
      d: { en: 'Your apprenticeship starts. Most days you are at the company, some at the Berufsschule.', id: 'Ausbildung-mu dimulai. Sebagian besar hari di perusahaan, sebagian di Berufsschule.', de: 'Deine Ausbildung beginnt. Die meisten Tage bist du im Betrieb, einige in der Berufsschule.' } }
  ];

  // [term, article, en, id]
  const GLOSSARY = {
    mech: [['Schaltplan', 'der', 'wiring diagram', 'diagram rangkaian'], ['Steuerung', 'die', 'control system', 'sistem kendali'], ['Sensor', 'der', 'sensor', 'sensor'], ['Antrieb', 'der', 'drive', 'penggerak'], ['Wartung', 'die', 'maintenance', 'perawatan'], ['Störung', 'die', 'fault', 'gangguan'], ['Drehmoment', 'das', 'torque', 'torsi'], ['Druckluft', 'die', 'compressed air', 'udara bertekanan'], ['SPS', 'die', 'PLC', 'PLC'], ['Inbetriebnahme', 'die', 'commissioning', 'pengoperasian awal']],
    elec: [['Spannung', 'die', 'voltage', 'tegangan'], ['Strom', 'der', 'current', 'arus listrik'], ['Widerstand', 'der', 'resistance', 'hambatan'], ['Leitung', 'die', 'cable, line', 'kabel, saluran'], ['Schutzleiter', 'der', 'protective earth', 'kabel pembumian'], ['Sicherungsautomat', 'der', 'circuit breaker', 'pemutus sirkuit (MCB)'], ['Erdung', 'die', 'grounding', 'pembumian'], ['Verteiler', 'der', 'distribution board', 'panel distribusi'], ['messen', '', 'to measure', 'mengukur'], ['Isolierung', 'die', 'insulation', 'isolasi']],
    mecheng: [['Drehmaschine', 'die', 'lathe', 'mesin bubut'], ['Fräsmaschine', 'die', 'milling machine', 'mesin frais'], ['Werkstück', 'das', 'workpiece', 'benda kerja'], ['technische Zeichnung', 'die', 'technical drawing', 'gambar teknik'], ['Toleranz', 'die', 'tolerance', 'toleransi'], ['Messschieber', 'der', 'caliper', 'jangka sorong'], ['bohren', '', 'to drill', 'mengebor'], ['Gewinde', 'das', 'thread', 'ulir'], ['schweißen', '', 'to weld', 'mengelas'], ['Schutzbrille', 'die', 'safety goggles', 'kacamata pelindung']],
    hosp: [['Gast', 'der', 'guest', 'tamu'], ['Rezeption', 'die', 'reception', 'resepsionis'], ['Reservierung', 'die', 'reservation', 'reservasi'], ['Zimmer', 'das', 'room', 'kamar'], ['Rechnung', 'die', 'bill', 'tagihan'], ['Spätschicht', 'die', 'late shift', 'shift sore'], ['Küche', 'die', 'kitchen', 'dapur'], ['Gericht', 'das', 'dish', 'hidangan'], ['Allergie', 'die', 'allergy', 'alergi'], ['Trinkgeld', 'das', 'tip', 'uang tip']]
  };

  const CATS = ['visa', 'life', 'work', 'german'];
  // full articles: sections [heading, text]
  const ARTICLES = [
    { id: 'a_visa', cat: 'visa', min: 4, full: true,
      t: { en: 'The apprenticeship visa in 6 steps', id: 'Visa Ausbildung dalam 6 langkah', de: 'Das Ausbildungsvisum in 6 Schritten' },
      lead: { en: 'For a dual apprenticeship in Germany you need a national visa for vocational training (section 16a of the Residence Act).', id: 'Untuk Ausbildung di Jerman kamu membutuhkan visa nasional untuk pelatihan kejuruan (pasal 16a Undang-Undang Izin Tinggal).', de: 'Für eine duale Ausbildung in Deutschland brauchst du ein nationales Visum zur Berufsausbildung (§ 16a Aufenthaltsgesetz).' },
      s: {
        en: [['1. Contract', 'Find a company and sign the apprenticeship contract. The company registers it with the chamber (IHK or HWK).'], ['2. German', 'Most companies and the embassy expect level B1. Bring a certificate from Goethe, telc, ÖSD or ECL.'], ['3. Approval', 'The Federal Employment Agency checks pay and working conditions. Your company or the TALEMOVE partner starts this.'], ['4. Money', 'Your training pay must cover your living costs. If it is too low, you may need extra proof, for example a blocked account.'], ['5. Appointment', 'Book your appointment at the German Embassy in Jakarta early. Waiting times can be several weeks.'], ['6. Arrival', 'Register your address within 14 days and apply for your residence permit at the immigration office (Ausländerbehörde).']],
        id: [['1. Kontrak', 'Temukan perusahaan dan tanda tangani kontrak Ausbildung. Perusahaan mendaftarkannya ke kamar dagang (IHK atau HWK).'], ['2. Bahasa Jerman', 'Sebagian besar perusahaan dan kedutaan mengharapkan level B1. Bawa sertifikat dari Goethe, telc, ÖSD, atau ECL.'], ['3. Persetujuan', 'Badan Ketenagakerjaan Federal memeriksa gaji dan kondisi kerja. Perusahaan atau mitra TALEMOVE yang memulai proses ini.'], ['4. Biaya hidup', 'Gaji pelatihanmu harus cukup untuk biaya hidup. Jika terlalu rendah, kamu mungkin perlu bukti tambahan, misalnya rekening blokir.'], ['5. Jadwal', 'Pesan jadwal di Kedutaan Besar Jerman di Jakarta sejak awal. Waktu tunggu bisa beberapa minggu.'], ['6. Kedatangan', 'Daftarkan alamatmu dalam 14 hari dan ajukan izin tinggal di kantor imigrasi (Ausländerbehörde).']],
        de: [['1. Vertrag', 'Finde einen Betrieb und unterschreibe den Ausbildungsvertrag. Der Betrieb trägt ihn bei der Kammer (IHK oder HWK) ein.'], ['2. Deutsch', 'Die meisten Betriebe und die Botschaft erwarten B1. Bring ein Zertifikat von Goethe, telc, ÖSD oder ECL mit.'], ['3. Zustimmung', 'Die Bundesagentur für Arbeit prüft Vergütung und Arbeitsbedingungen. Dein Betrieb oder der TALEMOVE-Partner stößt das an.'], ['4. Geld', 'Deine Ausbildungsvergütung muss die Lebenshaltungskosten decken. Ist sie zu niedrig, brauchst du eventuell zusätzliche Nachweise, zum Beispiel ein Sperrkonto.'], ['5. Termin', 'Buche den Termin bei der Deutschen Botschaft in Jakarta früh. Die Wartezeit kann mehrere Wochen betragen.'], ['6. Ankunft', 'Melde dich innerhalb von 14 Tagen an und beantrage deinen Aufenthaltstitel bei der Ausländerbehörde.']] } },
    { id: 'a_life', cat: 'life', min: 3, full: true,
      t: { en: 'Your first month in Germany', id: 'Bulan pertamamu di Jerman', de: 'Dein erster Monat in Deutschland' },
      lead: { en: 'Five things to sort out in your first weeks, in this order.', id: 'Lima hal yang perlu diurus di minggu-minggu pertama, sesuai urutan ini.', de: 'Fünf Dinge für deine ersten Wochen, in dieser Reihenfolge.' },
      s: {
        en: [['Anmeldung', 'Register your address at the Bürgeramt within 14 days. You need a confirmation from your landlord (Wohnungsgeberbestätigung).'], ['Bank account', 'You need one for your pay. Many banks let you open an account online.'], ['Health insurance', 'It is mandatory. As an apprentice you are in the public system, and your company registers you.'], ['Tax ID', 'It arrives by post a few weeks after your Anmeldung. Give it to your company.'], ['Getting around', 'The Deutschlandticket covers buses and regional trains across Germany for one monthly price.']],
        id: [['Anmeldung', 'Daftarkan alamatmu di Bürgeramt dalam 14 hari. Kamu perlu konfirmasi dari pemilik tempat tinggal (Wohnungsgeberbestätigung).'], ['Rekening bank', 'Dibutuhkan untuk menerima gaji. Banyak bank memungkinkan pembukaan rekening secara online.'], ['Asuransi kesehatan', 'Wajib. Sebagai peserta Ausbildung kamu masuk sistem asuransi publik, dan perusahaan yang mendaftarkanmu.'], ['Nomor pajak', 'Dikirim lewat pos beberapa minggu setelah Anmeldung. Berikan ke perusahaanmu.'], ['Transportasi', 'Deutschlandticket berlaku untuk bus dan kereta regional di seluruh Jerman dengan satu harga bulanan.']],
        de: [['Anmeldung', 'Melde deinen Wohnsitz innerhalb von 14 Tagen beim Bürgeramt an. Du brauchst eine Wohnungsgeberbestätigung.'], ['Bankkonto', 'Du brauchst es für deine Vergütung. Viele Banken eröffnen Konten online.'], ['Krankenversicherung', 'Sie ist Pflicht. Als Azubi bist du gesetzlich versichert, dein Betrieb meldet dich an.'], ['Steuer-ID', 'Sie kommt einige Wochen nach der Anmeldung per Post. Gib sie deinem Betrieb.'], ['Unterwegs', 'Das Deutschlandticket gilt für Busse und Regionalzüge in ganz Deutschland zum Monatspreis.']] } },
    { id: 'a_work', cat: 'work', min: 3, full: true,
      t: { en: 'Du or Sie? Talking at work', id: 'Du atau Sie? Berbicara di tempat kerja', de: 'Du oder Sie? Sprechen im Betrieb' },
      lead: { en: 'German workplaces have a few unwritten rules. Knowing them makes your first weeks much easier.', id: 'Tempat kerja di Jerman punya beberapa aturan tidak tertulis. Mengetahuinya membuat minggu pertamamu jauh lebih mudah.', de: 'Im deutschen Betrieb gibt es ein paar ungeschriebene Regeln. Wer sie kennt, hat es in den ersten Wochen leichter.' },
      s: {
        en: [['Sie first', 'Use Sie with your boss, customers and guests until they offer du. In many workshops colleagues use du from day one.'], ['On time means early', 'Be there five minutes before your shift starts. If you are sick, call before work begins.'], ['Safety briefing', 'Before you use a machine you get an Unterweisung. If something is unclear, ask. Nobody expects you to guess.'], ['Ask questions', 'Asking is a sign of interest, not weakness. Your trainer is there to explain.']],
        id: [['Sie lebih dulu', 'Gunakan Sie kepada atasan, pelanggan, dan tamu sampai mereka menawarkan du. Di banyak bengkel, rekan kerja langsung memakai du.'], ['Tepat waktu berarti lebih awal', 'Datang lima menit sebelum shift dimulai. Jika sakit, telepon sebelum jam kerja dimulai.'], ['Pengarahan keselamatan', 'Sebelum memakai mesin kamu akan mendapat Unterweisung. Jika ada yang tidak jelas, tanyakan.'], ['Bertanya', 'Bertanya menunjukkan minat, bukan kelemahan. Pembimbingmu ada untuk menjelaskan.']],
        de: [['Erst Sie', 'Sieze Chef, Kundschaft und Gäste, bis dir das Du angeboten wird. In vielen Werkstätten duzen sich Kollegen vom ersten Tag an.'], ['Pünktlich heißt früh', 'Sei fünf Minuten vor Schichtbeginn da. Wenn du krank bist, ruf vor Arbeitsbeginn an.'], ['Unterweisung', 'Bevor du eine Maschine bedienst, bekommst du eine Sicherheitsunterweisung. Wenn etwas unklar ist, frag nach.'], ['Fragen stellen', 'Fragen zeigt Interesse, nicht Schwäche. Dein Ausbilder ist dafür da.']] } },
    { id: 'a_german', cat: 'german', min: 4, full: true,
      t: { en: 'From A2 to B1 in 12 weeks', id: 'Dari A2 ke B1 dalam 12 minggu', de: 'Von A2 zu B1 in 12 Wochen' },
      lead: { en: 'A realistic plan for about one hour a day next to school or work.', id: 'Rencana realistis sekitar satu jam per hari di samping sekolah atau kerja.', de: 'Ein realistischer Plan für etwa eine Stunde am Tag neben Schule oder Arbeit.' },
      s: {
        en: [['Weeks 1–4: listen and collect', 'Learn 15 new words a day and listen to slowly spoken news, for example from Deutsche Welle.'], ['Weeks 5–8: write', 'Write short emails and describe your SMK training in German. Ask your teacher to correct them.'], ['Weeks 9–12: exam training', 'Work through official model tests from Goethe or telc and practise the speaking part with a partner.'], ['Tip', 'Learn the words for your field in the glossary first. They come up in every interview.']],
        id: [['Minggu 1–4: dengar dan kumpulkan', 'Pelajari 15 kata baru per hari dan dengarkan berita yang dibacakan pelan, misalnya dari Deutsche Welle.'], ['Minggu 5–8: menulis', 'Tulis email pendek dan jelaskan pelatihan SMK-mu dalam bahasa Jerman. Minta gurumu mengoreksi.'], ['Minggu 9–12: latihan ujian', 'Kerjakan contoh soal resmi dari Goethe atau telc dan latih bagian berbicara bersama teman.'], ['Tips', 'Pelajari kata-kata jurusanmu di glosarium lebih dulu. Kata-kata itu muncul di setiap wawancara.']],
        de: [['Woche 1–4: hören und sammeln', 'Lerne 15 neue Wörter am Tag und hör langsam gesprochene Nachrichten, etwa von der Deutschen Welle.'], ['Woche 5–8: schreiben', 'Schreib kurze E-Mails und beschreibe deine SMK-Ausbildung auf Deutsch. Lass sie korrigieren.'], ['Woche 9–12: Prüfungstraining', 'Bearbeite offizielle Modelltests von Goethe oder telc und übe den mündlichen Teil zu zweit.'], ['Tipp', 'Lerne zuerst die Wörter deiner Fachrichtung im Glossar. Sie kommen in jedem Gespräch vor.']] } },
    { id: 'p1', cat: 'visa', min: 2, t: { en: 'Document checklist for the embassy', id: 'Daftar dokumen untuk kedutaan', de: 'Dokumenten-Checkliste für die Botschaft' }, lead: { en: 'Which originals and copies you need, and how to get translations certified.', id: 'Dokumen asli dan salinan yang dibutuhkan, serta cara melegalisasi terjemahan.', de: 'Welche Originale und Kopien du brauchst und wie Übersetzungen beglaubigt werden.' } },
    { id: 'p2', cat: 'visa', min: 2, t: { en: 'Visiting home during your apprenticeship', id: 'Pulang kampung selama Ausbildung', de: 'Heimatbesuch während der Ausbildung' }, lead: { en: 'How holidays work and what to check before you travel.', id: 'Cara kerja cuti dan apa yang perlu diperiksa sebelum bepergian.', de: 'Wie Urlaub funktioniert und was du vor der Reise prüfen solltest.' } },
    { id: 'p3', cat: 'life', min: 3, t: { en: 'Finding a room: shared flat, dormitory, apartment', id: 'Mencari kamar: WG, asrama, apartemen', de: 'Zimmersuche: WG, Wohnheim, Wohnung' }, lead: { en: 'What each option costs and how to avoid rental scams.', id: 'Biaya setiap pilihan dan cara menghindari penipuan sewa.', de: 'Was jede Option kostet und wie du Mietbetrug vermeidest.' } },
    { id: 'p4', cat: 'life', min: 3, t: { en: 'Your money: pay, taxes and a monthly budget', id: 'Uangmu: gaji, pajak, dan anggaran bulanan', de: 'Dein Geld: Vergütung, Steuern, Monatsbudget' }, lead: { en: 'A sample budget for an apprentice in a mid-sized town.', id: 'Contoh anggaran untuk peserta Ausbildung di kota menengah.', de: 'Ein Beispielbudget für Azubis in einer mittelgroßen Stadt.' } },
    { id: 'p5', cat: 'work', min: 2, t: { en: 'How the Berufsschule works', id: 'Cara kerja Berufsschule', de: 'So funktioniert die Berufsschule' }, lead: { en: 'Block or day release, subjects and the final exam.', id: 'Sistem blok atau harian, mata pelajaran, dan ujian akhir.', de: 'Blockunterricht oder Schultage, Fächer und Abschlussprüfung.' } },
    { id: 'p6', cat: 'work', min: 2, t: { en: 'Your first week at the company', id: 'Minggu pertamamu di perusahaan', de: 'Deine erste Woche im Betrieb' }, lead: { en: 'What usually happens and what to bring on day one.', id: 'Apa yang biasanya terjadi dan apa yang perlu dibawa di hari pertama.', de: 'Was meist passiert und was du am ersten Tag mitbringst.' } },
    { id: 'p7', cat: 'german', min: 2, t: { en: 'Phone calls in German', id: 'Menelepon dalam bahasa Jerman', de: 'Telefonieren auf Deutsch' }, lead: { en: 'Ten phrases for calling in sick, booking appointments and asking again.', id: 'Sepuluh kalimat untuk izin sakit, membuat janji, dan meminta mengulang.', de: 'Zehn Sätze für Krankmeldung, Terminvereinbarung und Nachfragen.' } },
    { id: 'p8', cat: 'german', min: 3, t: { en: 'Exam day: Goethe or telc?', id: 'Hari ujian: Goethe atau telc?', de: 'Prüfungstag: Goethe oder telc?' }, lead: { en: 'Both are accepted. The differences in format, price and waiting time.', id: 'Keduanya diterima. Perbedaan format, harga, dan waktu tunggu.', de: 'Beide werden anerkannt. Unterschiede bei Format, Preis und Wartezeit.' } }
  ];

  // company messages, sent from the dashboard (written in German, shown translated in the app)
  const MSG = {
    review: { de: 'Hallo {first}, vielen Dank für deine Bewerbung! Wir sehen uns deine Unterlagen gerade an und melden uns in den nächsten Tagen. Viele Grüße, {contact}',
      en: 'Hello {first}, thank you for your application! We are looking at your documents now and will get back to you in the next few days. Best regards, {contact}',
      id: 'Halo {first}, terima kasih atas lamaranmu! Kami sedang memeriksa dokumenmu dan akan menghubungimu dalam beberapa hari ke depan. Salam, {contact}' },
    invite: { de: 'Dein Profil gefällt uns sehr. Wir möchten dich gern in einem Video-Gespräch von etwa 30 Minuten kennenlernen. Bitte wähle einen Termin.',
      en: 'We really like your profile. We would like to meet you in a video call of about 30 minutes. Please choose a time.',
      id: 'Kami sangat menyukai profilmu. Kami ingin mengenalmu lewat panggilan video sekitar 30 menit. Silakan pilih waktu.' },
    offer: { de: 'Es hat uns sehr gefreut, dich kennenzulernen! Wir möchten dich ab {start} bei uns ausbilden. Den Ausbildungsvertrag schicken wir dir in den nächsten Tagen.',
      en: 'It was great to meet you! We would like to train you with us from {start}. We will send you the apprenticeship contract in the next few days.',
      id: 'Senang sekali bisa mengenalmu! Kami ingin melatihmu di perusahaan kami mulai {start}. Kontrak Ausbildung akan kami kirim dalam beberapa hari ke depan.' },
    reject: { de: 'Hallo {first}, vielen Dank für dein Interesse. Wir haben uns diesmal für andere Bewerbungen entschieden. Wir wünschen dir viel Erfolg auf deinem Weg nach Deutschland! {contact}',
      en: 'Hello {first}, thank you for your interest. This time we have decided on other applicants. We wish you every success on your way to Germany! {contact}',
      id: 'Halo {first}, terima kasih atas minatmu. Kali ini kami memilih pelamar lain. Semoga sukses dalam perjalananmu ke Jerman! {contact}' }
  };

  JOBS.push(
    J('j15', 'elektroniker', 'Brennecke Antriebstechnik GmbH', 'Brennecke', 'Heilbronn', 'Baden-Württemberg', 'south', 'B1', '2027-09', 1180, 240, ['flat', 'course', 'mentor', 'flight'], 'Thomas Brandt', '#13294B',
      { de: 'Familienunternehmen, das Getriebemotoren für Förderanlagen baut.', en: 'Family business building gear motors for conveyor systems.', id: 'Perusahaan keluarga yang membuat motor roda gigi untuk sistem konveyor.' }),
    J('j16', 'industriemechaniker', 'Brennecke Antriebstechnik GmbH', 'Brennecke', 'Heilbronn', 'Baden-Württemberg', 'south', 'A2', '2027-09', 1180, 240, ['flat', 'course', 'mentor'], 'Thomas Brandt', '#13294B',
      { de: 'Familienunternehmen, das Getriebemotoren für Förderanlagen baut.', en: 'Family business building gear motors for conveyor systems.', id: 'Perusahaan keluarga yang membuat motor roda gigi untuk sistem konveyor.' })
  );
  const SEATS = { j1: 3, j15: 2, j16: 1 };
  JOBS.forEach(j => { j.seats = SEATS[j.id] || 1; });

  // the company logged in to the dashboard
  const COMPANY = { id: 'brennecke', name: 'Brennecke Antriebstechnik GmbH', short: 'Brennecke', contact: 'Thomas Brandt', role: 'Ausbildungsleiter', initials: 'TB',
    street: 'Neckarauer Straße 41', zip: '74076', city: 'Heilbronn', hrb: 'HRB 712345, Amtsgericht Stuttgart', staff: 240, since: 'Oktober 2026', ihk: 'IHK Heilbronn-Franken', email: 'ausbildung@brennecke-antriebe.example' };

  // other (fictional) applicants to Brennecke; profile texts are shown in the German dashboard
  const O = (id, name, age, town, school, field, german, cert, grade, intern, skills, motiv) => ({ id, name, first: name.split(' ')[0], initials: name.split(' ').map(w => w[0]).join('').slice(0, 2), age, town, school, field, german, cert, grade, internship: intern, skills, motiv });
  const OTHERS = {
    rizky: O('rizky', 'Rizky Pratama', 20, 'Surabaya, Jawa Timur', 'SMK Teknologi Nusantara Surabaya', 'mech', 'B1', { name: 'Goethe-Zertifikat B1', state: 'verified' }, '88,1 / 100', { co: 'PT Arunika Robotika', place: 'Sidoarjo', months: 6 }, ['SPS / PLC', 'Robotik (Grundlagen)', 'CAD'], 'Ich interessiere mich besonders für Antriebstechnik und möchte lernen, wie Getriebemotoren gebaut und geprüft werden.'),
    dewi: O('dewi', 'Dewi Anggraini', 19, 'Bandung, Jawa Barat', 'SMK Karya Teknik Bandung', 'mech', 'A2', { name: 'Goethe-Zertifikat A2', state: 'verified', prep: 'B1-Prüfung im Februar 2027' }, '84,7 / 100', { co: 'PT Mitra Presisi Teknik', place: 'Bekasi', months: 4 }, ['Pneumatik', 'Elektrische Messtechnik'], 'Mein Ziel ist es, Mechatronikerin zu werden. Ich lerne jeden Tag Deutsch und mache im Februar die B1-Prüfung.'),
    bagus: O('bagus', 'Bagus Santoso', 21, 'Semarang, Jawa Tengah', 'SMK Bina Mandiri Semarang', 'elec', 'B1', { name: 'telc Deutsch B1', state: 'verified' }, '86,0 / 100', { co: 'PT Daya Listrik Utama', place: 'Semarang', months: 6 }, ['Schaltschrankbau', 'VDE-Messungen', 'SPS / PLC'], 'Im Praktikum habe ich Schaltschränke verdrahtet und geprüft. Ich möchte diese Arbeit in Deutschland vertiefen.'),
    ayu: O('ayu', 'Ayu Wulandari', 19, 'Yogyakarta, DI Yogyakarta', 'SMK Harapan Bangsa Yogyakarta', 'elec', 'B2', { name: 'ÖSD Zertifikat B2', state: 'verified' }, '91,3 / 100', { co: 'PT Cahaya Energi', place: 'Klaten', months: 6 }, ['Elektroinstallation', 'Photovoltaik', 'Englisch B2'], 'Ich spreche schon gut Deutsch und möchte in einem Familienunternehmen lernen, in dem man Verantwortung übernehmen kann.'),
    fajar: O('fajar', 'Fajar Hidayat', 22, 'Surabaya, Jawa Timur', 'SMK Teknologi Nusantara Surabaya', 'mecheng', 'B1', { name: 'B1 (selbst angegeben)', state: 'self' }, '79,5 / 100', { co: 'PT Baja Karya Mandiri', place: 'Gresik', months: 3 }, ['Drehen', 'Fräsen', 'Schweißen'], 'Ich arbeite gern mit Maschinen und bin sehr motiviert, in Deutschland zu arbeiten.'),
    lestiani: O('lestiani', 'Lestiani Rahma', 20, 'Semarang, Jawa Tengah', 'SMK Bina Mandiri Semarang', 'mech', 'B1', { name: 'telc Deutsch B1', state: 'verified' }, '82,2 / 100', { co: 'PT Sentosa Otomasi', place: 'Kendal', months: 6 }, ['SPS / PLC', 'Hydraulik'], 'Ich möchte Mechatronikerin werden und später Anlagen bei Kunden in Betrieb nehmen.'),
    yoga: O('yoga', 'Yoga Saputra', 19, 'Yogyakarta, DI Yogyakarta', 'SMK Harapan Bangsa Yogyakarta', 'mecheng', 'A2', { name: 'Goethe-Zertifikat A2', state: 'verified' }, '85,9 / 100', { co: 'PT Logam Jaya', place: 'Sleman', months: 6 }, ['Drehen', 'Technisches Zeichnen', 'Messtechnik'], 'An der SMK war ich Klassenbester im Technischen Zeichnen. Ich lerne weiter Deutsch für B1.'),
    indah: O('indah', 'Indah Permatasari', 20, 'Bandung, Jawa Barat', 'SMK Karya Teknik Bandung', 'mech', 'B1', { name: 'Goethe-Zertifikat B1', state: 'verified' }, '89,4 / 100', { co: 'PT Sinar Presisi Otomasi', place: 'Cikarang', months: 6 }, ['SPS / PLC', 'Pneumatik', 'Löten'], 'Ich habe im Praktikum Förderanlagen gewartet. Genau diese Technik möchte ich bei Ihnen lernen.')
  };
  const MOTIV_EN = {"rizky": "I am particularly interested in drive technology and would like to learn how gear motors are built and tested.", "dewi": "My goal is to become a mechatronics technician. I study German every day and will take the B1 exam in February.", "bagus": "During my internship I wired and tested control cabinets. I would like to deepen this work in Germany.", "ayu": "I already speak good German and would like to train in a family business where I can take on responsibility.", "fajar": "I enjoy working with machines and I am very motivated to work in Germany.", "lestiani": "I would like to become a mechatronics technician and later commission machines at customer sites.", "yoga": "At my SMK I was top of my class in technical drawing. I keep learning German for B1.", "indah": "During my internship I maintained conveyor systems. This is exactly the technology I would like to learn with you."};
  Object.keys(OTHERS).forEach(k => { OTHERS[k].motivEn = MOTIV_EN[k]; });
  // [id, studentId, jobId, status, daysAgo]
  const SEED_APPS = [['o1', 'rizky', 'j1', 'review', 6], ['o2', 'dewi', 'j1', 'submitted', 2], ['o3', 'bagus', 'j15', 'interview', 10], ['o4', 'ayu', 'j15', 'submitted', 1], ['o5', 'fajar', 'j1', 'submitted', 3], ['o6', 'lestiani', 'j1', 'rejected', 14], ['o7', 'yoga', 'j16', 'submitted', 4], ['o8', 'indah', 'j1', 'offer', 21]];

  // admin review queue (sample)
  const QUEUE = [
    { id: 'q_uferlicht', kind: 'company', name: 'Hotel Uferlicht', sub: 'Konstanz · Hotellerie · 70 Beschäftigte', items: ['Handelsregisterauszug', 'Nachweis Ausbildungsberechtigung (IHK)', 'Ansprechperson verifiziert'], days: 1 },
    { id: 'q_rizal', kind: 'student', name: 'Rizal Hakim', sub: 'SMK Bina Mandiri Semarang · Teknik Elektro', items: ['Reisepass', 'telc Deutsch B1'], days: 2 }
  ];
  const job = id => JOBS.find(j => j.id === id);
  return { FIELDS, TYPES, PERKS, REGIONS, JOBS, STUDENT, CHECKS, JOURNEY, GLOSSARY, CATS, ARTICLES, MSG, COMPANY, OTHERS, SEED_APPS, QUEUE, job };
})();
