/* Baran Koç — Gömülü Yazılım Geliştirici | Stajyer Adayı Portfolyosu */

// 1. Mobil menü
const navToggle = document.getElementById('navToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
if (navToggle && mobileDrawer) {
  navToggle.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.textContent = open ? '✕' : '☰';
  });
  mobileDrawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    });
  });
}

// 2. Scroll progress bar & Başa dön butonu
const scrollBar = document.getElementById('scrollProgress');
const backTopBtn = document.getElementById('backToTop');
function onScroll() {
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (scrollBar) scrollBar.style.width = Math.min(100, (scrollY / max) * 100) + '%';
  if (backTopBtn) backTopBtn.classList.toggle('show', scrollY > 420);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
if (backTopBtn) {
  backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// 3. Aktif menü sekmesi vurgusu (IntersectionObserver)
const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const observedSections = navAnchors
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
if ('IntersectionObserver' in window && observedSections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = '#' + entry.target.id;
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
    });
  }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });
  observedSections.forEach(sec => spy.observe(sec));
}

// 4. Proje kategori filtresi
const filterChips = document.querySelectorAll('[data-filter]');
filterChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const cat = chip.dataset.filter;
    filterChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    document.querySelectorAll('[data-cat]').forEach(el => {
      const cats = (el.dataset.cat || '').split(/\s+/);
      el.classList.toggle('is-hidden', !(cat === 'all' || cats.includes(cat)));
    });
  });
});

// 5. Etkileşimli mimari şemalar
function bindSim(cfg) {
  const stage = document.getElementById(cfg.stageId);
  const box = document.getElementById(cfg.boxId);
  const badge = document.getElementById(cfg.badgeId);
  const text = document.getElementById(cfg.textId);
  if (!stage || !box || !badge || !text) return;

  const buttons = box.querySelectorAll(`[data-${cfg.attr}]`);
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const info = cfg.modes[btn.dataset[cfg.datasetKey]];
      if (!info) return;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      stage.classList.remove(...cfg.allClasses);
      if (info.svgClass) stage.classList.add(info.svgClass);
      box.classList.remove('is-danger', 'is-warn');
      if (info.boxState) box.classList.add(info.boxState);
      badge.textContent = info.badge;
      text.textContent = info.text;
    });
  });
}

bindSim({
  stageId: 'adsasSim', boxId: 'adsasBox', badgeId: 'adsasBadge', textId: 'adsasText',
  attr: 'adsas-mode', datasetKey: 'adsasMode',
  allClasses: ['mode-normal', 'mode-fail', 'mode-jam'],
  modes: {
    normal: { svgClass: 'mode-normal', badge: 'NORMAL • 4/4 İHA AKTİF', text: '4 İHA, C binary struct paketleri ve özel TCP/IP soket protokolüyle doğrudan mesh ağda haberleşiyor (Gazebo + ArduPilot SITL).' },
    fail:   { svgClass: 'mode-fail', boxState: 'is-danger', badge: 'ARIZA • İHA-4 DEVRE DIŞI', text: 'İHA-4 düştüğünde yeniden görev dağıtım algoritması görev yükünü ve koordinatları kalan 3 İHA’ya paylaştırıyor.' },
    jam:    { svgClass: 'mode-jam', boxState: 'is-warn', badge: 'JAMMING & GPS KESİNTİSİ', text: 'Dış bağlantı kopsa da sıkıştırılmış binary paketlerle bant genişliğini koruyarak yerel mesh üzerinden görev sürüyor.' }
  }
});

bindSim({
  stageId: 'uavSim', boxId: 'uavBox', badgeId: 'uavBadge', textId: 'uavText',
  attr: 'uav-mode', datasetKey: 'uavMode',
  allClasses: ['mode-433', 'mode-915', 'mode-rssi'],
  modes: {
    '433': { svgClass: 'mode-433', badge: '433 MHz • MAVLINK', text: 'Uçuş kontrolcüsü ve QGroundControl arasında kararlı çift yönlü telemetri ve görev verisi akışı sahada doğrulandı.' },
    '915': { svgClass: 'mode-915', boxState: 'is-warn', badge: '915 MHz • SAHA TESTİ', text: 'İki frekans bandında RSSI/SNR ölçümleri karşılaştırılarak <%2 paket kaybı sağlandı.' },
    rssi:  { svgClass: 'mode-rssi', badge: 'RSSI / SNR İZLEME', text: 'RSSI sinyal gücünü, SNR gürültü oranını ölçer; birlikte izlenerek link kalitesi optimize edildi.' }
  }
});

