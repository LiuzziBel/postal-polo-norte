/* =========================================================
   Correo del Polo Norte · lógica + multiidioma (ES / EN / PT)
   Todo ocurre en el navegador: no se guarda ni envía ningún dato.
   ========================================================= */
(() => {
  // === CONFIGURACIÓN COMERCIAL (tienda oficial LibelCraft en Etsy) ===
  const ETSY_KIT_URL = 'https://www.etsy.com/shop/LibelCraft';
  const BUY_PASS_URL = 'https://www.etsy.com/listing/4634778666';
  // true = pide Pase Dorado (clave mágica o QR del PDF); false = acceso abierto gratuito
  const REQUIRE_PASS = true;
  const VALID_PASSES = ['POLONORTE26', 'NORTHPOLE26', 'NATAL26', 'LIBELNAVIDAD26', 'ELFOS2026'];

  const I18N = {
    es: {
      locale: 'es-AR',
      title: 'Correo del Polo Norte · Carta a Papá Noel',
      gateKicker: '★ Correo Oficial del Polo Norte ★',
      gateTitle: 'Pase Dorado del Polo Norte',
      gateSub: 'Ingresá la clave mágica de tu Pase Dorado para abrir las puertas de la Fábrica de Juguetes.',
      gatePh: 'CLAVE DE TU PASE',
      gateBtn: '✨ Abrir la Oficina Postal',
      gateErr: 'Esa clave mágica no coincide. Revisá tu Pase Dorado ✨',
      gateNoPass: '¿Todavía no tenés tu Pase Dorado?',
      gateBuyCta: 'Conseguilo con el Kit Navideño acá ➜',
      wsLiveBadge: '● EN VIVO · FÁBRICA DE JUGUETES DEL POLO NORTE',
      calHead: 'NAVIDAD', calPrefix: 'FALTAN', calSuffix: 'DÍAS',
      elfWelcome: 'Somos los elfos encargados de llevar tu carta al Polo Norte para entregársela a Papá Noel',
      elfWelcomeVip: (n) => `¡Hola ${n}! Somos los elfos encargados de llevar tu carta al Polo Norte para entregársela a Papá Noel`,
      introKicker: '★ Correo Oficial del Polo Norte ★',
      introH1Top: 'Oficina Postal',
      introH1Sub: 'de Papá Noel',
      startBtn: '✉ Escribir mi carta',
      letterHint: 'Hacé clic en el sobre para escribir tu carta',
      mapStop1: 'Montañas y océanos',
      mapStop2: 'Aurora boreal',
      stampExpress: 'ENTREGA ESPECIAL',
      lpmRing: 'CORREO POLO NORTE ★ EXPRESS ★',
      flapRing: 'POLO NORTE ★ CORREO NAVIDEÑO ★',
      envBackMark: '★ CORREO OFICIAL DEL POLO NORTE · VÍA AÉREA ★',
      letterKicker: 'Oficina Postal de Papá Noel · Círculo Polar Ártico',
      letterHead: 'Querido Papá Noel:',
      rowName: 'Me llamo', rowAge1: 'tengo', rowAge2: 'años y vivo en',
      phName: 'tu nombre', phCity: 'tu ciudad',
      msgLabel: 'Te quiero contar que…', phMsg: 'Escribí acá lo que quieras contarle a Papá Noel',
      wishesLabel: 'Mis deseos para esta Navidad son:',
      phWish: ['deseo n° 1', 'deseo n° 2', 'deseo n° 3'],
      behavedLabel: 'Este año me porté…',
      behaved0: '¡Muy, muy bien!', behaved1: 'Bien', behaved2: 'Estoy mejorando 😊',
      behavedPhrase: ['¡muy, muy bien!', 'bien', 'cada día un poquito mejor'],
      sigWithLove: 'Con cariño,', foldBtn: 'Doblar mi carta ➜',
      errName: 'Papá Noel necesita saber tu nombre ✨',
      errWish: '¡Contale al menos un deseo! ⭐',
      envLetterTxt: 'Querido Papá Noel…',
      addrFrom: 'Remitente:', addrTo: 'Correo Express de Renos · Para:', santaName: 'Papá Noel',
      santaAddr: 'Oficina Postal del Polo Norte<br>Círculo Polar Ártico ❄',
      stampHint: 'Pegá tu<br>estampilla',
      pmRing: 'POLO NORTE ★ CORREO MÁGICO ★',
      envSaving: 'Guardando tu carta en el sobre…',
      envSeal: 'Cerrá tu sobre con un sello mágico',
      envStamp: 'Ahora elegí y pegá tu estampilla',
      envReady: '¡Tu carta está lista para viajar!',
      envFly: '¡Allá va!',
      pickSeal: 'Elegí tu sello de lacre:',
      pickStamp: 'Elegí tu estampilla para pegar en el sobre:',
      sendBtn: '🦌 Enviar al Polo Norte',
      trackKicker: 'Seguimiento mágico',
      routeHome: 'Tu casa', routePole: 'Polo Norte',
      step0: 'Los elfos carteros recogieron tu carta',
      step1: 'Volando sobre montañas y océanos',
      step2: 'Atravesando la aurora boreal',
      step3: '¡Llegó al taller de Papá Noel!',
      kmLeft: 'km para llegar',
      certKicker: 'Polo Norte · Taller de Papá Noel',
      certTitle: '¡Carta recibida!',
      certText: (n, date, time) => `Certificamos que la carta de <b>${n}</b> llegó sana y salva al Polo Norte el <b>${date}</b> a las <b>${time}</b>.`,
      certWishesTitle: 'Deseos anotados en el Libro Mágico:',
      certBehaved: (n, b) => `Los elfos confirmaron que este año ${n} se portó ${b}`,
      elfRole: 'Jefe de Elfos Carteros',
      certNumLbl: 'Carta N°',
      printBtn: '🖨 Guardar mi certificado',
      againBtn: '✉ Escribir otra carta',
      certDays: (d) => `Papá Noel lee todas las cartas antes de Nochebuena. ¡Faltan <b class="daysLeft">${d}</b> noches!`,
      parentsKicker: '★ Para mamá y papá · Papelería imprimible ★',
      parentsText: '¿Te gustaron estas acuarelas? Imprimí en casa el Kit Navideño a juego: tags para regalos, tarjetas, postales, individuales de mesa y certificado de la Lista Buena.',
      parentsCta: 'Ver Kit Imprimible Navidad Vintage ➜',
      credit: 'Hecho con cariño por <a href="https://libelcraft.com" target="_blank" rel="noopener">Libelcraft</a>'
    },
    en: {
      locale: 'en-US',
      title: 'North Pole Post · Letter to Santa Claus',
      gateKicker: '★ Official North Pole Mail ★',
      gateTitle: 'North Pole Golden Pass',
      gateSub: 'Enter the magic code from your Golden Pass to unlock the doors of the Elves’ Toy Workshop.',
      gatePh: 'YOUR PASS CODE',
      gateBtn: '✨ Open the Post Office',
      gateErr: 'That magic code didn’t match. Please check your Golden Pass ✨',
      gateNoPass: 'Don’t have a Golden Pass yet?',
      gateBuyCta: 'Get your Golden Pass + Printable Kit here ➜',
      wsLiveBadge: '● LIVE · NORTH POLE TOY FACTORY',
      calHead: 'CHRISTMAS', calPrefix: 'ONLY', calSuffix: 'DAYS',
      elfWelcome: 'We are the elves in charge of carrying your letter to the North Pole to deliver it to Santa Claus',
      elfWelcomeVip: (n) => `Hi ${n}! We are the elves in charge of carrying your letter to the North Pole to deliver it to Santa Claus`,
      introKicker: '★ Official North Pole Mail ★',
      introH1Top: 'Post Office',
      introH1Sub: 'of Santa Claus',
      startBtn: '✉ Write my letter',
      letterHint: 'Click the envelope to write your letter',
      mapStop1: 'Mountains & oceans',
      mapStop2: 'Northern Lights',
      stampExpress: 'SPECIAL DELIVERY',
      lpmRing: 'NORTH POLE MAIL ★ EXPRESS ★',
      flapRing: 'NORTH POLE ★ HOLIDAY POST ★',
      envBackMark: '★ OFFICIAL NORTH POLE AIRMAIL · EXPRESS ★',
      letterKicker: 'Santa Claus Post Office · Arctic Circle',
      letterHead: 'Dear Santa Claus,',
      rowName: 'My name is', rowAge1: 'I am', rowAge2: 'years old and I live in',
      phName: 'your name', phCity: 'your city',
      msgLabel: 'I would love to tell you that…', phMsg: 'Write anything you want to tell Santa here',
      wishesLabel: 'My Christmas wishes this year are:',
      phWish: ['wish #1', 'wish #2', 'wish #3'],
      behavedLabel: 'This year I have been…',
      behaved0: 'Very, very good!', behaved1: 'Good', behaved2: 'Trying my best 😊',
      behavedPhrase: ['very, very good!', 'good!', 'better and better every day!'],
      sigWithLove: 'With love,', foldBtn: 'Fold my letter ➜',
      errName: 'Santa needs to know your name ✨',
      errWish: 'Tell Santa at least one wish! ⭐',
      envLetterTxt: 'Dear Santa Claus…',
      addrFrom: 'From:', addrTo: 'Express Reindeer Mail · To:', santaName: 'Santa Claus',
      santaAddr: 'Santa Claus Post Office<br>Arctic Circle · North Pole ❄',
      stampHint: 'Place your<br>stamp',
      pmRing: 'NORTH POLE ★ MAGIC POST ★',
      envSaving: 'Tucking your letter into the envelope…',
      envSeal: 'Seal your envelope with a magic wax stamp',
      envStamp: 'Now pick and stick your postage stamp',
      envReady: 'Your letter is ready to fly!',
      envFly: 'Off it goes!',
      pickSeal: 'Choose your wax seal:',
      pickStamp: 'Choose a vintage stamp for your envelope:',
      sendBtn: '🦌 Send to the North Pole',
      trackKicker: 'Magic tracking',
      routeHome: 'Your home', routePole: 'North Pole',
      step0: 'The postal elves picked up your letter',
      step1: 'Flying over mountains and oceans',
      step2: 'Gliding through the Northern Lights',
      step3: 'Arrived at Santa’s Workshop!',
      kmLeft: 'km to go',
      certKicker: 'North Pole · Santa’s Workshop',
      certTitle: 'Letter Received!',
      certText: (n, date, time) => `This certifies that <b>${n}</b>’s letter arrived safe and sound at the North Pole on <b>${date}</b> at <b>${time}</b>.`,
      certWishesTitle: 'Wishes recorded in the Magic Book:',
      certBehaved: (n, b) => `The elves confirmed that this year ${n} has been ${b}`,
      elfRole: 'Head Postmaster Elf',
      certNumLbl: 'Letter #',
      printBtn: '🖨 Save my certificate',
      againBtn: '✉ Write another letter',
      certDays: (d) => `Santa reads every single letter before Christmas Eve. Only <b class="daysLeft">${d}</b> sleeps to go!`,
      parentsKicker: '★ For parents · Matching Printable Stationery ★',
      parentsText: 'Love these heirloom watercolors? Print our matching Vintage Christmas Kit at home: gift tags, folded cards, postcards, table placemats & Official Nice List certificate.',
      parentsCta: 'Explore the Vintage Christmas Printable Kit ➜',
      credit: 'Crafted with love by <a href="https://libelcraft.com" target="_blank" rel="noopener">Libelcraft</a>'
    },
    pt: {
      locale: 'pt-BR',
      title: 'Correio do Polo Norte · Carta ao Papai Noel',
      gateKicker: '★ Correio Oficial do Polo Norte ★',
      gateTitle: 'Passe Dourado do Polo Norte',
      gateSub: 'Digite o código mágico do seu Passe Dourado para abrir as portas da Fábrica de Brinquedos.',
      gatePh: 'CÓDIGO DO SEU PASSE',
      gateBtn: '✨ Abrir o Correio Mágico',
      gateErr: 'Esse código mágico não confere. Confira seu Passe Dourado ✨',
      gateNoPass: 'Ainda não tem seu Passe Dourado?',
      gateBuyCta: 'Garanta seu Passe + Kit Natalino aqui ➜',
      wsLiveBadge: '● AO VIVO · FÁBRICA DE BRINQUEDOS DO POLO NORTE',
      calHead: 'NATAL', calPrefix: 'FALTAM', calSuffix: 'DIAS',
      elfWelcome: 'Somos os duendes encarregados de levar sua carta ao Polo Norte para entregá-la ao Papai Noel',
      elfWelcomeVip: (n) => `Olá ${n}! Somos os duendes encarregados de levar sua carta ao Polo Norte para entregá-la ao Papai Noel`,
      introKicker: '★ Correio Oficial do Polo Norte ★',
      introH1Top: 'Correio Mágico',
      introH1Sub: 'do Papai Noel',
      startBtn: '✉ Escrever minha carta',
      letterHint: 'Clique no envelope para escrever sua carta',
      mapStop1: 'Montanhas e oceanos',
      mapStop2: 'Aurora boreal',
      stampExpress: 'ENTREGA ESPECIAL',
      lpmRing: 'CORREIO POLO NORTE ★ EXPRESS ★',
      flapRing: 'POLO NORTE ★ CORREIO DE NATAL ★',
      envBackMark: '★ CORREIO OFICIAL DO POLO NORTE · VIA AÉREA ★',
      letterKicker: 'Correio do Papai Noel · Círculo Polar Ártico',
      letterHead: 'Querido Papai Noel,',
      rowName: 'Meu nome é', rowAge1: 'tenho', rowAge2: 'anos e moro em',
      phName: 'seu nome', phCity: 'sua cidade',
      msgLabel: 'Quero te contar que…', phMsg: 'Escreva aqui o que você quer contar ao Papai Noel',
      wishesLabel: 'Meus desejos para este Natal são:',
      phWish: ['desejo nº 1', 'desejo nº 2', 'desejo nº 3'],
      behavedLabel: 'Neste ano eu me comportei…',
      behaved0: 'Muito, muito bem!', behaved1: 'Bem', behaved2: 'Melhorando cada dia 😊',
      behavedPhrase: ['muito, muito bem!', 'bem!', 'cada dia um pouquinho melhor!'],
      sigWithLove: 'Com carinho,', foldBtn: 'Dobrar minha carta ➜',
      errName: 'O Papai Noel precisa saber o seu nome ✨',
      errWish: 'Conte pelo menos um desejo! ⭐',
      envLetterTxt: 'Querido Papai Noel…',
      addrFrom: 'Remetente:', addrTo: 'Correio Expresso de Renas · Para:', santaName: 'Papai Noel',
      santaAddr: 'Correio do Papai Noel<br>Círculo Polar Ártico ❄',
      stampHint: 'Cole seu<br>selo',
      pmRing: 'POLO NORTE ★ CORREIO MÁGICO ★',
      envSaving: 'Guardando sua carta no envelope…',
      envSeal: 'Feche o envelope com um selo de cera mágico',
      envStamp: 'Agora escolha e cole seu selo postal',
      envReady: 'Sua carta está pronta para viajar!',
      envFly: 'Lá vai ela!',
      pickSeal: 'Escolha seu selo de cera:',
      pickStamp: 'Escolha seu selo postal para colar no envelope:',
      sendBtn: '🦌 Enviar ao Polo Norte',
      trackKicker: 'Rastreio mágico',
      routeHome: 'Sua casa', routePole: 'Polo Norte',
      step0: 'Os duendes carteiros recolheram sua carta',
      step1: 'Voando sobre montanhas e oceanos',
      step2: 'Atravessando a aurora boreal',
      step3: 'Chegou à oficina do Papai Noel!',
      kmLeft: 'km para chegar',
      certKicker: 'Polo Norte · Oficina do Papai Noel',
      certTitle: 'Carta recebida!',
      certText: (n, date, time) => `Certificamos que a carta de <b>${n}</b> chegou sã e salva ao Polo Norte em <b>${date}</b> às <b>${time}</b>.`,
      certWishesTitle: 'Desejos anotados no Livro Mágico:',
      certBehaved: (n, b) => `Os duendes confirmaram que neste ano ${n} se comportou ${b}`,
      elfRole: 'Chefe dos Duendes Carteiros',
      certNumLbl: 'Carta Nº',
      printBtn: '🖨 Salvar meu certificado',
      againBtn: '✉ Escrever outra carta',
      certDays: (d) => `O Papai Noel lê todas as cartas antes do Natal. Faltam <b class="daysLeft">${d}</b> noites!`,
      parentsKicker: '★ Para mamãe e papai · Papelaria imprimível ★',
      parentsText: 'Gostou destas aquarelas? Imprima em casa o Kit Natalino combinando: tags de presente, cartões, postais, jogos americanos e certificado oficial.',
      parentsCta: 'Ver Kit Imprimível Natal Vintage ➜',
      credit: 'Feito com carinho por <a href="https://libelcraft.com" target="_blank" rel="noopener">Libelcraft</a>'
    }
  };

  const $ = (s) => document.querySelector(s);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const params = new URLSearchParams(location.search);
  const cleanText = (v, max = 24) => (v || '').replace(/[<>{}]/g, '').trim().slice(0, max);
  const vipName = cleanText(params.get('para') || params.get('name') || params.get('nombre') || params.get('to'), 24);
  const vipCity = cleanText(params.get('ciudad') || params.get('city'), 30);
  const urlLang = (params.get('lang') || '').slice(0, 2).toLowerCase();
  const navLang = (navigator.language || 'es').slice(0, 2).toLowerCase();
  let lang = I18N[urlLang] ? urlLang : (I18N[navLang] ? navLang : 'es');
  const T = () => I18N[lang];
  const state = { name: '', age: '', city: '', msg: '', wishes: [], behavedIdx: 0, seal: null, stamp: null };

  function calcDaysLeft() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let xmas = new Date(now.getFullYear(), 11, 25);
    if (today > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25);
    return Math.max(0, Math.round((xmas - today) / 86400000));
  }

  function applyLang(code) {
    if (!I18N[code]) return;
    lang = code;
    const t = T();
    document.documentElement.lang = code;
    document.title = t.title;
    document.querySelectorAll('.lang-switch button').forEach((b) => b.classList.toggle('on', b.dataset.lang === code));
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (t[k] !== undefined) el.textContent = t[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (t[k] !== undefined) el.innerHTML = t[k];
    });
    $('#fName').placeholder = t.phName;
    $('#fCity').placeholder = t.phCity;
    $('#fMsg').placeholder = t.phMsg;
    $('#w1').placeholder = t.phWish[0];
    $('#w2').placeholder = t.phWish[1];
    $('#w3').placeholder = t.phWish[2];
    if ($('#passInput')) $('#passInput').placeholder = t.gatePh;
    if ($('#magicLetter')) {
      const cleanBtn = t.startBtn.replace(/^[^A-Za-zÀ-ÿ]+/, '').trim();
      $('#magicLetter').setAttribute('aria-label', cleanBtn);
      $('#magicLetter').title = cleanBtn;
    }
    if (vipName) $('#elfSpeech').textContent = t.elfWelcomeVip(vipName);
    $('#pmRing').textContent = t.pmRing;
    if ($('#lpmRing')) $('#lpmRing').textContent = t.lpmRing;
    if ($('#flapRing')) $('#flapRing').textContent = t.flapRing;
    $('#routeTo').textContent = t.routePole;
    if (!state.city) $('#routeFrom').textContent = t.routeHome;
    const d = calcDaysLeft();
    document.querySelectorAll('.daysLeft').forEach((el) => (el.textContent = d));
    $('#certCountdown').innerHTML = t.certDays(d);
    $('#kitLink').href = ETSY_KIT_URL;
    if ($('#gateBuyLink')) $('#gateBuyLink').href = BUY_PASS_URL;
    if ($('#s-cert').classList.contains('active') && state.name) renderCertText();
  }

  document.querySelectorAll('.lang-switch button').forEach((b) =>
    b.addEventListener('click', () => { applyLang(b.dataset.lang); chime(); })
  );

  /* ---------- navegación entre pantallas ---------- */
  function show(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $('#' + id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- nieve ---------- */
  const cv = $('#snow'), cx = cv.getContext('2d');
  let flakes = [];
  function resize() {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const n = Math.min(160, Math.round(innerWidth / 8));
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.6 + .8, s: Math.random() * .7 + .3, d: Math.random() * Math.PI * 2,
    }));
  }
  function snow() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    cx.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of flakes) {
      f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .4;
      if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, Math.PI * 2); cx.fill();
    }
    requestAnimationFrame(snow);
  }
  addEventListener('resize', resize); resize(); snow();

  /* ---------- sonido + canción navideña de fondo + campanita realista ---------- */
  let ac = null, soundOn = true, bgmTimer = null, bgmStep = 0, bgmStarted = false;
  const audio = () => {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  function bell(freq, t0 = 0, dur = 1.2, vol = .14) {
    if (!soundOn) return;
    const c = audio(), t = c.currentTime + t0;
    [1, 2.76, 5.4].forEach((m, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = freq * m;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(vol / (i + 1.5), t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur / (i + 1));
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur);
    });
  }
  /* Campanita de mano de bronce realista (golpes rápidos de badajo + armónicos metálicos) */
  function ringHandbell() {
    if (!soundOn) return;
    const c = audio(), base = c.currentTime;
    const strikes = [0, 0.11, 0.21, 0.33, 0.45];
    const partials = [[1, 1.0], [2.0, 0.45], [2.756, 0.38], [4.07, 0.22], [5.404, 0.15]];
    strikes.forEach((dt, idx) => {
      const t = base + dt, f0 = idx % 2 === 0 ? 1568 : 1661; // G6 / G#6 ligero vaivén
      const dur = idx === strikes.length - 1 ? 1.55 : 0.48;
      partials.forEach(([ratio, amp]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = f0 * ratio;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.11 * amp, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur / Math.sqrt(ratio));
        o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
      });
      // Clic metálico suave del badajo
      const len = Math.floor(c.sampleRate * 0.018), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'highpass'; f.frequency.value = 3400; g.gain.value = 0.09;
      src.buffer = buf; src.connect(f).connect(g).connect(c.destination); src.start(t);
    });
  }
  /* Caja de música navideña cálida ("We Wish You a Merry Christmas" + "Jingle Bells") */
  function musicNote(freq, dur = 0.7, vol = 0.045, bass = 0) {
    if (!soundOn || !ac || ac.state !== 'running') return;
    const c = ac, t = c.currentTime;
    if (freq > 0) {
      [1, 2, 3].forEach((m, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = i === 0 ? 'triangle' : 'sine';
        o.frequency.value = freq * m;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol / (i * 2.2 + 1), t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.04);
      });
    }
    if (bass > 0) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = bass;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * 0.65, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 1.4);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur * 1.5);
    }
  }
  // Frecuencias (Hz): melodía navideña clásica en Do Mayor
  const N = {
    C4:261.6, D4:293.7, E4:329.6, F4:349.2, G4:392.0, A4:440.0, B4:493.9,
    C5:523.3, D5:587.3, E5:659.3, F5:698.5, G5:784.0, A5:880.0,
    C3:130.8, F3:174.6, G3:196.0, A3:220.0, D3:146.8
  };
  // [nota, pulsos, bajo] — We Wish You a Merry Christmas + pausa + Jingle Bells
  const SONG = [
    [N.G4,1,0],[N.C5,1,N.C3],[N.C5,.5,0],[N.D5,.5,0],[N.C5,.5,0],[N.B4,.5,0],
    [N.A4,1,N.F3],[N.A4,1,0],[N.A4,1,0],[N.D5,1,N.G3],[N.D5,.5,0],[N.E5,.5,0],[N.D5,.5,0],[N.C5,.5,0],
    [N.B4,1,N.G3],[N.G4,1,0],[N.G4,1,0],[N.E5,1,N.A3],[N.E5,.5,0],[N.F5,.5,0],[N.E5,.5,0],[N.D5,.5,0],
    [N.C5,1,N.F3],[N.A4,1,0],[N.G4,.5,0],[N.G4,.5,0],[N.A4,1,N.D3],[N.D5,1,N.G3],[N.B4,1,0],[N.C5,2.5,N.C3],[0,1.5,0],
    [N.E5,1,N.C3],[N.E5,1,0],[N.E5,2,N.G3],[N.E5,1,N.C3],[N.E5,1,0],[N.E5,2,N.G3],
    [N.E5,1,N.C3],[N.G5,1,0],[N.C5,1.5,0],[N.D5,.5,0],[N.E5,3,N.C3],[0,1,0],
    [N.F5,1,N.F3],[N.F5,1,0],[N.F5,1.5,0],[N.F5,.5,0],[N.F5,1,N.C3],[N.E5,1,0],[N.E5,1,0],[N.E5,.5,0],[N.E5,.5,0],
    [N.E5,1,N.G3],[N.D5,1,0],[N.D5,1,0],[N.E5,1,0],[N.D5,2,N.G3],[N.G5,2,0],[0,1.5,0]
  ];
  function tickBgm() {
    if (!soundOn) { bgmTimer = null; return; }
    const [note, beats, bass] = SONG[bgmStep % SONG.length];
    bgmStep++;
    const ms = beats * 360;
    musicNote(note, Math.max(0.55, ms / 900), 0.042, bass);
    bgmTimer = setTimeout(tickBgm, ms);
  }
  function startBgm() {
    if (!soundOn || bgmTimer) return;
    const c = audio();
    const go = () => {
      if (soundOn && !bgmTimer && c.state === 'running') { bgmStarted = true; tickBgm(); }
    };
    if (c.state === 'running') go();
    else c.resume().then(go).catch(() => {});
  }
  function stopBgm() { clearTimeout(bgmTimer); bgmTimer = null; }
  // Intenta arrancar al cargar y garantiza arranque en el primer toque/clic en cualquier parte
  try { startBgm(); } catch {}
  ['pointerdown', 'keydown'].forEach((ev) =>
    addEventListener(ev, () => { if (soundOn && !bgmStarted) startBgm(); }, { passive: true })
  );

  function noise(dur = .25, freq = 2500, vol = .25) {
    if (!soundOn) return;
    const c = audio(), len = c.sampleRate * dur, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    src.buffer = buf; src.connect(f).connect(g).connect(c.destination); src.start();
  }
  function thump() {
    if (!soundOn) return;
    const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(50, t + .2);
    g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + .3);
  }
  const chime = () => { bell(1318, 0, .8, .1); bell(1760, .1, .9, .08); };
  const sparkle = () => [1046, 1318, 1568, 2093, 2637].forEach((f, i) => bell(f, i * .09, 1, .08));
  function jingle() {
    const E = 659.25, G = 783.99, C = 523.25, D = 587.33;
    [[E, 0], [E, .22], [E, .44], [E, .88], [E, 1.1], [E, 1.32], [E, 1.76], [G, 1.98], [C, 2.25], [D, 2.47], [E, 2.75]]
      .forEach(([f, t]) => bell(f, t, 1, .12));
  }
  $('#soundBtn').addEventListener('click', () => {
    soundOn = !soundOn; $('#soundBtn').textContent = soundOn ? '🎵' : '🔇';
    if (soundOn) { chime(); startBgm(); } else { stopBgm(); }
  });

  /* ---------- sellos de lacre (8 medallones PNG transparentes sin fondo blanco) ---------- */
  const SEALS = [
    { id: 'arbol', label: 'Sello árbol de Navidad', src: 'assets/sello-arbol.png' },
    { id: 'copo', label: 'Sello copo de nieve', src: 'assets/sello-copo.png' },
    { id: 'reno', label: 'Sello reno del Polo Norte', src: 'assets/sello-reno.png' },
    { id: 'estrella', label: 'Sello estrella de Navidad', src: 'assets/sello-estrella.png' },
    { id: 'caballito', label: 'Sello caballito mecedor', src: 'assets/sello-caballito.png' },
    { id: 'cascanueces', label: 'Sello cascanueces cartero', src: 'assets/sello-cascanueces.png' },
    { id: 'tambor', label: 'Sello tambor navideño', src: 'assets/sello-tambor.png' },
    { id: 'corona', label: 'Sello corona con moño', src: 'assets/sello-corona.png' },
  ];
  function sealEl(s, size) {
    const img = document.createElement('img');
    img.className = 'seal';
    img.src = s.src; img.alt = s.label;
    img.style.width = size + 'px'; img.style.height = size + 'px';
    return img;
  }
  SEALS.forEach((s) => {
    const b = document.createElement('button');
    b.className = 'seal-btn'; b.type = 'button'; b.setAttribute('aria-label', s.label);
    b.appendChild(sealEl(s, 64));
    b.addEventListener('click', () => chooseSeal(s));
    $('#sealOptions').appendChild(b);
  });

  /* ---------- estampillas coleccionables (6 sellos postales troquelados PNG transparentes) ---------- */
  const STAMPS = [
    { id: 'reno', label: 'Estampilla Reno del Polo Norte', src: 'assets/estampilla-reno.png' },
    { id: 'cascanueces', label: 'Estampilla Cascanueces Cartero', src: 'assets/estampilla-cascanueces.png' },
    { id: 'bola-nieve', label: 'Estampilla Bola de Nieve con Árbol', src: 'assets/estampilla-bola-nieve.png' },
    { id: 'caballito', label: 'Estampilla Caballito de Juguete', src: 'assets/estampilla-caballito.png' },
    { id: 'tambor', label: 'Estampilla Tambor Navideño', src: 'assets/estampilla-tambor.png' },
    { id: 'corona', label: 'Estampilla Corona con Cascabeles', src: 'assets/estampilla-corona.png' },
  ];
  STAMPS.forEach((st) => {
    const b = document.createElement('button');
    b.className = 'stamp-btn'; b.type = 'button'; b.setAttribute('aria-label', st.label);
    const img = document.createElement('img');
    img.src = st.src; img.alt = st.label;
    b.appendChild(img);
    b.addEventListener('click', () => chooseStamp(st));
    $('#stampOptions').appendChild(b);
  });

  /* ---------- 1 → 2 ---------- */
  function openLetter() {
    chime();
    show('s-letter');
    setTimeout(() => $('#fName').focus(), 500);
  }
  if ($('#startBtn')) $('#startBtn').addEventListener('click', openLetter);
  if ($('#letterHint')) {
    $('#letterHint').addEventListener('click', (e) => {
      const sr = wsStage.getBoundingClientRect();
      burstSparks(e.clientX - sr.left, e.clientY - sr.top, 14);
      sparkle();
      openLetter();
    });
  }
  $('#fName').addEventListener('input', (e) => ($('#sigName').textContent = e.target.value.trim() || '…'));

  /* ---------- 2 → 3 : doblar la carta ---------- */
  $('#letterForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, fd = new FormData(f), t = T();
    const wishes = ['w1', 'w2', 'w3'].map((k) => fd.get(k).trim()).filter(Boolean);
    const name = fd.get('name').trim();
    const err = $('#formError');
    if (!name || !wishes.length) {
      err.textContent = !name ? t.errName : t.errWish;
      f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
      return;
    }
    err.textContent = '';
    Object.assign(state, {
      name, wishes, age: fd.get('age'), city: fd.get('city').trim(),
      msg: fd.get('msg').trim(), behavedIdx: Number(fd.get('behaved') || 0),
    });
    noise(.5, 1800, .3);
    f.classList.add('folding');
    await wait(1000);
    f.classList.remove('folding');
    startEnvelope();
  });

  /* ---------- 3 · sobre, lacre, estampilla ---------- */
  async function startEnvelope() {
    const env = $('#envelope'), t = T();
    env.className = 'envelope';
    state.sealLocked = false;
    state.stampLocked = false;
    $('#sealSpot').innerHTML = '';
    $('#stampSlot').classList.remove('filled');
    $('#stampSlot').innerHTML = `<span>${t.stampHint}</span>`;
    $('#postmark').classList.remove('on');
    ['#sealTray', '#stampTray', '#sendBtn'].forEach((s) => ($(s).hidden = true));
    $('#envTitle').textContent = t.envSaving;
    $('#fromName').textContent = state.name;
    $('#fromCity').textContent = state.city || '';
    const now = new Date();
    $('#pmDate').textContent = now.getDate() + ' ' + now.toLocaleDateString(t.locale, { month: 'short' }).replace('.', '').toUpperCase();

    show('s-envelope');
    const letter = $('#envLetter');
    letter.classList.remove('drop'); void letter.offsetWidth;
    await wait(400);
    letter.classList.add('drop'); noise(.6, 1400, .2);
    await wait(1300);
    env.classList.add('closed'); noise(.3, 900, .25);
    await wait(900);
    $('#envTitle').textContent = T().envSeal;
    $('#sealTray').hidden = false;
  }

  async function chooseSeal(s) {
    if (state.sealLocked) return;
    state.seal = s; state.sealLocked = true;
    $('#sealSpot').appendChild(sealEl(s, 78)); thump();
    $('#sealTray').hidden = true;
    await wait(1000);
    const env = $('#envelope');
    env.classList.add('flip-out'); noise(.2, 2200, .2);
    await wait(300);
    env.classList.remove('flip-out'); env.classList.add('show-front', 'flip-in');
    await wait(400);
    env.classList.remove('flip-in');
    $('#envTitle').textContent = T().envStamp;
    $('#stampTray').hidden = false;
  }

  async function chooseStamp(st) {
    if (state.stampLocked) return;
    state.stamp = st; state.stampLocked = true;
    $('#stampTray').hidden = true;
    const img = document.createElement('img');
    img.src = st.src; img.alt = st.label;
    $('#stampSlot').classList.add('filled');
    $('#stampSlot').innerHTML = ''; $('#stampSlot').appendChild(img);
    noise(.15, 3000, .2);
    await wait(800);
    $('#postmark').classList.add('on'); thump();
    await wait(600);
    $('#envTitle').textContent = T().envReady;
    $('#sendBtn').hidden = false; chime();
  }

  /* ---------- 3 → 4 : enviar ---------- */
  $('#sendBtn').addEventListener('click', async () => {
    $('#sendBtn').hidden = true;
    $('#envTitle').textContent = T().envFly;
    jingle();
    $('#envelope').classList.add('fly-away');
    await wait(1400);
    startFlight();
  });

  function hash(str) { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }

  /* Interactividad del mapa del viaje: tocar cualquier parada o el mapa lanza chispas y sonido */
  function burstMapSparks(clientX, clientY, count = 10) {
    const frame = $('#mapFrame');
    if (!frame) return;
    const r = frame.getBoundingClientRect();
    const x = clientX - r.left, y = clientY - r.top;
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      Object.assign(sp.style, { left: x + 'px', top: y + 'px', zIndex: 8 });
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 18 + Math.random() * 34;
      sp.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      sp.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      frame.appendChild(sp); setTimeout(() => sp.remove(), 1100);
    }
  }
  if ($('#mapFrame')) {
    $('#mapFrame').addEventListener('click', (e) => {
      burstMapSparks(e.clientX, e.clientY, 10);
      bell(1396, 0, 0.7, 0.08);
    });
    document.querySelectorAll('.map-node').forEach((node) => {
      const onTap = (e) => {
        e.stopPropagation();
        const idx = Number(node.dataset.step || 0);
        const stepTxt = T()['step' + idx];
        if (stepTxt && $('#mapStatusPill')) $('#mapStatusPill').textContent = stepTxt;
        const rect = node.getBoundingClientRect();
        burstMapSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
        bell(1174 + idx * 180, 0, 0.85, 0.09);
      };
      node.addEventListener('click', onTap);
      node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(e); } });
    });
  }

  async function startFlight() {
    const sky = $('#sky'), t = T();
    if (!sky.querySelector('.star')) {
      for (let i = 0; i < 90; i++) {
        const st = document.createElement('span');
        st.className = 'star';
        Object.assign(st.style, { left: Math.random() * 100 + '%', top: Math.random() * 60 + '%', animationDelay: Math.random() * 3 + 's', opacity: Math.random() * .7 + .3 });
        sky.appendChild(st);
      }
    }
    const id = 'PN-' + new Date().getFullYear() + '-' + String(hash(state.name + Date.now()) % 100000).padStart(5, '0');
    state.id = id;
    $('#trackId').textContent = id;
    $('#routeFrom').textContent = state.city ? state.city.slice(0, 18) : t.routeHome;
    const steps = [...document.querySelectorAll('#steps li')];
    const nodes = [...document.querySelectorAll('.map-node')];
    steps.forEach((li) => (li.className = ''));
    nodes.forEach((n) => n.classList.remove('done', 'current'));
    if ($('#mapStatusPill')) $('#mapStatusPill').textContent = t.step0;
    if ($('#mapBarFill')) $('#mapBarFill').style.width = '0%';
    if ($('#mapPct')) $('#mapPct').textContent = '0%';

    show('s-flight');
    const fly = $('#flyEnv'), sl = $('#sleigh');
    fly.classList.remove('go'); sl.classList.remove('go'); void fly.offsetWidth;
    fly.classList.add('go');
    setTimeout(() => sl.classList.add('go'), 1500);
    setTimeout(() => bell(1568, 0, 1.4, .06), 1600);

    const trail = setInterval(() => {
      const r = fly.getBoundingClientRect(), k = sky.getBoundingClientRect();
      if (r.width < 2) return;
      const s = document.createElement('span');
      s.className = 'spark';
      Object.assign(s.style, { left: r.left - k.left + r.width / 2 + 'px', top: r.top - k.top + r.height / 2 + 'px' });
      s.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
      s.style.setProperty('--dy', (Math.random() * 30 + 10) + 'px');
      sky.appendChild(s); setTimeout(() => s.remove(), 1100);
    }, 60);

    const path = $('#routePath'), routeTrail = $('#routeTrail'), dot = $('#routeDot'), L = path.getTotalLength();
    if (routeTrail) {
      routeTrail.style.strokeDasharray = String(L);
      routeTrail.style.strokeDashoffset = String(L);
    }
    const total = 9000 + (hash(state.city || state.name) % 7000);
    const DUR = 9800, t0 = performance.now();
    const thresholds = [0, .35, .68, .99];
    let lastStage = -1;
    await new Promise((done) => {
      (function tick(now) {
        const p = Math.min(1, (now - t0) / DUR), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const pt = path.getPointAtLength(e * L);
        const pt2 = path.getPointAtLength(Math.min(L, e * L + 6));
        const ang = Math.max(-24, Math.min(24, Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI)));
        dot.setAttribute('transform', `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
        if (routeTrail) routeTrail.style.strokeDashoffset = String(L * (1 - e));
        const pct = Math.round(e * 100);
        if ($('#mapPct')) $('#mapPct').textContent = pct + '%';
        if ($('#mapBarFill')) $('#mapBarFill').style.width = pct + '%';
        $('#km').textContent = Math.round(total * (1 - e)).toLocaleString(T().locale);
        let activeStage = 0;
        steps.forEach((li, i) => {
          const reached = e >= thresholds[i], next = thresholds[i + 1] ?? 2;
          const cls = reached ? (e < next && i < 3 ? 'current' : 'done') : '';
          li.className = cls;
          if (nodes[i]) {
            nodes[i].classList.toggle('done', cls === 'done');
            nodes[i].classList.toggle('current', cls === 'current');
          }
          if (reached) activeStage = i;
        });
        if (activeStage !== lastStage) {
          lastStage = activeStage;
          if ($('#mapStatusPill')) $('#mapStatusPill').textContent = T()['step' + activeStage];
          if (activeStage > 0 && activeStage < 3) bell(1046 + activeStage * 220, 0, 0.8, 0.06);
        }
        p < 1 ? requestAnimationFrame(tick) : done();
      })(t0);
    });
    clearInterval(trail);
    steps.forEach((li) => (li.className = 'done'));
    nodes.forEach((n) => { n.classList.remove('current'); n.classList.add('done'); });
    if ($('#mapStatusPill')) $('#mapStatusPill').textContent = T().step3;
    if ($('#mapPct')) $('#mapPct').textContent = '100%';
    if ($('#mapBarFill')) $('#mapBarFill').style.width = '100%';
    sparkle();
    await wait(1600);
    showCert();
  }

  /* ---------- 5 · certificado ---------- */
  function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function renderCertText() {
    const t = T(), now = state.arrivedAt || new Date();
    const date = now.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' });
    const time = now.toLocaleTimeString(t.locale, { hour: '2-digit', minute: '2-digit', hour12: false });
    $('#cText').innerHTML = t.certText(escapeHtml(state.name), date, time);
    $('#cBehaved').textContent = t.certBehaved(state.name, t.behavedPhrase[state.behavedIdx] || t.behavedPhrase[0]);
  }
  function showCert() {
    state.arrivedAt = new Date();
    renderCertText();
    $('#cWishes').innerHTML = '';
    state.wishes.forEach((w) => { const li = document.createElement('li'); li.textContent = w; $('#cWishes').appendChild(li); });
    $('#cSeal').innerHTML = ''; $('#cSeal').appendChild(sealEl(state.seal || SEALS[0], 86));
    if ($('#certStamp')) $('#certStamp').src = (state.stamp || STAMPS[0]).src;
    $('#cNum').textContent = state.id;
    show('s-cert');
    setTimeout(() => { bell(1046, 0, 1.5, .1); bell(1568, .15, 1.5, .08); thump(); }, 1100);
  }

  $('#printBtn').addEventListener('click', () => window.print());
  $('#againBtn').addEventListener('click', () => {
    $('#letterForm').reset(); $('#sigName').textContent = '…';
    state.sealLocked = false; state.seal = null;
    state.stampLocked = false; state.stamp = null;
    chime(); show('s-letter');
  });

  /* ---------- escena viva 2.5D de los elfos en la fábrica de juguetes ---------- */
  const wsStage = $('#workshopStage'), wsBgLayer = $('#wsBgLayer'), wsCast = $('#wsCast'), wsCounter = $('#wsCounter');

  // Luces navideñas titilando en las guirnaldas + nieve detrás de la ventana + polvillo dorado
  const bulbCoords = [
    [10, 9], [19, 15], [30, 6], [40, 8], [50, 5], [61, 8], [72, 6], [89, 17], [93, 28], [6, 26]
  ];
  bulbCoords.forEach(([x, y], i) => {
    const b = document.createElement('span');
    b.className = 'ws-bulb';
    Object.assign(b.style, { left: x + '%', top: y + '%', animationDelay: (i * 0.37) + 's' });
    b.style.setProperty('--dur', (1.5 + (i % 4) * 0.5) + 's');
    $('#wsLights').appendChild(b);
  });
  for (let i = 0; i < 16; i++) {
    const f = document.createElement('span');
    f.className = 'ws-win-flake';
    Object.assign(f.style, { left: (Math.random() * 95) + '%', top: (-10 + Math.random() * 20) + '%', animationDelay: (Math.random() * 4.5) + 's' });
    f.style.setProperty('--dur', (3.2 + Math.random() * 2.5) + 's');
    f.style.setProperty('--dx', (Math.random() * 22 - 11) + 'px');
    $('#wsWindowSnow').appendChild(f);
  }
  for (let i = 0; i < 20; i++) {
    const m = document.createElement('span');
    m.className = 'ws-mote';
    Object.assign(m.style, { left: (8 + Math.random() * 84) + '%', top: (28 + Math.random() * 58) + '%', animationDelay: (Math.random() * 6) + 's' });
    m.style.setProperty('--dur', (4.2 + Math.random() * 4) + 's');
    m.style.setProperty('--dx', (Math.random() * 44 - 22) + 'px');
    $('#wsDust').appendChild(m);
  }

  function burstSparks(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      Object.assign(sp.style, { left: x + 'px', top: y + 'px', zIndex: 7 });
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 22 + Math.random() * 44;
      sp.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      sp.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
      wsStage.appendChild(sp); setTimeout(() => sp.remove(), 1100);
    }
  }

  // Parallax 2.5D real en 3 profundidades (fondo, elfos, mostrador)
  wsStage.addEventListener('mousemove', (e) => {
    const r = wsStage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    wsBgLayer.style.transform = `translate3d(${nx * -8}px, ${ny * -6}px, 0)`;
    wsCast.style.transform = `translate3d(${nx * -16}px, ${ny * -10}px, 0)`;
    wsCounter.style.transform = `translate3d(${nx * -22}px, ${ny * -6}px, 0)`;
  });
  wsStage.addEventListener('mouseleave', () => {
    wsBgLayer.style.transform = ''; wsCast.style.transform = ''; wsCounter.style.transform = '';
  });

  // Interacción individual (sin cambiar el mensaje fijo de los elfos)
  $('#elfLeft').addEventListener('click', (e) => {
    const el = $('#elfLeft'), sr = wsStage.getBoundingClientRect();
    el.classList.remove('waving'); void el.offsetWidth; el.classList.add('waving');
    setTimeout(() => el.classList.remove('waving'), 1650);
    burstSparks(e.clientX - sr.left, e.clientY - sr.top, 12);
    chime();
  });
  $('#elfCenterBtn').addEventListener('click', (e) => {
    const el = $('#elfCenter'), sr = wsStage.getBoundingClientRect();
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    burstSparks(e.clientX - sr.left, e.clientY - sr.top, 14);
    sparkle();
  });
  $('#magicLetter').addEventListener('click', (e) => {
    e.stopPropagation();
    const sr = wsStage.getBoundingClientRect();
    burstSparks(e.clientX - sr.left, e.clientY - sr.top, 16);
    sparkle();
    openLetter();
  });
  $('#elfRight').addEventListener('click', (e) => {
    const el = $('#elfRight'), sr = wsStage.getBoundingClientRect();
    el.classList.remove('ringing'); void el.offsetWidth; el.classList.add('ringing');
    setTimeout(() => el.classList.remove('ringing'), 800);
    burstSparks(e.clientX - sr.left, e.clientY - sr.top, 14);
    ringHandbell();
  });

  /* ---------- Pase Dorado (llave de acceso + personalización VIP por link) ---------- */
  const normPass = (s) => (s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const isValidPass = (s) => VALID_PASSES.includes(normPass(s));
  const isLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  const forceGate = params.get('gate') === '1';

  function unlockWorkshop(playFx = false) {
    try { localStorage.setItem('pn_pass_ok', '1'); } catch {}
    if ($('#passGate')) $('#passGate').hidden = true;
    if (playFx) {
      sparkle();
      startBgm();
      const elf = $('#elfLeft');
      if (elf) {
        elf.classList.remove('waving'); void elf.offsetWidth; elf.classList.add('waving');
        setTimeout(() => elf.classList.remove('waving'), 1650);
      }
    }
  }

  function initPassAndPersonalization() {
    if (vipName) {
      $('#fName').value = vipName;
      $('#sigName').textContent = vipName;
    }
    if (vipCity) $('#fCity').value = vipCity;

    const urlPass = params.get('pase') || params.get('code') || params.get('pass');
    let savedOk = false;
    try { savedOk = localStorage.getItem('pn_pass_ok') === '1'; } catch {}

    if (urlPass && isValidPass(urlPass)) {
      unlockWorkshop(false);
      // Limpia la clave visible de la barra para que no se reenvíe por accidente al compartir capturas
      const cleanParams = new URLSearchParams(location.search);
      ['pase', 'code', 'pass', 'gate'].forEach((k) => cleanParams.delete(k));
      const qs = cleanParams.toString();
      try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch {}
    } else if (REQUIRE_PASS && (forceGate || (!isLocal && !savedOk))) {
      $('#passGate').hidden = false;
      setTimeout(() => $('#passInput').focus(), 200);
    }

    if ($('#passForm')) {
      $('#passForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = $('#passInput').value;
        if (isValidPass(val)) {
          $('#passErr').textContent = '';
          unlockWorkshop(true);
        } else {
          $('#passErr').textContent = T().gateErr;
          const card = $('#passGate .pass-card');
          card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
        }
      });
    }
  }

  applyLang(lang);
  initPassAndPersonalization();
})();
