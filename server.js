const http = require('http');
const PORT = 3470;

// ============================================================
// BRANSCH-SPECIFIC DATA
// ============================================================

const branschData = {
  'Bygg & Hantverk': {
    marknadStorlek: '350 miljarder SEK',
    tillvaxt: '3-5% per år',
    trender: [
      'Ökad efterfrågan på hållbart byggande och energieffektivisering',
      'Brist på kvalificerad arbetskraft driver upp priserna',
      'Digitalisering av projektledning och offerthantering',
      'ROT-avdraget fortsätter stimulera renoveringsmarknaden'
    ],
    konkurrenter: [
      { namn: 'Lokala hantverkare', styrka: 'Personliga relationer och lokal förankring', svaghet: 'Begränsad kapacitet' },
      { namn: 'Större byggföretag', styrka: 'Resurser och varumärkeskännedom', svaghet: 'Högre priser och mindre flexibilitet' },
      { namn: 'Plattformar (t.ex. Offerta)', styrka: 'Bred räckvidd och prispress', svaghet: 'Kvalitetsvariation och priskonkurrens' }
    ],
    swot: {
      styrkor: ['Hög efterfrågan på hantverkstjänster', 'ROT-avdrag sänker kundens kostnad', 'Möjlighet till specialisering', 'Låga fasta kostnader vid start'],
      svagheter: ['Säsongsberoende intäkter', 'Fysiskt krävande arbete', 'Behov av certifieringar och behörigheter', 'Svårt att skala utan personal'],
      mojligheter: ['Gröna renoveringar och energieffektivisering', 'Digitala offert- och bokningsverktyg', 'Partnering med fastighetsbolag', 'Specialisering inom nisch (t.ex. badrum, kök)'],
      hot: ['Konjunkturkänslighet', 'Ökade materialkostnader', 'Svart arbetskraft och prispress', 'Regeländringar kring ROT-avdrag']
    },
    intaktsmodell: 'Projektbaserad fakturering med timdebitering eller fast pris per projekt. Möjlighet till serviceavtal för löpande underhåll.',
    prisnivaer: { budget: 450, standard: 650, premium: 950, enhet: 'kr/timme' },
    fastaKostnader: [
      { namn: 'Fordon & drivmedel', belopp: 8000 },
      { namn: 'Försäkringar', belopp: 3500 },
      { namn: 'Verktyg & utrustning (leasing)', belopp: 4000 },
      { namn: 'Telefon & IT', belopp: 1500 },
      { namn: 'Bokföring & administration', belopp: 2000 },
      { namn: 'Marknadsföring', belopp: 3000 }
    ],
    rorligaKostnaderProcent: 35,
    marginProcent: 25,
    kanaler: [
      { namn: 'Google Ads (lokala sökningar)', procent: 30 },
      { namn: 'Offerta & liknande plattformar', procent: 20 },
      { namn: 'Facebook & Instagram', procent: 15 },
      { namn: 'Mun-till-mun & referenser', procent: 25 },
      { namn: 'Lokala samarbeten & nätverk', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Registrera företag, ordna F-skatt och försäkringar',
      'Vecka 3-4: Skapa hemsida med portfolio och kontaktformulär',
      'Vecka 5-6: Registrera på Offerta, Trustpilot och Google My Business',
      'Vecka 7-8: Starta Google Ads-kampanj för lokala sökningar',
      'Vecka 9-10: Nätverka med lokala fastighetsförvaltare och mäklare',
      'Vecka 11-12: Samla första kundrecensioner och publicera referensprojekt'
    ],
    kpier: ['Antal offerter skickade per vecka', 'Konverteringsgrad offert → jobb', 'Genomsnittligt ordervärde', 'Kundnöjdhet (NPS)', 'Kostnad per kundanskaffning'],
    risker: [
      { risk: 'Försenade betalningar från kunder', atgard: 'Kräv delbetalning i förskott (30-50%). Tydliga betalningsvillkor i avtal.' },
      { risk: 'Arbetsskador och olyckor', atgard: 'Fullständig försäkring, säkerhetsrutiner och regelbunden utbildning.' },
      { risk: 'Materialprishöjningar', atgard: 'Avtala fasta priser med leverantörer. Inkludera prisklausul i offerter.' },
      { risk: 'Säsongsvariation i efterfrågan', atgard: 'Diversifiera tjänsteutbud (inomhusarbeten vintertid). Bygga buffert under högsäsong.' },
      { risk: 'Negativa recensioner', atgard: 'Proaktiv kundkommunikation, tydliga avtal och snabb hantering av klagomål.' }
    ]
  },
  'IT & Tech': {
    marknadStorlek: '220 miljarder SEK',
    tillvaxt: '8-12% per år',
    trender: [
      'AI och maskininlärning transformerar alla branscher',
      'Ökad efterfrågan på cybersäkerhet och dataskydd',
      'Cloud-first strategier dominerar bland företag',
      'No-code/low-code plattformar demokratiserar utveckling'
    ],
    konkurrenter: [
      { namn: 'Etablerade IT-konsultbolag', styrka: 'Stora kundportföljer och breda kompetenser', svaghet: 'Höga priser och byråkratiska processer' },
      { namn: 'Frilansare och småbyråer', styrka: 'Flexibilitet och lägre priser', svaghet: 'Begränsad kapacitet och tillgänglighet' },
      { namn: 'Offshore-utvecklare', styrka: 'Mycket låga priser', svaghet: 'Kommunikationsutmaningar och kvalitetsvariation' }
    ],
    swot: {
      styrkor: ['Hög efterfrågan på digitala tjänster', 'Skalbart med låga marginalkostnader', 'Kan arbeta remote och globalt', 'Höga marginaler på specialistkompetens'],
      svagheter: ['Snabb teknisk förändring kräver kontinuerligt lärande', 'Svårt att rekrytera kvalificerad personal', 'Kundberoende vid konsultuppdrag', 'Hög initial tidsinvestering före intäkter'],
      mojligheter: ['AI-tjänster och automation för SME-marknaden', 'SaaS-produkter med återkommande intäkter', 'Cybersäkerhet som tillväxtområde', 'Digitalisering av traditionella branscher'],
      hot: ['Prispress från globala aktörer', 'Snabb teknologisk obsolescence', 'Ekonomisk nedgång minskar IT-budgetar', 'AI-verktyg som automatiserar enklare utvecklingsarbete']
    },
    intaktsmodell: 'Kombination av konsultuppdrag (tid & material), fastprisprojekt och möjlighet till SaaS/produktintäkter med månatlig prenumeration.',
    prisnivaer: { budget: 800, standard: 1200, premium: 1800, enhet: 'kr/timme' },
    fastaKostnader: [
      { namn: 'Kontorsplats/coworking', belopp: 5000 },
      { namn: 'Mjukvarulicenser & verktyg', belopp: 4000 },
      { namn: 'Telefon & internet', belopp: 1500 },
      { namn: 'Försäkringar', belopp: 2000 },
      { namn: 'Bokföring & administration', belopp: 2500 },
      { namn: 'Utbildning & konferenser', belopp: 3000 }
    ],
    rorligaKostnaderProcent: 20,
    marginProcent: 40,
    kanaler: [
      { namn: 'LinkedIn & professionella nätverk', procent: 30 },
      { namn: 'Innehållsmarknadsföring & SEO', procent: 25 },
      { namn: 'Konferenser & meetups', procent: 15 },
      { namn: 'Partnerskap & referenser', procent: 20 },
      { namn: 'GitHub & open source-synlighet', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Etablera företag, skapa professionell hemsida och LinkedIn-profil',
      'Vecka 3-4: Definiera tjänsteerbjudande och skapa case studies',
      'Vecka 5-6: Starta innehållsproduktion (blogg, LinkedIn-artiklar)',
      'Vecka 7-8: Delta i lokala tech-meetups och nätverksevent',
      'Vecka 9-10: Kontakta potentiella kunder med skräddarsydda erbjudanden',
      'Vecka 11-12: Leverera första projekt och samla testimonials'
    ],
    kpier: ['Antal aktiva projekt', 'Beläggningsgrad (%)', 'Genomsnittligt timpris', 'Kundretention', 'Pipeline-värde (SEK)'],
    risker: [
      { risk: 'Teknisk skuld och kvalitetsproblem', atgard: 'Implementera code reviews, automatiserade tester och CI/CD från start.' },
      { risk: 'Nyckelpersonberoende', atgard: 'Dokumentera processer, dela kunskap och bygga team gradvis.' },
      { risk: 'Scope creep i projekt', atgard: 'Tydliga kravspecifikationer, change request-process och agila metoder.' },
      { risk: 'Förlust av kunddata/säkerhetsincident', atgard: 'Robust säkerhetspolicy, kryptering, backup-rutiner och incidentplan.' },
      { risk: 'Snabb teknikförändring', atgard: 'Avsätt 10-20% av tid för kompetensutveckling och R&D.' }
    ]
  },
  'Restaurang & Caf\u00e9': {
    marknadStorlek: '180 miljarder SEK',
    tillvaxt: '2-4% per år',
    trender: [
      'Ökad efterfrågan på hälsosam och växtbaserad mat',
      'Digitala beställningar och leveransplattformar växer',
      'Hållbarhet och lokalproducerat som konkurrensfördel',
      'Upplevelsedrivna koncept med unika miljöer'
    ],
    konkurrenter: [
      { namn: 'Etablerade restaurangkedjor', styrka: 'Varumärkeskännedom och inköpsfördelar', svaghet: 'Standardiserat utbud utan lokal anpassning' },
      { namn: 'Lokala restauranger och caféer', styrka: 'Personlig service och stamkundsrelationer', svaghet: 'Begränsad marknadsföringsbudget' },
      { namn: 'Ghost kitchens & leveransrestauranger', styrka: 'Låga fasta kostnader', svaghet: 'Ingen fysisk kundupplevelse' }
    ],
    swot: {
      styrkor: ['Direkt kundkontakt och feedback', 'Möjlighet att bygga starkt lokalt varumärke', 'Kreativitet i meny och koncept', 'Sociala upplevelser som inte kan digitaliseras'],
      svagheter: ['Höga fasta kostnader (hyra, personal)', 'Låga marginaler på livsmedel', 'Personalintensivt och hög omsättning', 'Känsligt för konjunktur och säsong'],
      mojligheter: ['Catering och företagsluncher', 'Online-beställning och hemleverans', 'Pop-up events och matfestivaler', 'Egna produktlinjer (såser, bakverk, drycker)'],
      hot: ['Ökade råvarukostnader', 'Konkurrens från leveransappar', 'Ändrade konsumentvanor post-pandemi', 'Strängare livsmedelskontroller och regler']
    },
    intaktsmodell: 'Försäljning av mat och dryck i lokal, takeaway, catering och eventuellt leverans via tredjepartsplattformar.',
    prisnivaer: { budget: 89, standard: 149, premium: 249, enhet: 'kr/portion (lunch)' },
    fastaKostnader: [
      { namn: 'Hyra lokal', belopp: 25000 },
      { namn: 'Personal (kök + servering)', belopp: 80000 },
      { namn: 'Försäkringar', belopp: 3000 },
      { namn: 'El, vatten, gas', belopp: 8000 },
      { namn: 'Kassasystem & IT', belopp: 2000 },
      { namn: 'Marknadsföring', belopp: 5000 }
    ],
    rorligaKostnaderProcent: 40,
    marginProcent: 12,
    kanaler: [
      { namn: 'Instagram & visuellt innehåll', procent: 30 },
      { namn: 'Google Maps & lokala sökningar', procent: 25 },
      { namn: 'Leveransplattformar (Foodora, Uber Eats)', procent: 20 },
      { namn: 'Lokala event & samarbeten', procent: 15 },
      { namn: 'Stamkundsprogram & nyhetsbrev', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Färdigställ lokal, meny och leverantörsavtal',
      'Vecka 3-4: Skapa Instagram-konto med professionella bilder på rätter',
      'Vecka 5-6: Soft opening med vänner, familj och lokala influencers',
      'Vecka 7-8: Grand opening med erbjudanden och lokal PR',
      'Vecka 9-10: Registrera på Google Maps, TripAdvisor och leveransappar',
      'Vecka 11-12: Lansera stamkundsprogram och samla recensioner'
    ],
    kpier: ['Daglig omsättning', 'Genomsnittligt kvittovärde', 'Antal gäster per dag', 'Matsvinn (%)', 'Online-recensioner (snittbetyg)'],
    risker: [
      { risk: 'Livsmedelshygien och kontroller', atgard: 'Strikta HACCP-rutiner, regelbunden utbildning och intern revision.' },
      { risk: 'Hög personalomsättning', atgard: 'Konkurrenskraftiga villkor, god arbetsmiljö och utvecklingsmöjligheter.' },
      { risk: 'Låg beläggning under lågsäsong', atgard: 'Variera menyn, erbjud catering och skapa event under lugna perioder.' },
      { risk: 'Stigande råvarupriser', atgard: 'Förhandla leverantörsavtal, anpassa meny efter säsong, minimera svinn.' },
      { risk: 'Negativa recensioner online', atgard: 'Svara professionellt, åtgärda problem omedelbart och be nöjda gäster recensera.' }
    ]
  },
  'H\u00e4lsa & Sk\u00f6nhet': {
    marknadStorlek: '95 miljarder SEK',
    tillvaxt: '5-7% per år',
    trender: [
      'Wellness och holistisk hälsa som livsstil',
      'Digitala hälsotjänster och onlinebokning',
      'Hållbara och naturliga produkter efterfrågas',
      'Personaliserade behandlingar med ny teknologi'
    ],
    konkurrenter: [
      { namn: 'Stora salongskedjor', styrka: 'Varumärke och marknadsföringsbudget', svaghet: 'Opersonlig upplevelse' },
      { namn: 'Enskilda terapeuter/frisörer', styrka: 'Personlig relation och flexibilitet', svaghet: 'Begränsad synlighet' },
      { namn: 'Onlineplattformar (Bokadirekt)', styrka: 'Enkel bokning och jämförelse', svaghet: 'Provisionsbaserat och prispress' }
    ],
    swot: {
      styrkor: ['Personlig service och kundrelationer', 'Återkommande kunder och regelbundna bokningar', 'Höga marginaler på behandlingar', 'Möjlighet till produktförsäljning'],
      svagheter: ['Beroende av fysisk närvaro', 'Kräver certifieringar och utbildning', 'Begränsat antal kunder per dag', 'Hög initialkostnad för utrustning'],
      mojligheter: ['Företagshälsa och wellness-paket', 'Egna produktlinjer', 'Online-konsultationer och kurser', 'Samarbeten med gym och hotell'],
      hot: ['Prispress från lågprisaktörer', 'Ändrade trender och behandlingsmetoder', 'Regulatoriska förändringar', 'Konjunkturkänslighet (lyx-tjänster)']
    },
    intaktsmodell: 'Behandlingsintäkter per timme/session, produktförsäljning, klippkort och medlemskap.',
    prisnivaer: { budget: 400, standard: 700, premium: 1200, enhet: 'kr/behandling' },
    fastaKostnader: [
      { namn: 'Hyra lokal/studio', belopp: 12000 },
      { namn: 'Försäkringar', belopp: 2500 },
      { namn: 'Bokningssystem', belopp: 800 },
      { namn: 'Produkter & förbrukningsmaterial', belopp: 5000 },
      { namn: 'Utbildning & certifiering', belopp: 2000 },
      { namn: 'Marknadsföring', belopp: 3000 }
    ],
    rorligaKostnaderProcent: 25,
    marginProcent: 35,
    kanaler: [
      { namn: 'Instagram & före/efter-bilder', procent: 30 },
      { namn: 'Bokadirekt & liknande plattformar', procent: 25 },
      { namn: 'Google My Business', procent: 20 },
      { namn: 'Mun-till-mun & referenser', procent: 15 },
      { namn: 'Lokala samarbeten (gym, hotell)', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Inred studio, inköp av utrustning och produkter',
      'Vecka 3-4: Registrera på Bokadirekt och skapa Instagram-profil',
      'Vecka 5-6: Erbjud introduktionspriser till första kunderna',
      'Vecka 7-8: Starta samarbeten med lokala gym och företag',
      'Vecka 9-10: Lansera klippkort och lojalitetsprogram',
      'Vecka 11-12: Samla recensioner och optimera bokningsflödet'
    ],
    kpier: ['Beläggningsgrad (%)', 'Genomsnittligt behandlingspris', 'Kundretention', 'Produktförsäljning per kund', 'Online-recensioner'],
    risker: [
      { risk: 'Allergiska reaktioner hos kunder', atgard: 'Noggrann konsultation före behandling, patch-tester och ansvarsförsäkring.' },
      { risk: 'Cancellationer och no-shows', atgard: 'Förskottsbetalning eller avbokningspolicy med avgift.' },
      { risk: 'Trendförändringar', atgard: 'Kontinuerlig utbildning och anpassning av tjänsteutbud.' },
      { risk: 'Konkurrens från hemmabehandlingar', atgard: 'Fokusera på professionella resultat och upplevelsen i salongen.' },
      { risk: 'Sjukdom/oförmåga att arbeta', atgard: 'Inkomstförsäkring och plan för vikarier eller tillfällig stängning.' }
    ]
  },
  'E-handel': {
    marknadStorlek: '150 miljarder SEK',
    tillvaxt: '10-15% per år',
    trender: [
      'Social commerce via Instagram och TikTok',
      'Hållbart och medvetet konsumerande',
      'Snabbare leveranser och flexibla fraktalternativ',
      'Personalisering via AI och datadriven marknadsföring'
    ],
    konkurrenter: [
      { namn: 'Stora marknadsplatser (Amazon, CDON)', styrka: 'Enormt sortiment och snabb leverans', svaghet: 'Opersonligt och svårt att sticka ut' },
      { namn: 'Nischade e-handlare', styrka: 'Expertis och kuraterat sortiment', svaghet: 'Begränsad räckvidd' },
      { namn: 'D2C-varumärken', styrka: 'Stark varumärkesidentitet', svaghet: 'Höga kundanskaffningskostnader' }
    ],
    swot: {
      styrkor: ['Låga startkostnader jämfört med fysisk butik', 'Tillgänglig 24/7 utan geografiska begränsningar', 'Skalbart utan proportionellt ökade kostnader', 'Datadriven optimering av sortiment och priser'],
      svagheter: ['Hög konkurrens och prispress', 'Logistik och returer kan vara kostsamt', 'Svårt att bygga varumärkeslojalitet online', 'Beroende av digital marknadsföring'],
      mojligheter: ['Prenumerationsmodeller för återkommande intäkter', 'Expansion till nordiska marknader', 'White-label och private label-produkter', 'Influencer-samarbeten och affiliate-marknadsföring'],
      hot: ['Ökade fraktkostnader', 'Ändrade algoritmer på sociala medier', 'GDPR och cookie-regler försvårar marknadsföring', 'Stora aktörer som dumprar priser']
    },
    intaktsmodell: 'Produktförsäljning online med möjlighet till prenumerationsboxar, affiliate-intäkter och eventuellt B2B-försäljning.',
    prisnivaer: { budget: 199, standard: 399, premium: 799, enhet: 'kr/produkt (snitt)' },
    fastaKostnader: [
      { namn: 'E-handelsplattform (Shopify/WooCommerce)', belopp: 2000 },
      { namn: 'Lagerhållning', belopp: 5000 },
      { namn: 'Frakt & logistik (fast del)', belopp: 3000 },
      { namn: 'Marknadsföring', belopp: 10000 },
      { namn: 'Bokföring & admin', belopp: 2000 },
      { namn: 'Telefon & IT', belopp: 1000 }
    ],
    rorligaKostnaderProcent: 45,
    marginProcent: 20,
    kanaler: [
      { namn: 'Facebook & Instagram Ads', procent: 35 },
      { namn: 'Google Shopping & SEO', procent: 25 },
      { namn: 'Influencer-samarbeten', procent: 20 },
      { namn: 'E-postmarknadsföring', procent: 10 },
      { namn: 'Marknadsplatser (Tradera, CDON)', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Välj plattform, registrera domän och sätt upp butik',
      'Vecka 3-4: Fotografera produkter, skriv produkttexter och optimera SEO',
      'Vecka 5-6: Sätt upp betalning, frakt och returer',
      'Vecka 7-8: Lansera med introduktionskampanj och sociala medier',
      'Vecka 9-10: Starta betald annonsering och influencer-samarbeten',
      'Vecka 11-12: Analysera data, optimera konvertering och utöka sortiment'
    ],
    kpier: ['Konverteringsgrad (%)', 'Genomsnittligt ordervärde (AOV)', 'Kundanskaffningskostnad (CAC)', 'Returgrad (%)', 'Trafik och besökskällor'],
    risker: [
      { risk: 'Höga returer', atgard: 'Detaljerade produktbeskrivningar, storleksguider och kvalitetsbilder.' },
      { risk: 'Lagerproblem och leveransförseningar', atgard: 'Diversifiera leverantörer, håll säkerhetslager och kommunicera proaktivt.' },
      { risk: 'Annonsblockering och ökade CPC-kostnader', atgard: 'Investera i organisk tillväxt, SEO och e-postlista parallellt.' },
      { risk: 'Bedrägeri och chargebacks', atgard: 'Säkra betalningslösningar, adressverifiering och bedrägerifilter.' },
      { risk: 'Tekniska problem och driftstopp', atgard: 'Välj pålitlig hosting, regelbundna backups och övervakningsverktyg.' }
    ]
  },
  'Konsult & R\u00e5dgivning': {
    marknadStorlek: '130 miljarder SEK',
    tillvaxt: '4-6% per år',
    trender: [
      'Ökad efterfrågan på specialistkompetens inom digitalisering',
      'Flexibla konsultmodeller och fraktionella roller',
      'Datadriven rådgivning och AI-assisterade analyser',
      'Hållbarhetsrådgivning som snabbväxande segment'
    ],
    konkurrenter: [
      { namn: 'Stora konsultfirmor (McKinsey, BCG)', styrka: 'Prestige och breda resurser', svaghet: 'Extremt höga priser' },
      { namn: 'Boutique-konsultfirmor', styrka: 'Specialisering och personlig service', svaghet: 'Begränsad räckvidd' },
      { namn: 'Frilansande konsulter', styrka: 'Flexibilitet och låga priser', svaghet: 'Svårt att leverera stora projekt' }
    ],
    swot: {
      styrkor: ['Mycket låga startkostnader', 'Hög timdebitering och goda marginaler', 'Flexibelt arbete (tid och plats)', 'Direkt koppling mellan kompetens och intäkt'],
      svagheter: ['Intäkter kopplade till egen tid (begränsad skalbarhet)', 'Osäker inkomst mellan uppdrag', 'Lång säljcykel för större uppdrag', 'Ensamt arbete utan team'],
      mojligheter: ['Produktifiera kunskap (kurser, mallar, verktyg)', 'Bygga nätverk av underkonsulter', 'Retainer-avtal för löpande rådgivning', 'Internationell marknad via remote-arbete'],
      hot: ['AI-verktyg som ersätter viss rådgivning', 'Konjunkturkänslighet (konsulter skärs först)', 'Konkurrens från globala konsulter', 'Kunder som anställer istället för att konsulta']
    },
    intaktsmodell: 'Timbaserad eller projektbaserad konsulting, retainer-avtal, workshops och utbildningar, samt möjlighet till värdebaserad prissättning.',
    prisnivaer: { budget: 900, standard: 1500, premium: 2500, enhet: 'kr/timme' },
    fastaKostnader: [
      { namn: 'Kontorsplats/coworking', belopp: 4000 },
      { namn: 'Försäkringar', belopp: 2000 },
      { namn: 'Telefon & IT', belopp: 1500 },
      { namn: 'Bokföring & admin', belopp: 2000 },
      { namn: 'Marknadsföring & nätverkande', belopp: 4000 },
      { namn: 'Utbildning & certifieringar', belopp: 2500 }
    ],
    rorligaKostnaderProcent: 15,
    marginProcent: 45,
    kanaler: [
      { namn: 'LinkedIn-nätverkande & thought leadership', procent: 35 },
      { namn: 'Konferenser & branschevent', procent: 20 },
      { namn: 'Rekommendationer & referenser', procent: 25 },
      { namn: 'Innehållsmarknadsföring & SEO', procent: 15 },
      { namn: 'Partnerskap med andra konsulter', procent: 5 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Definiera nisch, erbjudande och målgrupp tydligt',
      'Vecka 3-4: Skapa professionell hemsida och LinkedIn-profil',
      'Vecka 5-6: Kontakta befintligt nätverk och erbjud introduktionsmöten',
      'Vecka 7-8: Publicera första artiklarna/inläggen inom expertområdet',
      'Vecka 9-10: Delta i branschevent och nätverksträffar',
      'Vecka 11-12: Stäng första uppdraget och samla testimonials'
    ],
    kpier: ['Beläggningsgrad (%)', 'Genomsnittligt timpris', 'Pipeline-värde', 'Kundnöjdhet (NPS)', 'Antal nya leads per månad'],
    risker: [
      { risk: 'Ojämn orderingång', atgard: 'Bygg pipeline kontinuerligt, även under pågående uppdrag. Ha 3-6 månaders buffert.' },
      { risk: 'Prisdiskussioner och pressade arvoden', atgard: 'Fokusera på värde snarare än tid. Visa ROI för kunden.' },
      { risk: 'Kunskapsläckage till konkurrenter', atgard: 'NDA-avtal och tydlig IP-policy i kundavtal.' },
      { risk: 'Burnout från för hög arbetsbelastning', atgard: 'Sätt gränser, planera ledighet och ha tydlig kapacitetsplan.' },
      { risk: 'Ansvarsfrågor vid felaktig rådgivning', atgard: 'Professionell ansvarsförsäkring och tydliga disclaimers i avtal.' }
    ]
  },
  'Utbildning': {
    marknadStorlek: '45 miljarder SEK (privat sektor)',
    tillvaxt: '6-9% per år',
    trender: [
      'E-learning och hybridutbildning fortsätter växa',
      'Mikro-credentials och korta kurser ersätter längre program',
      'AI-driven personalisering av lärande',
      'Livslångt lärande och kompetensutveckling i fokus'
    ],
    konkurrenter: [
      { namn: 'Stora utbildningsplattformar (Udemy, Coursera)', styrka: 'Globalt utbud och låga priser', svaghet: 'Generiskt innehåll, ingen personlig kontakt' },
      { namn: 'Lokala utbildningsföretag', styrka: 'Anpassat till svensk marknad', svaghet: 'Höga priser och begränsat utbud' },
      { namn: 'Företagsinterna utbildningar', styrka: 'Skräddarsytt och relevant', svaghet: 'Dyrt att utveckla internt' }
    ],
    swot: {
      styrkor: ['Skalbart digitalt innehåll', 'Återkommande intäkter via prenumeration', 'Expertpositionering bygger förtroende', 'Kan levereras remote utan geografisk begränsning'],
      svagheter: ['Hög initial investering i innehållsproduktion', 'Kräver kontinuerlig uppdatering', 'Svårt att mäta och garantera resultat', 'Marknaden är fragmenterad'],
      mojligheter: ['Företagsutbildningar som B2B-tjänst', 'Certifieringsprogram med branscherkännande', 'AI-assisterade lärplattformar', 'Internationell expansion via engelskspråkigt innehåll'],
      hot: ['Gratis innehåll (YouTube, bloggar)', 'AI-verktyg som gör kunskap tillgänglig direkt', 'Snabb kunskapsförändring kräver ständig uppdatering', 'Prispress från globala plattformar']
    },
    intaktsmodell: 'Kursavgifter (engång eller prenumeration), företagsutbildningar, licensiering av material och coaching/mentorskap.',
    prisnivaer: { budget: 1990, standard: 4990, premium: 14990, enhet: 'kr/kurs' },
    fastaKostnader: [
      { namn: 'Lärplattform (LMS)', belopp: 2000 },
      { namn: 'Videoutrustning & mjukvara', belopp: 2000 },
      { namn: 'Kontorsplats', belopp: 3000 },
      { namn: 'Marknadsföring', belopp: 5000 },
      { namn: 'Bokföring & admin', belopp: 1500 },
      { namn: 'Försäkringar', belopp: 1500 }
    ],
    rorligaKostnaderProcent: 20,
    marginProcent: 40,
    kanaler: [
      { namn: 'Innehållsmarknadsföring & SEO', procent: 30 },
      { namn: 'LinkedIn & professionella nätverk', procent: 25 },
      { namn: 'Webinarier & gratis workshops', procent: 20 },
      { namn: 'E-postmarknadsföring', procent: 15 },
      { namn: 'Partnerskap med branschorganisationer', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Definiera målgrupp och kursinnehåll, välj LMS-plattform',
      'Vecka 3-4: Producera första kursen eller workshopen',
      'Vecka 5-6: Lansera med beta-pris till utvalda testdeltagare',
      'Vecka 7-8: Samla feedback, förbättra och skapa case studies',
      'Vecka 9-10: Starta marknadsföring med webinarier och LinkedIn-innehåll',
      'Vecka 11-12: Kontakta företag för B2B-utbildningsavtal'
    ],
    kpier: ['Antal kursdeltagare', 'Kursnöjdhet (betyg)', 'Genomförandegrad (%)', 'Kostnad per kundanskaffning', 'Återkommande intäkter (MRR)'],
    risker: [
      { risk: 'Lågt genomförande bland deltagare', atgard: 'Korta moduler, gamification och regelbundna påminnelser.' },
      { risk: 'Kopiering av kursmaterial', atgard: 'Copyrightskydd, unika livekomponenter och personlig coaching.' },
      { risk: 'Snabb kunskapsförändring', atgard: 'Planera kvartalsvis uppdatering av material och håll dig á jour.' },
      { risk: 'Svag betalningsvilja för onlinekurser', atgard: 'Visa tydligt ROI, erbjud garantier och samla testimonials.' },
      { risk: 'Tekniska problem med plattform', atgard: 'Välj etablerad LMS, ha backup och support-process.' }
    ]
  },
  'Fastighet': {
    marknadStorlek: '280 miljarder SEK',
    tillvaxt: '3-5% per år',
    trender: [
      'Proptech och digitala fastighetstjänster växer snabbt',
      'Hållbara fastigheter och energieffektivisering i fokus',
      'Flexibla kontorslösningar och coworking',
      'Ökad transparens och digitalisering av transaktioner'
    ],
    konkurrenter: [
      { namn: 'Stora mäklarkedjor (Fastighetsbyrån, Svensk Fastighetsförmedling)', styrka: 'Varumärke och bred täckning', svaghet: 'Standardiserade tjänster' },
      { namn: 'Lokala mäklare och förvaltare', styrka: 'Lokal expertis', svaghet: 'Begränsade resurser' },
      { namn: 'Digitala plattformar (Hemnet, Booli)', styrka: 'Data och räckvidd', svaghet: 'Ingen personlig service' }
    ],
    swot: {
      styrkor: ['Höga transaktionsvärden ger god provision', 'Stabil marknad med långsiktiga tillgångar', 'Stor efterfrågan på bostäder i tillväxtorter', 'Möjlighet till passiva intäkter via förvaltning'],
      svagheter: ['Kapitalkrävande vid investeringar', 'Reglerad marknad med licenskrav', 'Konjunkturkänslighet', 'Lång säljcykel'],
      mojligheter: ['Proptech-lösningar och digitala tjänster', 'Förvaltning av Airbnb/korttidsuthyrning', 'Energioptimering och gröna certifieringar', 'Samarbete med byggföretag och banker'],
      hot: ['Räntehöjningar minskar köpkraft', 'Ökad reglering av bostadsmarknaden', 'Konjunkturnedgång och prisfall', 'Disruption från digitala mäklartjänster']
    },
    intaktsmodell: 'Mäklarprovision, förvaltningsavgifter, konsultarvoden och eventuellt egna fastighetsinvesteringar.',
    prisnivaer: { budget: 25000, standard: 50000, premium: 100000, enhet: 'kr/uppdrag' },
    fastaKostnader: [
      { namn: 'Kontorshyra', belopp: 10000 },
      { namn: 'Mäklarsystem & CRM', belopp: 3000 },
      { namn: 'Försäkringar', belopp: 4000 },
      { namn: 'Marknadsföring', belopp: 8000 },
      { namn: 'Bil & resor', belopp: 6000 },
      { namn: 'Bokföring & juridik', belopp: 3000 }
    ],
    rorligaKostnaderProcent: 25,
    marginProcent: 30,
    kanaler: [
      { namn: 'Hemnet & Booli (annonsering)', procent: 30 },
      { namn: 'Google Ads & SEO', procent: 20 },
      { namn: 'Lokala nätverk & rekommendationer', procent: 25 },
      { namn: 'Sociala medier (Instagram, Facebook)', procent: 15 },
      { namn: 'Samarbeten med banker & byggare', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Skaffa nödvändiga licenser och registreringar',
      'Vecka 3-4: Etablera kontor och digitala verktyg',
      'Vecka 5-6: Bygga nätverk med banker, jurister och byggföretag',
      'Vecka 7-8: Starta marknadsföring och skapa lokal synlighet',
      'Vecka 9-10: Genomför första uppdragen (värderingar, visningar)',
      'Vecka 11-12: Samla referenser och optimera processer'
    ],
    kpier: ['Antal uppdrag per månad', 'Genomsnittlig provision', 'Försäljningstid (dagar)', 'Kundnöjdhet', 'Marknadsandel lokalt'],
    risker: [
      { risk: 'Marknadsnedgång och prisfall', atgard: 'Diversifiera intäkter (förvaltning + mäkleri), ha finansiell buffert.' },
      { risk: 'Juridiska tvister', atgard: 'Professionell ansvarsförsäkring och juridisk rådgivning i alla avtal.' },
      { risk: 'Låg försäljningsvolym under lågkonjunktur', atgard: 'Erbjud uthyrning, förvaltning och rådgivning som komplement.' },
      { risk: 'Regulatoriska förändringar', atgard: 'Håll dig uppdaterad via branschorganisationer och juridiska nyhetsbrev.' },
      { risk: 'Konkurrens från digitala mäklare', atgard: 'Differentiera via personlig service, lokal expertis och mervärde.' }
    ]
  },
  'Transport & Logistik': {
    marknadStorlek: '200 miljarder SEK',
    tillvaxt: '3-4% per år',
    trender: [
      'E-handelns tillväxt driver last-mile-leveranser',
      'Elektrifiering av fordonsflottan',
      'Digitala fraktplattformar och realtidsspårning',
      'Hållbar logistik och gröna transporter'
    ],
    konkurrenter: [
      { namn: 'Stora logistikföretag (PostNord, DHL, Schenker)', styrka: 'Global infrastruktur och volymer', svaghet: 'Opersonlig service och rigida lösningar' },
      { namn: 'Lokala åkerier', styrka: 'Flexibilitet och lokal närvaro', svaghet: 'Begränsad teknik och räckvidd' },
      { namn: 'Gig-plattformar (Budbee, Instabox)', styrka: 'Teknisk innovation och snabbhet', svaghet: 'Osäkra arbetsvillkor och begränsat sortiment' }
    ],
    swot: {
      styrkor: ['Stabil efterfrågan (varor behöver alltid transporteras)', 'Möjlighet till nischning (kyla, express, tungt)', 'Skalbart med fler fordon', 'Långa kundrelationer vid avtal'],
      svagheter: ['Höga kapitalkostnader (fordon, bränsle)', 'Regulatorisk börda (körtider, ADR, etc.)', 'Beroende av bränslepriser', 'Förarbrist på marknaden'],
      mojligheter: ['Last-mile-leveranser för e-handel', 'Gröna transporter som premiumtjänst', 'Digitaliseringskonsulting för traditionella åkerier', 'Specialtransporter (medicin, konst, farligt gods)'],
      hot: ['Bränsleprishöjningar', 'Strängare utsläppsregler', 'Autonoma fordon på sikt', 'Prispress från stora aktörer']
    },
    intaktsmodell: 'Fraktintäkter per uppdrag, transportavtal med fasta volymer, logistiktjänster och lagerhållning.',
    prisnivaer: { budget: 500, standard: 1200, premium: 3000, enhet: 'kr/leverans' },
    fastaKostnader: [
      { namn: 'Fordonsleasing/avbetalning', belopp: 15000 },
      { namn: 'Försäkringar (fordon + gods)', belopp: 5000 },
      { namn: 'Drivmedel', belopp: 12000 },
      { namn: 'Service & underhåll', belopp: 4000 },
      { namn: 'Administrativ & digitala verktyg', belopp: 2000 },
      { namn: 'Telefon & IT', belopp: 1500 }
    ],
    rorligaKostnaderProcent: 40,
    marginProcent: 15,
    kanaler: [
      { namn: 'Direktförsäljning till företag', procent: 35 },
      { namn: 'Fraktplattformar (Shipmondo, Freightify)', procent: 25 },
      { namn: 'Google Ads & SEO', procent: 15 },
      { namn: 'Branschmässor & nätverk', procent: 15 },
      { namn: 'Partnerskap med e-handlare', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Skaffa nödvändiga tillstånd och licenser',
      'Vecka 3-4: Anskaffa eller leasa fordon, sätt upp spårningssystem',
      'Vecka 5-6: Kontakta lokala företag och e-handlare för avtal',
      'Vecka 7-8: Registrera på fraktplattformar och starta Google Ads',
      'Vecka 9-10: Genomför första leveranserna och optimera rutter',
      'Vecka 11-12: Samla kundomdömen och utvärdera lönsamhet per rutt'
    ],
    kpier: ['Antal leveranser per dag', 'Leveransprecision (%)', 'Kostnad per kilometer', 'Kundnöjdhet', 'Fyllnadsgrad fordon (%)'],
    risker: [
      { risk: 'Fordonsavbrott och mekaniska problem', atgard: 'Regelbundet underhåll, reservfordon eller hyravtal för nödsituationer.' },
      { risk: 'Trafikolyckor', atgard: 'Heltäckande försäkring, förarutbildning och GPS-övervakning.' },
      { risk: 'Bränsleprishöjningar', atgard: 'Bränsletillägg i avtal, ruttoptimering och övergång till el/gas.' },
      { risk: 'Godsskador under transport', atgard: 'Korrekt lastsäkring, godsförsäkring och skadehanteringsprocess.' },
      { risk: 'Förlust av nyckelkund', atgard: 'Diversifiera kundbasen, erbjud mervärde och regelbunden kundkontakt.' }
    ]
  },
  'Kreativa tj\u00e4nster': {
    marknadStorlek: '60 miljarder SEK',
    tillvaxt: '5-8% per år',
    trender: [
      'AI-assisterad design och content creation',
      'Video och rörligt material dominerar digital marknadsföring',
      'Personal branding och thought leadership',
      'UX/UI-design som affärskritisk kompetens'
    ],
    konkurrenter: [
      { namn: 'Stora reklambyråer', styrka: 'Helhetslösningar och stora kunder', svaghet: 'Dyra och långsamma processer' },
      { namn: 'Frilansare på plattformar (Fiverr, Upwork)', styrka: 'Låga priser och global tillgång', svaghet: 'Kvalitetsvariation och kommunikation' },
      { namn: 'Boutique-byråer', styrka: 'Kreativ kvalitet och personlig service', svaghet: 'Begränsad kapacitet' }
    ],
    swot: {
      styrkor: ['Låga startkostnader (dator + mjukvara)', 'Hög efterfrågan på visuellt innehåll', 'Möjlighet att arbeta remote globalt', 'Portfolio talar mer än CV'],
      svagheter: ['Subjektiv värdering av arbete', 'Tidsintensivt med revision-rundor', 'Svårt att skala utan personal', 'Ojämn orderingång'],
      mojligheter: ['AI-verktyg som produktivitetshöjare', 'Recurring revenue via retainer-avtal', 'Digitala produkter (mallar, presets, grafik)', 'Nischning inom specifik bransch'],
      hot: ['AI-genererat innehåll pressar priser', 'Prispress från globala frilansare', 'Snabbt föränderliga designtrender', 'Kunder som gör det själva med Canva etc.']
    },
    intaktsmodell: 'Projektbaserad kreativ produktion, retainer-avtal för löpande behov, försäljning av digitala mallar/resurser och eventuellt utbildning.',
    prisnivaer: { budget: 5000, standard: 15000, premium: 40000, enhet: 'kr/projekt' },
    fastaKostnader: [
      { namn: 'Creative Cloud & mjukvara', belopp: 1500 },
      { namn: 'Dator & utrustning (avskrivning)', belopp: 2000 },
      { namn: 'Kontorsplats/coworking', belopp: 3000 },
      { namn: 'Portfolio-hosting & domän', belopp: 500 },
      { namn: 'Marknadsföring', belopp: 3000 },
      { namn: 'Bokföring & admin', belopp: 1500 }
    ],
    rorligaKostnaderProcent: 15,
    marginProcent: 45,
    kanaler: [
      { namn: 'Portfolio & Behance/Dribbble', procent: 25 },
      { namn: 'Instagram & visuella plattformar', procent: 25 },
      { namn: 'LinkedIn & professionella nätverk', procent: 20 },
      { namn: 'Rekommendationer & mun-till-mun', procent: 20 },
      { namn: 'Kreativa plattformar (99designs, Fiverr Pro)', procent: 10 }
    ],
    aktiviteter90: [
      'Vecka 1-2: Bygg portfolio-site med 5-10 starka projekt',
      'Vecka 3-4: Etablera närvaro på Behance, Dribbble och Instagram',
      'Vecka 5-6: Kontakta befintligt nätverk och erbjud intro-priser',
      'Vecka 7-8: Starta innehållsproduktion som visar process och kunskap',
      'Vecka 9-10: Delta i kreativa communities och nätverksevent',
      'Vecka 11-12: Leverera första projekten och samla testimonials'
    ],
    kpier: ['Antal projekt per månad', 'Genomsnittligt projektvärde', 'Kundnöjdhet', 'Portfolio-trafik och förfrågningar', 'Beläggningsgrad (%)'],
    risker: [
      { risk: 'Scope creep och oändliga revisioner', atgard: 'Tydliga avtal med definierat antal revisioner och change request-process.' },
      { risk: 'Kopiering av kreativt arbete', atgard: 'Copyrightklausuler i avtal, vattenstämplar på utkast.' },
      { risk: 'AI-verktyg som pressar priser', atgard: 'Positionera som premium med mänsklig kreativitet och strategi.' },
      { risk: 'Utbrändhet från kreativt arbete', atgard: 'Balansera kreativa och administrativa uppgifter, ta regelbundna pauser.' },
      { risk: 'Sena betalningar', atgard: 'Kräv 50% förskott, tydliga betalningsvillkor och påminnelseautomatik.' }
    ]
  }
};

// ============================================================
// GENERATION LOGIC
// ============================================================

function generatePlan(input) {
  const bd = branschData[input.bransch];
  if (!bd) return null;

  const startkapital = parseInt(input.startkapital) || 100000;
  const antalGrundare = Math.min(10, Math.max(1, parseInt(input.antalGrundare) || 1));
  const fastaKostnaderTotal = bd.fastaKostnader.reduce((s, k) => s + k.belopp, 0);

  // Financial projections
  const ar1Intakt = Math.round(startkapital * (1 + bd.marginProcent / 100) * 2.5);
  const ar2Intakt = Math.round(ar1Intakt * 1.4);
  const ar3Intakt = Math.round(ar2Intakt * 1.3);

  const ar1Kostnad = Math.round(fastaKostnaderTotal * 12 + ar1Intakt * bd.rorligaKostnaderProcent / 100);
  const ar2Kostnad = Math.round(fastaKostnaderTotal * 12 * 1.05 + ar2Intakt * bd.rorligaKostnaderProcent / 100);
  const ar3Kostnad = Math.round(fastaKostnaderTotal * 12 * 1.1 + ar3Intakt * bd.rorligaKostnaderProcent / 100);

  const ar1Resultat = ar1Intakt - ar1Kostnad;
  const ar2Resultat = ar2Intakt - ar2Kostnad;
  const ar3Resultat = ar3Intakt - ar3Kostnad;

  const breakEvenManader = ar1Kostnad > 0 ? Math.ceil(ar1Kostnad / (ar1Intakt / 12)) : 12;

  const erfarenhetText = {
    'Ingen tidigare erfarenhet': 'Som nykomling i branschen',
    '1-3 \u00e5r i branschen': 'Med viss branscherfarenhet',
    '3-10 \u00e5r i branschen': 'Med solid branscherfarenhet',
    '10+ \u00e5r i branschen': 'Med gedigen branscherfarenhet'
  };

  const foretagsformInfo = {
    'Enskild firma': 'Enskild firma \u00e4r den enklaste f\u00f6retagsformen med l\u00e5ga kostnader och enkel administration, men med personligt ansvar f\u00f6r skulder.',
    'Aktiebolag': 'Aktiebolag ger begr\u00e4nsat personligt ansvar och h\u00f6gre trov\u00e4rdighet, men kr\u00e4ver 25 000 kr i aktiekapital och mer administration.',
    'Handelsbolag': 'Handelsbolag passar n\u00e4r tv\u00e5 eller fler driver verksamheten tillsammans, men alla del\u00e4gare \u00e4r personligt ansvariga.'
  };

  return {
    executiveSummary: generateExecutiveSummary(input, bd, erfarenhetText, foretagsformInfo, ar1Intakt, ar3Intakt),
    marknadsanalys: generateMarknadsanalys(input, bd),
    affarsmodell: generateAffarsmodell(input, bd, fastaKostnaderTotal, breakEvenManader, ar1Intakt),
    finansiellPrognos: generateFinansiellPrognos(input, bd, ar1Intakt, ar2Intakt, ar3Intakt, ar1Kostnad, ar2Kostnad, ar3Kostnad, ar1Resultat, ar2Resultat, ar3Resultat, startkapital, fastaKostnaderTotal),
    marknadsforing: generateMarknadsforing(input, bd, fastaKostnaderTotal),
    organisation: generateOrganisation(input, bd, antalGrundare)
  };
}

function generateExecutiveSummary(input, bd, erfarenhetText, foretagsformInfo, ar1Intakt, ar3Intakt) {
  const erfText = erfarenhetText[input.erfarenhet] || 'Med erfarenhet';
  const ffInfo = foretagsformInfo[input.foretagsform] || '';

  const sammanfattning = `${input.foretagsnamn} \u00e4r ett nytt f\u00f6retag inom ${input.bransch.toLowerCase()} som erbjuder ${input.affarside.toLowerCase()}. ${erfText} och med ett startkapital p\u00e5 ${formatSEK(input.startkapital)} positionerar sig f\u00f6retaget f\u00f6r att m\u00f6ta behoven hos ${input.malgrupp.toLowerCase()}.

F\u00f6retaget drivs som ${input.foretagsform.toLowerCase()} av ${input.antalGrundare} grundare. ${ffInfo}

Marknaden f\u00f6r ${input.bransch.toLowerCase()} i Sverige uppg\u00e5r till ${bd.marknadStorlek} med en \u00e5rlig tillv\u00e4xt p\u00e5 ${bd.tillvaxt}. Genom att fokusera p\u00e5 kvalitet, kundservice och en tydlig nischstrategi siktar ${input.foretagsnamn} p\u00e5 att n\u00e5 en oms\u00e4ttning p\u00e5 ${formatSEK(ar1Intakt)} redan f\u00f6rsta \u00e5ret, med m\u00e5let att v\u00e4xa till ${formatSEK(ar3Intakt)} inom tre \u00e5r.`;

  const vision = `Att bli den ledande akt\u00f6ren inom v\u00e5r nisch i ${input.bransch.toLowerCase()}-branschen, k\u00e4nd f\u00f6r kvalitet, innovation och kundtillfredsst\u00e4llelse.`;

  const mission = `Vi hj\u00e4lper ${input.malgrupp.toLowerCase()} genom att erbjuda ${input.affarside.toLowerCase()} med h\u00f6gsta kvalitet och personlig service.`;

  const usp = `${input.foretagsnamn} skiljer sig fr\u00e5n konkurrenterna genom att kombinera ${erfText.toLowerCase().replace('som ', '').replace('med ', '')} med ett genuint fokus p\u00e5 kundernas behov. Vi erbjuder inte bara en tj\u00e4nst \u2014 vi levererar en komplett l\u00f6sning anpassad efter varje kunds unika situation.`;

  return { sammanfattning, vision, mission, usp };
}

function generateMarknadsanalys(input, bd) {
  return {
    marknadStorlek: bd.marknadStorlek,
    tillvaxt: bd.tillvaxt,
    trender: bd.trender,
    malgrupp: input.malgrupp,
    konkurrenter: bd.konkurrenter,
    swot: bd.swot
  };
}

function generateAffarsmodell(input, bd, fastaKostnaderTotal, breakEvenManader, ar1Intakt) {
  const prisAlternativ = [
    { namn: 'Budget', pris: bd.prisnivaer.budget, enhet: bd.prisnivaer.enhet, beskrivning: 'Grundl\u00e4ggande tj\u00e4nst med fokus p\u00e5 prisk\u00e4nsliga kunder.' },
    { namn: 'Standard', pris: bd.prisnivaer.standard, enhet: bd.prisnivaer.enhet, beskrivning: 'V\u00e5rt popul\u00e4raste alternativ med bra balans mellan pris och kvalitet.' },
    { namn: 'Premium', pris: bd.prisnivaer.premium, enhet: bd.prisnivaer.enhet, beskrivning: 'Fullst\u00e4ndig tj\u00e4nst med extra kvalitet, snabbhet och personlig service.' }
  ];

  return {
    intaktsmodell: bd.intaktsmodell,
    prisAlternativ,
    fastaKostnader: bd.fastaKostnader,
    fastaKostnaderTotal,
    rorligaKostnaderProcent: bd.rorligaKostnaderProcent,
    breakEvenManader: Math.min(breakEvenManader, 36),
    breakEvenOmsattning: formatSEK(Math.round(fastaKostnaderTotal * 12 / (1 - bd.rorligaKostnaderProcent / 100)))
  };
}

function generateFinansiellPrognos(input, bd, ar1I, ar2I, ar3I, ar1K, ar2K, ar3K, ar1R, ar2R, ar3R, startkapital, fastaTotal) {
  const kassa0 = startkapital;
  const kassa1 = kassa0 + ar1R;
  const kassa2 = kassa1 + ar2R;
  const kassa3 = kassa2 + ar3R;

  return {
    intakter: [ar1I, ar2I, ar3I],
    kostnader: [ar1K, ar2K, ar3K],
    resultat: [ar1R, ar2R, ar3R],
    kassaflode: [kassa0, kassa1, kassa2, kassa3],
    fastaKostnaderAr: Math.round(fastaTotal * 12),
    rorligaKostnaderAr1: Math.round(ar1I * bd.rorligaKostnaderProcent / 100)
  };
}

function generateMarknadsforing(input, bd, fastaTotal) {
  const marknadsbudget = bd.fastaKostnader.find(k => k.namn.toLowerCase().includes('marknadsf'))?.belopp || 3000;
  return {
    kanaler: bd.kanaler,
    budgetPerManad: marknadsbudget,
    aktiviteter90: bd.aktiviteter90,
    kpier: bd.kpier
  };
}

function generateOrganisation(input, bd, antalGrundare) {
  const roller = [];
  if (antalGrundare === 1) {
    roller.push({ roll: 'VD & Grundare', ansvar: 'Strategi, f\u00f6rs\u00e4ljning, leverans och administration' });
  } else if (antalGrundare === 2) {
    roller.push({ roll: 'VD & Grundare 1', ansvar: 'Strategi, f\u00f6rs\u00e4ljning och kundrelationer' });
    roller.push({ roll: 'COO & Grundare 2', ansvar: 'Leverans, drift och administration' });
  } else if (antalGrundare <= 4) {
    roller.push({ roll: 'VD & Grundare', ansvar: '\u00d6vergripande strategi och aff\u00e4rsutveckling' });
    roller.push({ roll: 'F\u00f6rs\u00e4ljningschef', ansvar: 'Kundanskaffning och marknadsf\u00f6ring' });
    roller.push({ roll: 'Leveranschef', ansvar: 'Tj\u00e4nsteleverans och kvalitetss\u00e4kring' });
    if (antalGrundare === 4) roller.push({ roll: 'Ekonomi & Admin', ansvar: 'Ekonomi, HR och administration' });
  } else {
    roller.push({ roll: 'VD', ansvar: 'Strategi och ledarskap' });
    roller.push({ roll: 'F\u00f6rs\u00e4ljningschef', ansvar: 'F\u00f6rs\u00e4ljning och kundrelationer' });
    roller.push({ roll: 'Marknadschef', ansvar: 'Marknadsf\u00f6ring och varum\u00e4rke' });
    roller.push({ roll: 'Leveranschef', ansvar: 'Operativ verksamhet och leverans' });
    roller.push({ roll: 'Ekonomichef', ansvar: 'Ekonomi, budget och rapportering' });
    if (antalGrundare > 5) roller.push({ roll: 'HR-ansvarig', ansvar: 'Rekrytering och personalutveckling' });
  }

  const milstolpar = [
    { manad: 1, text: 'F\u00f6retagsregistrering och juridisk struktur p\u00e5 plats' },
    { manad: 2, text: 'Hemsida och marknadsf\u00f6ringsmaterial klart' },
    { manad: 3, text: 'F\u00f6rsta kunden signerad' },
    { manad: 4, text: 'Leveransprocess testad och optimerad' },
    { manad: 6, text: 'Uppn\u00e5 stabilt kundfl\u00f6de (5+ aktiva kunder)' },
    { manad: 8, text: 'Break-even p\u00e5 m\u00e5nadsbasis' },
    { manad: 10, text: 'F\u00f6rsta anst\u00e4llningen eller underkonsult engagerad' },
    { manad: 12, text: 'Utv\u00e4rdering av \u00e5r 1 och strategiplan f\u00f6r \u00e5r 2' }
  ];

  return {
    struktur: antalGrundare === 1 ? 'Solopreneur med m\u00f6jlighet att v\u00e4xa med underkonsulter' : `Team med ${antalGrundare} grundare och tydlig ansvarsf\u00f6rdelning`,
    roller,
    milstolpar,
    risker: bd.risker
  };
}

function formatSEK(num) {
  const n = parseInt(num) || 0;
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' kr';
}

// ============================================================
// HTML TEMPLATE
// ============================================================

function getHTML() {
  return `<!DOCTYPE html>
<html lang="sv">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Aff\u00e4rsplan-generator</title>
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif; background: #0a0a0a; color: #e0e0e0; line-height: 1.6; min-height: 100vh; }

.container { max-width: 960px; margin: 0 auto; padding: 20px; }

header { text-align: center; padding: 40px 0 30px; }
header h1 { font-size: 2rem; font-weight: 700; color: #fff; margin-bottom: 8px; }
header h1 span { color: #4ecdc4; }
header p { color: #888; font-size: 1rem; }

.card { background: #141414; border-radius: 12px; padding: 28px; margin-bottom: 20px; border: 1px solid #222; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
@media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; } }

.form-group { display: flex; flex-direction: column; }
.form-group.full { grid-column: 1 / -1; }
.form-group label { font-size: 0.85rem; color: #aaa; margin-bottom: 6px; font-weight: 500; }
.form-group input, .form-group select, .form-group textarea {
  background: #1a1a1a; border: 1px solid #333; border-radius: 8px; padding: 10px 14px;
  color: #e0e0e0; font-size: 0.95rem; font-family: inherit; transition: border-color 0.2s;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none; border-color: #4ecdc4;
}
.form-group textarea { resize: vertical; min-height: 80px; }
.form-group select { cursor: pointer; }
.form-group select option { background: #1a1a1a; }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 28px; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; font-family: inherit; }
.btn-primary { background: #4ecdc4; color: #0a0a0a; }
.btn-primary:hover { background: #3dbdb5; transform: translateY(-1px); }
.btn-primary:disabled { background: #333; color: #666; cursor: not-allowed; transform: none; }
.btn-secondary { background: #222; color: #e0e0e0; border: 1px solid #333; }
.btn-secondary:hover { background: #2a2a2a; }
.btn-sm { padding: 6px 14px; font-size: 0.8rem; }

.btn-row { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }
.btn-row-right { display: flex; gap: 10px; justify-content: flex-end; margin-top: 16px; }

#result { display: none; }

.tabs { display: flex; gap: 4px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 0; border-bottom: 1px solid #222; }
.tab { padding: 10px 18px; background: transparent; color: #888; border: none; border-bottom: 2px solid transparent; cursor: pointer; font-size: 0.85rem; font-weight: 500; white-space: nowrap; transition: all 0.2s; font-family: inherit; }
.tab:hover { color: #ccc; }
.tab.active { color: #4ecdc4; border-bottom-color: #4ecdc4; }

.tab-content { display: none; padding: 24px 0 0; }
.tab-content.active { display: block; }

.section-title { font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid #222; }
.subsection { margin-bottom: 24px; }
.subsection-title { font-size: 0.95rem; font-weight: 600; color: #4ecdc4; margin-bottom: 8px; }

.text-block { color: #ccc; margin-bottom: 16px; white-space: pre-wrap; }

.swot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
@media (max-width: 600px) { .swot-grid { grid-template-columns: 1fr; } }
.swot-box { background: #1a1a1a; border-radius: 8px; padding: 16px; border-left: 3px solid; }
.swot-box.styrkor { border-left-color: #4ecdc4; }
.swot-box.svagheter { border-left-color: #ff6b6b; }
.swot-box.mojligheter { border-left-color: #ffd93d; }
.swot-box.hot { border-left-color: #c084fc; }
.swot-box h4 { font-size: 0.85rem; font-weight: 700; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
.swot-box.styrkor h4 { color: #4ecdc4; }
.swot-box.svagheter h4 { color: #ff6b6b; }
.swot-box.mojligheter h4 { color: #ffd93d; }
.swot-box.hot h4 { color: #c084fc; }
.swot-box ul { list-style: none; }
.swot-box li { color: #bbb; font-size: 0.85rem; padding: 3px 0; padding-left: 12px; position: relative; }
.swot-box li::before { content: ''; position: absolute; left: 0; top: 10px; width: 5px; height: 5px; border-radius: 50%; }
.swot-box.styrkor li::before { background: #4ecdc4; }
.swot-box.svagheter li::before { background: #ff6b6b; }
.swot-box.mojligheter li::before { background: #ffd93d; }
.swot-box.hot li::before { background: #c084fc; }

.data-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
.data-table th, .data-table td { padding: 10px 14px; text-align: left; border-bottom: 1px solid #222; font-size: 0.9rem; }
.data-table th { color: #888; font-weight: 600; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; }
.data-table td { color: #ccc; }
.data-table tr:last-child td { border-bottom: none; }
.data-table .num { text-align: right; font-variant-numeric: tabular-nums; }
.data-table .total { font-weight: 700; color: #4ecdc4; border-top: 2px solid #333; }
.data-table .positive { color: #4ecdc4; }
.data-table .negative { color: #ff6b6b; }

.competitor-card { background: #1a1a1a; border-radius: 8px; padding: 14px 16px; margin-bottom: 10px; }
.competitor-card h4 { color: #fff; font-size: 0.9rem; margin-bottom: 6px; }
.competitor-card p { color: #999; font-size: 0.83rem; margin-bottom: 2px; }
.competitor-card span { color: #4ecdc4; font-weight: 500; }

.pris-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px; }
@media (max-width: 600px) { .pris-cards { grid-template-columns: 1fr; } }
.pris-card { background: #1a1a1a; border-radius: 8px; padding: 18px; text-align: center; border: 1px solid #222; }
.pris-card.highlight { border-color: #4ecdc4; }
.pris-card h4 { color: #fff; margin-bottom: 4px; }
.pris-card .price { font-size: 1.5rem; font-weight: 700; color: #4ecdc4; margin: 8px 0; }
.pris-card .price small { font-size: 0.7rem; color: #888; }
.pris-card p { color: #999; font-size: 0.8rem; }

.kanal-bar { margin-bottom: 10px; }
.kanal-bar .label-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
.kanal-bar .label-row span { font-size: 0.85rem; color: #ccc; }
.kanal-bar .label-row .pct { color: #4ecdc4; font-weight: 600; }
.kanal-bar .bar-bg { height: 8px; background: #1a1a1a; border-radius: 4px; overflow: hidden; }
.kanal-bar .bar-fill { height: 100%; background: #4ecdc4; border-radius: 4px; transition: width 0.6s ease; }

.timeline { position: relative; padding-left: 24px; margin-bottom: 20px; }
.timeline::before { content: ''; position: absolute; left: 7px; top: 4px; bottom: 4px; width: 2px; background: #222; }
.timeline-item { position: relative; margin-bottom: 16px; }
.timeline-item::before { content: ''; position: absolute; left: -20px; top: 6px; width: 10px; height: 10px; border-radius: 50%; background: #4ecdc4; border: 2px solid #0a0a0a; }
.timeline-item h4 { color: #4ecdc4; font-size: 0.8rem; margin-bottom: 2px; }
.timeline-item p { color: #ccc; font-size: 0.85rem; }

.risk-item { background: #1a1a1a; border-radius: 8px; padding: 14px 16px; margin-bottom: 10px; border-left: 3px solid #ff6b6b; }
.risk-item h4 { color: #ff6b6b; font-size: 0.85rem; margin-bottom: 4px; }
.risk-item p { color: #999; font-size: 0.83rem; }
.risk-item .atgard { color: #4ecdc4; }

.list-items { list-style: none; margin-bottom: 16px; }
.list-items li { color: #ccc; font-size: 0.88rem; padding: 6px 0; padding-left: 16px; position: relative; border-bottom: 1px solid #1a1a1a; }
.list-items li::before { content: ''; position: absolute; left: 0; top: 13px; width: 6px; height: 6px; border-radius: 50%; background: #4ecdc4; }

.loader { display: none; text-align: center; padding: 40px; }
.loader.show { display: block; }
.spinner { width: 40px; height: 40px; border: 3px solid #222; border-top-color: #4ecdc4; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 16px; }
@keyframes spin { to { transform: rotate(360deg); } }
.loader p { color: #888; }

.highlight-box { background: #1a1a1a; border-radius: 8px; padding: 16px; margin-bottom: 16px; border: 1px solid #222; }
.highlight-box .label { font-size: 0.8rem; color: #888; margin-bottom: 4px; }
.highlight-box .value { font-size: 1.1rem; font-weight: 700; color: #4ecdc4; }
.highlights-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px; }

.copy-toast { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%); background: #4ecdc4; color: #0a0a0a; padding: 10px 24px; border-radius: 8px; font-weight: 600; font-size: 0.9rem; opacity: 0; transition: opacity 0.3s; pointer-events: none; z-index: 999; }
.copy-toast.show { opacity: 1; }

@media print {
  body { background: #fff; color: #111; }
  .card { border: 1px solid #ddd; background: #fff; break-inside: avoid; }
  .tabs, .btn-row, .btn-row-right, header p, #formCard, .loader, .copy-toast { display: none !important; }
  #result { display: block !important; }
  .tab-content { display: block !important; page-break-inside: avoid; margin-bottom: 30px; padding-top: 10px; }
  .section-title { color: #111; border-bottom-color: #ddd; }
  .subsection-title { color: #2a9d8f; }
  .text-block { color: #333; }
  .data-table th { color: #555; }
  .data-table td { color: #333; }
  .data-table .positive { color: #2a9d8f; }
  .data-table .negative { color: #e63946; }
  .swot-box { background: #f8f8f8; }
  .swot-box h4 { color: #333 !important; }
  .swot-box li { color: #444; }
  .competitor-card, .pris-card, .risk-item, .highlight-box { background: #f8f8f8; border-color: #ddd; }
  .competitor-card h4, .pris-card h4 { color: #111; }
  .pris-card .price { color: #2a9d8f; }
  .risk-item h4 { color: #e63946; }
  .kanal-bar .bar-bg { background: #eee; }
  .kanal-bar .bar-fill { background: #2a9d8f; }
  .timeline::before { background: #ddd; }
  .timeline-item::before { background: #2a9d8f; border-color: #fff; }
  .timeline-item h4 { color: #2a9d8f; }
  .timeline-item p { color: #333; }
  @page { size: A4; margin: 20mm; }
  header h1 { color: #111; }
  header h1 span { color: #2a9d8f; }

  #result .card { box-shadow: none; }
  #printHeader { display: block !important; text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2a9d8f; padding-bottom: 10px; }
  #printHeader h1 { font-size: 1.6rem; color: #111; }
  #printHeader p { color: #555; font-size: 0.9rem; }
}
#printHeader { display: none; }
</style>
</head>
<body>
<div class="container">
  <header>
    <h1><span>AI</span> Aff\u00e4rsplan-generator</h1>
    <p>Skapa en komplett aff\u00e4rsplan p\u00e5 n\u00e5gra sekunder. Fyll i dina uppgifter nedan.</p>
  </header>

  <div class="card" id="formCard">
    <form id="planForm">
      <div class="form-grid">
        <div class="form-group">
          <label for="foretagsnamn">F\u00f6retagsnamn</label>
          <input type="text" id="foretagsnamn" name="foretagsnamn" placeholder="T.ex. Nordisk Teknik AB" required>
        </div>
        <div class="form-group">
          <label for="bransch">Bransch</label>
          <select id="bransch" name="bransch" required>
            <option value="">V\u00e4lj bransch...</option>
            <option value="Bygg & Hantverk">Bygg & Hantverk</option>
            <option value="IT & Tech">IT & Tech</option>
            <option value="Restaurang & Caf\u00e9">Restaurang & Caf\u00e9</option>
            <option value="H\u00e4lsa & Sk\u00f6nhet">H\u00e4lsa & Sk\u00f6nhet</option>
            <option value="E-handel">E-handel</option>
            <option value="Konsult & R\u00e5dgivning">Konsult & R\u00e5dgivning</option>
            <option value="Utbildning">Utbildning</option>
            <option value="Fastighet">Fastighet</option>
            <option value="Transport & Logistik">Transport & Logistik</option>
            <option value="Kreativa tj\u00e4nster">Kreativa tj\u00e4nster</option>
          </select>
        </div>
        <div class="form-group full">
          <label for="affarside">Aff\u00e4rsid\u00e9</label>
          <textarea id="affarside" name="affarside" placeholder="Beskriv din produkt eller tj\u00e4nst..." required></textarea>
        </div>
        <div class="form-group full">
          <label for="malgrupp">M\u00e5lgrupp</label>
          <textarea id="malgrupp" name="malgrupp" placeholder="Vem \u00e4r dina kunder? T.ex. sm\u00e5f\u00f6retagare, privatpersoner, familjer..." required></textarea>
        </div>
        <div class="form-group">
          <label for="startkapital">Startkapital (SEK)</label>
          <input type="number" id="startkapital" name="startkapital" placeholder="T.ex. 100000" min="0" required>
        </div>
        <div class="form-group">
          <label for="foretagsform">F\u00f6retagsform</label>
          <select id="foretagsform" name="foretagsform" required>
            <option value="">V\u00e4lj...</option>
            <option value="Enskild firma">Enskild firma</option>
            <option value="Aktiebolag">Aktiebolag</option>
            <option value="Handelsbolag">Handelsbolag</option>
          </select>
        </div>
        <div class="form-group">
          <label for="erfarenhet">Erfarenhet</label>
          <select id="erfarenhet" name="erfarenhet" required>
            <option value="">V\u00e4lj...</option>
            <option value="Ingen tidigare erfarenhet">Ingen tidigare erfarenhet</option>
            <option value="1-3 \u00e5r i branschen">1-3 \u00e5r i branschen</option>
            <option value="3-10 \u00e5r i branschen">3-10 \u00e5r i branschen</option>
            <option value="10+ \u00e5r i branschen">10+ \u00e5r i branschen</option>
          </select>
        </div>
        <div class="form-group">
          <label for="antalGrundare">Antal grundare</label>
          <input type="number" id="antalGrundare" name="antalGrundare" placeholder="1" min="1" max="10" value="1" required>
        </div>
      </div>
      <div class="btn-row">
        <button type="submit" class="btn btn-primary" id="generateBtn">Generera aff\u00e4rsplan</button>
      </div>
    </form>
  </div>

  <div class="loader" id="loader">
    <div class="spinner"></div>
    <p>Genererar din aff\u00e4rsplan...</p>
  </div>

  <div id="result">
    <div id="printHeader">
      <h1 id="printTitle"></h1>
      <p id="printSubtitle"></p>
    </div>

    <div class="card">
      <div class="btn-row" style="margin-top:0; margin-bottom:16px; justify-content: space-between; align-items: center;">
        <div class="tabs" id="tabs"></div>
        <div style="display:flex; gap:8px; flex-shrink:0;">
          <button class="btn btn-secondary btn-sm" onclick="copyAll()">Kopiera allt</button>
          <button class="btn btn-secondary btn-sm" onclick="window.print()">Skriv ut</button>
          <button class="btn btn-secondary btn-sm" onclick="showForm()">Ny plan</button>
        </div>
      </div>

      <div id="tabContents"></div>
    </div>
  </div>
</div>
<div class="copy-toast" id="toast">Kopierad!</div>

<script>
const TABS = [
  { id: 'summary', label: 'Executive Summary' },
  { id: 'market', label: 'Marknadsanalys' },
  { id: 'model', label: 'Aff\u00e4rsmodell' },
  { id: 'finance', label: 'Finansiell Prognos' },
  { id: 'marketing', label: 'Marknadsf\u00f6ring' },
  { id: 'org', label: 'Organisation' }
];

let currentPlan = null;
let currentInput = null;

// Load saved data
try {
  const saved = localStorage.getItem('affarsPlanInput');
  if (saved) {
    const data = JSON.parse(saved);
    window.addEventListener('DOMContentLoaded', () => {
      Object.keys(data).forEach(k => {
        const el = document.getElementById(k);
        if (el) el.value = data[k];
      });
    });
  }
} catch(e) {}

document.getElementById('planForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const input = {
    foretagsnamn: form.foretagsnamn.value.trim(),
    affarside: form.affarside.value.trim(),
    bransch: form.bransch.value,
    malgrupp: form.malgrupp.value.trim(),
    startkapital: form.startkapital.value,
    foretagsform: form.foretagsform.value,
    erfarenhet: form.erfarenhet.value,
    antalGrundare: form.antalGrundare.value
  };

  // Save to localStorage
  try { localStorage.setItem('affarsPlanInput', JSON.stringify(input)); } catch(e) {}

  document.getElementById('formCard').style.display = 'none';
  document.getElementById('loader').classList.add('show');
  document.getElementById('result').style.display = 'none';

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    });
    const plan = await res.json();

    // Simulate brief loading for UX
    await new Promise(r => setTimeout(r, 800));

    currentPlan = plan;
    currentInput = input;
    renderPlan(plan, input);
  } catch(err) {
    alert('Ett fel uppstod. F\u00f6rs\u00f6k igen.');
    showForm();
  }
});

function showForm() {
  document.getElementById('formCard').style.display = 'block';
  document.getElementById('result').style.display = 'none';
  document.getElementById('loader').classList.remove('show');
}

function renderPlan(plan, input) {
  document.getElementById('loader').classList.remove('show');
  document.getElementById('result').style.display = 'block';
  document.getElementById('printTitle').textContent = input.foretagsnamn + ' \u2014 Aff\u00e4rsplan';
  document.getElementById('printSubtitle').textContent = 'Genererad ' + new Date().toLocaleDateString('sv-SE') + ' | ' + input.bransch + ' | ' + input.foretagsform;

  // Render tabs
  const tabsEl = document.getElementById('tabs');
  tabsEl.innerHTML = TABS.map((t, i) =>
    '<button class="tab' + (i === 0 ? ' active' : '') + '" data-tab="' + t.id + '" onclick="switchTab(\\''+t.id+'\\')">'+t.label+'</button>'
  ).join('');

  const contents = document.getElementById('tabContents');
  contents.innerHTML = '';

  // Tab 1: Executive Summary
  contents.innerHTML += '<div class="tab-content active" id="tab-summary">' +
    sectionTitle('Executive Summary') +
    copyBtnHtml('summary') +
    subsection('Sammanfattning', '<div class="text-block">' + esc(plan.executiveSummary.sammanfattning) + '</div>') +
    subsection('Vision', '<div class="text-block">' + esc(plan.executiveSummary.vision) + '</div>') +
    subsection('Mission', '<div class="text-block">' + esc(plan.executiveSummary.mission) + '</div>') +
    subsection('Unik f\u00f6rs\u00e4ljningspoäng (USP)', '<div class="text-block">' + esc(plan.executiveSummary.usp) + '</div>') +
  '</div>';

  // Tab 2: Marknadsanalys
  const ma = plan.marknadsanalys;
  contents.innerHTML += '<div class="tab-content" id="tab-market">' +
    sectionTitle('Marknadsanalys') +
    copyBtnHtml('market') +
    subsection('Bransch\u00f6versikt',
      '<div class="highlights-row">' +
        highlightBox('Marknadsst\u00f6rlek', ma.marknadStorlek) +
        highlightBox('Tillv\u00e4xt', ma.tillvaxt) +
      '</div>' +
      subsectionInner('Trender', '<ul class="list-items">' + ma.trender.map(t => '<li>'+esc(t)+'</li>').join('') + '</ul>')
    ) +
    subsection('M\u00e5lgruppsanalys', '<div class="text-block">M\u00e5lgrupp: ' + esc(ma.malgrupp) + '</div>') +
    subsection('Konkurrentanalys', ma.konkurrenter.map(k =>
      '<div class="competitor-card"><h4>'+esc(k.namn)+'</h4><p><span>Styrka:</span> '+esc(k.styrka)+'</p><p><span>Svaghet:</span> '+esc(k.svaghet)+'</p></div>'
    ).join('')) +
    subsection('SWOT-analys',
      '<div class="swot-grid">' +
        swotBox('Styrkor', 'styrkor', ma.swot.styrkor) +
        swotBox('Svagheter', 'svagheter', ma.swot.svagheter) +
        swotBox('M\u00f6jligheter', 'mojligheter', ma.swot.mojligheter) +
        swotBox('Hot', 'hot', ma.swot.hot) +
      '</div>'
    ) +
  '</div>';

  // Tab 3: Affärsmodell
  const am = plan.affarsmodell;
  contents.innerHTML += '<div class="tab-content" id="tab-model">' +
    sectionTitle('Aff\u00e4rsmodell & Priss\u00e4ttning') +
    copyBtnHtml('model') +
    subsection('Int\u00e4ktsmodell', '<div class="text-block">' + esc(am.intaktsmodell) + '</div>') +
    subsection('Prisstrategier',
      '<div class="pris-cards">' +
        am.prisAlternativ.map((p, i) =>
          '<div class="pris-card' + (i === 1 ? ' highlight' : '') + '"><h4>'+esc(p.namn)+'</h4><div class="price">'+fmtN(p.pris)+' <small>'+esc(p.enhet)+'</small></div><p>'+esc(p.beskrivning)+'</p></div>'
        ).join('') +
      '</div>'
    ) +
    subsection('Kostnadskalkyl (m\u00e5nad)',
      '<table class="data-table"><thead><tr><th>Kostnadspost</th><th class="num">Belopp/m\u00e5n</th></tr></thead><tbody>' +
        am.fastaKostnader.map(k => '<tr><td>'+esc(k.namn)+'</td><td class="num">'+fmtSEK(k.belopp)+'</td></tr>').join('') +
        '<tr class="total"><td>Totalt fasta kostnader</td><td class="num">'+fmtSEK(am.fastaKostnaderTotal)+'</td></tr>' +
        '<tr><td>R\u00f6rliga kostnader</td><td class="num">'+am.rorligaKostnaderProcent+'% av int\u00e4kter</td></tr>' +
      '</tbody></table>'
    ) +
    subsection('Break-even analys',
      '<div class="highlights-row">' +
        highlightBox('Break-even tid', am.breakEvenManader + ' m\u00e5nader') +
        highlightBox('Break-even oms\u00e4ttning (\u00e5r)', am.breakEvenOmsattning) +
      '</div>'
    ) +
  '</div>';

  // Tab 4: Finansiell prognos
  const fp = plan.finansiellPrognos;
  contents.innerHTML += '<div class="tab-content" id="tab-finance">' +
    sectionTitle('Finansiell Prognos (3 \u00e5r)') +
    copyBtnHtml('finance') +
    subsection('Resultatr\u00e4kning',
      '<table class="data-table"><thead><tr><th></th><th class="num">\u00c5r 1</th><th class="num">\u00c5r 2</th><th class="num">\u00c5r 3</th></tr></thead><tbody>' +
        '<tr><td>Int\u00e4kter</td><td class="num">'+fmtSEK(fp.intakter[0])+'</td><td class="num">'+fmtSEK(fp.intakter[1])+'</td><td class="num">'+fmtSEK(fp.intakter[2])+'</td></tr>' +
        '<tr><td>Kostnader</td><td class="num">'+fmtSEK(fp.kostnader[0])+'</td><td class="num">'+fmtSEK(fp.kostnader[1])+'</td><td class="num">'+fmtSEK(fp.kostnader[2])+'</td></tr>' +
        '<tr class="total"><td>Resultat</td><td class="num '+(fp.resultat[0]>=0?'positive':'negative')+'">'+fmtSEK(fp.resultat[0])+'</td><td class="num '+(fp.resultat[1]>=0?'positive':'negative')+'">'+fmtSEK(fp.resultat[1])+'</td><td class="num '+(fp.resultat[2]>=0?'positive':'negative')+'">'+fmtSEK(fp.resultat[2])+'</td></tr>' +
      '</tbody></table>'
    ) +
    subsection('Kostnadsf\u00f6rdelning \u00c5r 1',
      '<table class="data-table"><thead><tr><th>Typ</th><th class="num">Belopp</th></tr></thead><tbody>' +
        '<tr><td>Fasta kostnader</td><td class="num">'+fmtSEK(fp.fastaKostnaderAr)+'</td></tr>' +
        '<tr><td>R\u00f6rliga kostnader</td><td class="num">'+fmtSEK(fp.rorligaKostnaderAr1)+'</td></tr>' +
        '<tr class="total"><td>Totalt</td><td class="num">'+fmtSEK(fp.kostnader[0])+'</td></tr>' +
      '</tbody></table>'
    ) +
    subsection('Kassafl\u00f6desprognos',
      '<table class="data-table"><thead><tr><th></th><th class="num">Start</th><th class="num">Slut \u00c5r 1</th><th class="num">Slut \u00c5r 2</th><th class="num">Slut \u00c5r 3</th></tr></thead><tbody>' +
        '<tr class="total"><td>Kassa</td><td class="num">'+fmtSEK(fp.kassaflode[0])+'</td><td class="num '+(fp.kassaflode[1]>=0?'positive':'negative')+'">'+fmtSEK(fp.kassaflode[1])+'</td><td class="num '+(fp.kassaflode[2]>=0?'positive':'negative')+'">'+fmtSEK(fp.kassaflode[2])+'</td><td class="num '+(fp.kassaflode[3]>=0?'positive':'negative')+'">'+fmtSEK(fp.kassaflode[3])+'</td></tr>' +
      '</tbody></table>'
    ) +
  '</div>';

  // Tab 5: Marknadsföring
  const mk = plan.marknadsforing;
  contents.innerHTML += '<div class="tab-content" id="tab-marketing">' +
    sectionTitle('Marknadsf\u00f6ringsstrategi') +
    copyBtnHtml('marketing') +
    subsection('Kanalstrategi',
      '<div class="highlights-row">' + highlightBox('M\u00e5nadsbudget', fmtSEK(mk.budgetPerManad)) + '</div>' +
      mk.kanaler.map(k =>
        '<div class="kanal-bar"><div class="label-row"><span>'+esc(k.namn)+'</span><span class="pct">'+k.procent+'%</span></div><div class="bar-bg"><div class="bar-fill" style="width:'+k.procent+'%"></div></div></div>'
      ).join('')
    ) +
    subsection('Aktivitetsplan f\u00f6rsta 90 dagarna',
      '<ul class="list-items">' + mk.aktiviteter90.map(a => '<li>'+esc(a)+'</li>').join('') + '</ul>'
    ) +
    subsection('KPI:er att m\u00e4ta',
      '<ul class="list-items">' + mk.kpier.map(k => '<li>'+esc(k)+'</li>').join('') + '</ul>'
    ) +
  '</div>';

  // Tab 6: Organisation
  const org = plan.organisation;
  contents.innerHTML += '<div class="tab-content" id="tab-org">' +
    sectionTitle('Organisation & Milstolpar') +
    copyBtnHtml('org') +
    subsection('Organisationsstruktur', '<div class="text-block">' + esc(org.struktur) + '</div>') +
    subsection('Roller och ansvar',
      '<table class="data-table"><thead><tr><th>Roll</th><th>Ansvar</th></tr></thead><tbody>' +
        org.roller.map(r => '<tr><td>'+esc(r.roll)+'</td><td>'+esc(r.ansvar)+'</td></tr>').join('') +
      '</tbody></table>'
    ) +
    subsection('Milstolpar 12 m\u00e5nader',
      '<div class="timeline">' +
        org.milstolpar.map(m =>
          '<div class="timeline-item"><h4>M\u00e5nad '+m.manad+'</h4><p>'+esc(m.text)+'</p></div>'
        ).join('') +
      '</div>'
    ) +
    subsection('Risker och \u00e5tg\u00e4rder',
      org.risker.map(r =>
        '<div class="risk-item"><h4>'+esc(r.risk)+'</h4><p class="atgard">'+esc(r.atgard)+'</p></div>'
      ).join('')
    ) +
  '</div>';
}

function switchTab(id) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === id));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.toggle('active', t.id === 'tab-'+id));
}

function sectionTitle(text) { return '<h3 class="section-title">'+text+'</h3>'; }
function subsection(title, content) { return '<div class="subsection"><h4 class="subsection-title">'+title+'</h4>'+content+'</div>'; }
function subsectionInner(title, content) { return '<h4 class="subsection-title" style="margin-top:12px">'+title+'</h4>'+content; }
function highlightBox(label, value) { return '<div class="highlight-box"><div class="label">'+label+'</div><div class="value">'+value+'</div></div>'; }
function swotBox(title, cls, items) {
  return '<div class="swot-box '+cls+'"><h4>'+title+'</h4><ul>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul></div>';
}
function copyBtnHtml(tabId) {
  return '<div class="btn-row-right"><button class="btn btn-secondary btn-sm" onclick="copyTab(\\''+tabId+'\\')">Kopiera denna flik</button></div>';
}

function esc(s) { if (!s) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function fmtN(n) { return Number(n).toLocaleString('sv-SE'); }
function fmtSEK(n) { return Number(n).toLocaleString('sv-SE') + ' kr'; }

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg || 'Kopierad!';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

function getTabText(tabId) {
  const el = document.getElementById('tab-' + tabId);
  if (!el) return '';
  // Get text content, clean up whitespace
  let text = el.innerText || el.textContent || '';
  // Remove "Kopiera denna flik" button text
  text = text.replace(/Kopiera denna flik/g, '').trim();
  return text;
}

function copyTab(tabId) {
  const text = getTabText(tabId);
  navigator.clipboard.writeText(text).then(() => showToast('Flik kopierad!'));
}

function copyAll() {
  const allText = TABS.map(t => {
    const text = getTabText(t.id);
    return '=== ' + t.label.toUpperCase() + ' ===\\n\\n' + text;
  }).join('\\n\\n\\n');

  const header = currentInput ? currentInput.foretagsnamn + ' \u2014 Aff\u00e4rsplan\\nGenererad ' + new Date().toLocaleDateString('sv-SE') + '\\n\\n' : '';
  navigator.clipboard.writeText(header + allText).then(() => showToast('Hela planen kopierad!'));
}
</script>
</body>
</html>`;
}

// ============================================================
// SERVER
// ============================================================

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/generate') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const input = JSON.parse(body);
        const plan = generatePlan(input);
        if (!plan) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Ogiltig bransch' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(plan));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(getHTML());
  }
});

server.listen(PORT, () => {
  console.log(`AI Affarsplan-generator running on http://localhost:${PORT}`);
});