bindSim({
  stageId: 'sitlSim', boxId: 'sitlBox', badgeId: 'sitlBadge', textId: 'sitlText',
  attr: 'sitl-mode', datasetKey: 'sitlMode',
  allClasses: ['mode-clean', 'mode-delay', 'mode-loss'],
  modes: {
    clean: { svgClass: 'mode-clean', badge: 'TEMİZ AĞ', text: 'Ubuntu üzerinde ArduPilot SITL ve yer birimleri ROS 2 / DDS üzerinden UDP ile düşük gecikmeli haberleşiyor.' },
    delay: { svgClass: 'mode-delay', boxState: 'is-warn', badge: 'YAPAY GECİKME', text: 'Gecikme enjeksiyonu altında veri akışı ve zamanlama davranışı gerçek zamanlı analiz ediliyor.' },
    loss:  { svgClass: 'mode-loss', boxState: 'is-danger', badge: 'PAKET KAYBI TESTİ', text: 'Paket kaybı senaryolarında haberleşme sürekliliği donanım riski olmadan test ediliyor.' }
  }
});

bindSim({
  stageId: 'netSim', boxId: 'netBox', badgeId: 'netBadge', textId: 'netText',
  attr: 'net-mode', datasetKey: 'netMode',
  allClasses: ['mode-allow', 'mode-acl', 'mode-shark'],
  modes: {
    allow: { svgClass: 'mode-allow', badge: 'INTER-VLAN & OSPF', text: '3 departman ayrı VLAN’larda izole; izin verilen trafik Router üzerinden OSPF ile yönlendiriliyor.' },
    acl:   { svgClass: 'mode-acl', boxState: 'is-danger', badge: 'ACL ENGELİ', text: 'Yetkisiz departmanlar arası erişim denemesi yönlendiricideki ACL kuralıyla engellendi.' },
    shark: { svgClass: 'mode-shark', badge: 'WIRESHARK ANALİZİ', text: 'Trafik paket seviyesinde incelenerek yönlendirme ve ACL kurallarının etkisi doğrulandı.' }
  }
});

// 6. A3 Roket 10 Hz örnek simülasyonu
const tStart = document.getElementById('telemStart');
const tReset = document.getElementById('telemReset');
const tAlt = document.getElementById('tAlt');
const tAcc = document.getElementById('tAcc');
const tPres = document.getElementById('tPres');
const tSeq = document.getElementById('tSeq');
const tLog = document.getElementById('tLog');
if (tStart && tReset && tAlt && tAcc && tPres && tSeq && tLog) {
  let timer = null, seq = 0, t = 0;
  function tick() {
    seq += 1; t += 0.1;
    const phase = (t % 30) / 30;
    const altFt = Math.max(0, Math.round(15000 * Math.sin(phase * Math.PI)));
    const altM = altFt * 0.3048;
    const accG = phase < 0.16 ? (4.8 - phase * 18) : (phase < 0.5 ? -0.9 : 0.05);
    const presHpa = Math.max(540, 1013.25 * Math.pow(1 - 2.25577e-5 * altM, 5.25588));
    const altHex = altFt.toString(16).padStart(4, '0').toUpperCase();
    const seqHex = (seq & 0xFF).toString(16).padStart(2, '0').toUpperCase();
    tAlt.textContent = altFt.toLocaleString('tr-TR') + ' ft';
    tAcc.textContent = (accG >= 0 ? '+' : '') + accG.toFixed(2) + ' g';
    tPres.textContent = presHpa.toFixed(1) + ' hPa';
    tSeq.textContent = '#' + String(seq).padStart(4, '0');
    tLog.textContent = `RX [10 Hz] RAW: AA 55 ${seqHex} ${altHex.slice(0,2)} ${altHex.slice(2,4)} 0D  →  PARSED: { seq:${seq}, alt_ft:${altFt}, acc_g:${accG.toFixed(2)}, hpa:${presHpa.toFixed(1)} }`;
  }
  tStart.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; tStart.textContent = '▶ 10 Hz Başlat'; tStart.classList.remove('active'); }
    else { tick(); timer = setInterval(tick, 100); tStart.textContent = '⏸ Duraklat'; tStart.classList.add('active'); }
  });
  tReset.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; }
    seq = 0; t = 0;
    tAlt.textContent = '0 ft'; tAcc.textContent = '0.00 g'; tPres.textContent = '1013.3 hPa'; tSeq.textContent = '#0000';
    tLog.textContent = 'Örnek 10 Hz simüle akış hazır (gerçek uçuş kaydı değildir).';
    tStart.textContent = '▶ 10 Hz Başlat'; tStart.classList.remove('active');
  });
}

// 7. Tek portre büyütme (lightbox)
const portraitTrigger = document.getElementById('portraitTrigger');
const portraitLightbox = document.getElementById('photoLightbox');
const lbClose = document.getElementById('lbClose');
function closeLb() {
  if (portraitLightbox) portraitLightbox.classList.remove('open');
  document.body.classList.remove('modal-open');
}
if (portraitTrigger && portraitLightbox) {
  const openLb = () => { portraitLightbox.classList.add('open'); document.body.classList.add('modal-open'); };
  portraitTrigger.addEventListener('click', openLb);
  portraitTrigger.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });
}
if (lbClose) lbClose.addEventListener('click', closeLb);
if (portraitLightbox) portraitLightbox.addEventListener('click', e => { if (e.target === portraitLightbox) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

// 8. Tüm bölümler anında görünür (anchor atlamalarında boş alan kalmaz)
document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
