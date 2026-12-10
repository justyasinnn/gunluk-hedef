const VARSAYILAN_GOREVLER = [
  { id: 1, baslik: "HTML semantik yapıyı kontrol et", kategori: "Ders", tamamlandi: true },
  { id: 2, baslik: "Mobil görünümü test et", kategori: "Ders", tamamlandi: false },
  { id: 3, baslik: "20 dakika yürüyüş yap", kategori: "Saglik", tamamlandi: false },
  { id: 4, baslik: "Akşam için kısa özet notu çıkar", kategori: "Kisisel", tamamlandi: false }
];

let gorevler = gorevleriYukle();
let aktifFiltre = "Tumu";
let aramaMetni = "";

function gorevleriYukle() {
  const kayitli = localStorage.getItem("gunluk_hedef_gorevler");
  if (!kayitli) {
    return [...VARSAYILAN_GOREVLER];
  }
  try {
    return JSON.parse(kayitli);
  } catch (err) {
    return [...VARSAYILAN_GOREVLER];
  }
}

function gorevleriKaydet() {
  localStorage.setItem("gunluk_hedef_gorevler", JSON.stringify(gorevler));
}

function gorevleriListele() {
  const listeEl = document.getElementById("gorev-listesi");
  if (!listeEl) return;

  listeEl.innerHTML = "";

  const filtrelenmis = gorevler.filter((gorev) => {
    const kategoriUygun = aktifFiltre === "Tumu" || gorev.kategori === aktifFiltre;
    const aramaUygun = gorev.baslik.toLowerCase().includes(aramaMetni.toLowerCase());
    return kategoriUygun && aramaUygun;
  });

  if (filtrelenmis.length === 0) {
    const bosLi = document.createElement("li");
    bosLi.className = "bos-uyari";
    bosLi.textContent = "Gösterilecek görev bulunamadı.";
    listeEl.appendChild(bosLi);
    sayaciGuncelle();
    return;
  }

  for (let i = 0; i < filtrelenmis.length; i++) {
    const gorev = filtrelenmis[i];
    const li = document.createElement("li");
    li.className = "gorev-kart";

    const solDiv = document.createElement("div");
    solDiv.className = "gorev-sol";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = gorev.tamamlandi;
    checkbox.addEventListener("change", () => durumDegistir(gorev.id));

    const span = document.createElement("span");
    span.textContent = gorev.baslik;
    if (gorev.tamamlandi) {
      span.classList.add("tamamlandi");
    }

    const etiket = document.createElement("span");
    etiket.className = "etiket";
    etiket.textContent = gorev.kategori;

    const silBtn = document.createElement("button");
    silBtn.type = "button";
    silBtn.className = "btn-sil";
    silBtn.textContent = "Sil";
    silBtn.addEventListener("click", () => gorevSil(gorev.id));

    const sagDiv = document.createElement("div");
    sagDiv.className = "gorev-sag";
    sagDiv.appendChild(etiket);
    sagDiv.appendChild(silBtn);

    solDiv.appendChild(checkbox);
    solDiv.appendChild(span);

    li.appendChild(solDiv);
    li.appendChild(sagDiv);
    listeEl.appendChild(li);
  }

  sayaciGuncelle();
}

function tamamlananlariListele() {
  const tamListeEl = document.getElementById("tamamlanan-listesi");
  if (!tamListeEl) return;

  tamListeEl.innerHTML = "";
  const bitenler = gorevler.filter((g) => g.tamamlandi);

  if (bitenler.length === 0) {
    const bosLi = document.createElement("li");
    bosLi.className = "bos-uyari";
    bosLi.textContent = "Henüz tamamlanmış görev bulunmuyor.";
    tamListeEl.appendChild(bosLi);
    return;
  }

  for (let i = 0; i < bitenler.length; i++) {
    const gorev = bitenler[i];
    const li = document.createElement("li");
    li.className = "gorev-kart";

    const solDiv = document.createElement("div");
    solDiv.className = "gorev-sol";

    const span = document.createElement("span");
    span.textContent = gorev.baslik;
    span.classList.add("tamamlandi");

    const etiket = document.createElement("span");
    etiket.className = "etiket";
    etiket.textContent = gorev.kategori;

    const geriAlBtn = document.createElement("button");
    geriAlBtn.type = "button";
    geriAlBtn.className = "btn-ikincil";
    geriAlBtn.textContent = "Geri Al";
    geriAlBtn.addEventListener("click", () => durumDegistir(gorev.id));

    const sagDiv = document.createElement("div");
    sagDiv.className = "gorev-sag";
    sagDiv.appendChild(etiket);
    sagDiv.appendChild(geriAlBtn);

    solDiv.appendChild(span);
    li.appendChild(solDiv);
    li.appendChild(sagDiv);
    tamListeEl.appendChild(li);
  }
}

function istatistikleriGuncelle() {
  const dersEl = document.getElementById("stat-ders");
  const kisiselEl = document.getElementById("stat-kisisel");
  const saglikEl = document.getElementById("stat-saglik");
  if (!dersEl || !kisiselEl || !saglikEl) return;

  let ders = 0;
  let kisisel = 0;
  let saglik = 0;

  for (let i = 0; i < gorevler.length; i++) {
    if (gorevler[i].kategori === "Ders") ders++;
    else if (gorevler[i].kategori === "Kisisel") kisisel++;
    else if (gorevler[i].kategori === "Saglik") saglik++;
  }

  dersEl.textContent = ders;
  kisiselEl.textContent = kisisel;
  saglikEl.textContent = saglik;
}

function durumDegistir(id) {
  for (let i = 0; i < gorevler.length; i++) {
    if (gorevler[i].id === id) {
      gorevler[i].tamamlandi = !gorevler[i].tamamlandi;
      break;
    }
  }
  gorevleriKaydet();
  gorevleriListele();
  tamamlananlariListele();
  istatistikleriGuncelle();
}

function gorevSil(id) {
  gorevler = gorevler.filter((g) => g.id !== id);
  gorevleriKaydet();
  gorevleriListele();
  istatistikleriGuncelle();
}

function sayaciGuncelle() {
  const toplamEl = document.getElementById("toplam-sayisi");
  const tamamlananEl = document.getElementById("tamamlanan-sayisi");
  const yuzdeEl = document.getElementById("yuzde-oran");
  if (!toplamEl || !tamamlananEl) return;

  let tamamlananAdet = 0;
  for (let i = 0; i < gorevler.length; i++) {
    if (gorevler[i].tamamlandi) {
      tamamlananAdet++;
    }
  }

  const oran = gorevler.length === 0 ? 0 : Math.round((tamamlananAdet / gorevler.length) * 100);
  toplamEl.textContent = gorevler.length;
  tamamlananEl.textContent = tamamlananAdet;
  if (yuzdeEl) {
    yuzdeEl.textContent = oran + "%";
  }
}

const gorevForm = document.getElementById("gorev-form");
if (gorevForm) {
  gorevForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const baslikInput = document.getElementById("gorev-baslik");
    const kategoriSelect = document.getElementById("gorev-kategori");
    const uyariEl = document.getElementById("gorev-uyari");

    const baslikDegeri = baslikInput.value.trim();
    if (baslikDegeri.length < 3) {
      uyariEl.textContent = "Lütfen en az 3 karakterlik bir görev başlığı girin.";
      uyariEl.className = "mesaj hata";
      return;
    }

    const yeniGorev = {
      id: Date.now(),
      baslik: baslikDegeri,
      kategori: kategoriSelect.value,
      tamamlandi: false
    };

    gorevler.push(yeniGorev);
    gorevleriKaydet();
    baslikInput.value = "";
    uyariEl.textContent = "Görev eklendi ve kaydedildi.";
    uyariEl.className = "mesaj basari";
    gorevleriListele();
    istatistikleriGuncelle();
  });
}

const temizleBtn = document.getElementById("tamamlanan-temizle-btn");
if (temizleBtn) {
  temizleBtn.addEventListener("click", function () {
    gorevler = gorevler.filter((g) => !g.tamamlandi);
    gorevleriKaydet();
    gorevleriListele();
    tamamlananlariListele();
    istatistikleriGuncelle();
  });
}

const filtreButonlari = document.querySelectorAll(".filtre-btn");
filtreButonlari.forEach((btn) => {
  btn.addEventListener("click", function () {
    filtreButonlari.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    aktifFiltre = btn.getAttribute("data-filtre");
    gorevleriListele();
  });
});

const aramaKutu = document.getElementById("arama-kutu");
if (aramaKutu) {
  aramaKutu.addEventListener("input", function () {
    aramaMetni = aramaKutu.value.trim();
    gorevleriListele();
  });
}

const odakForm = document.getElementById("odak-form");
if (odakForm) {
  odakForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const adet = Number(document.getElementById("gorev-adedi").value);
    const dk = Number(document.getElementById("dakika-basi").value);
    const sonucEl = document.getElementById("odak-sonuc");

    if (!adet || adet < 1 || !dk || dk < 1) {
      sonucEl.textContent = "Lütfen görev sayısı ve dakika için 1 veya daha büyük geçerli sayılar girin.";
      sonucEl.className = "mesaj hata";
      return;
    }

    const toplamDakika = adet * dk;
    const saat = (toplamDakika / 60).toFixed(1);
    sonucEl.textContent = `Tahmini toplam odak süresi: ${toplamDakika} dakika (yaklaşık ${saat} saat).`;
    sonucEl.className = "mesaj basari";
  });
}

function temaUygula(koyuMu) {
  const temaBtn = document.getElementById("tema-btn");
  if (koyuMu) {
    document.body.classList.add("koyu-tema");
    if (temaBtn) temaBtn.textContent = "Açık Mod";
  } else {
    document.body.classList.remove("koyu-tema");
    if (temaBtn) temaBtn.textContent = "Koyu Mod";
  }
}

const kayitliTema = localStorage.getItem("gunluk_hedef_tema") === "koyu";
temaUygula(kayitliTema);

const temaBtn = document.getElementById("tema-btn");
if (temaBtn) {
  temaBtn.addEventListener("click", function () {
    const suAnKoyu = document.body.classList.contains("koyu-tema");
    const yeniKoyu = !suAnKoyu;
    localStorage.setItem("gunluk_hedef_tema", yeniKoyu ? "koyu" : "acik");
    temaUygula(yeniKoyu);
  });
}

const iletisimForm = document.getElementById("iletisim-form");
if (iletisimForm) {
  iletisimForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const ad = document.getElementById("ad-soyad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();
    const sonucEl = document.getElementById("iletisim-mesaj");

    if (ad === "" || eposta === "" || mesaj === "") {
      sonucEl.textContent = "Lütfen tüm alanları doldurun.";
      sonucEl.className = "mesaj hata";
      return;
    }

    if (!eposta.includes("@") || !eposta.includes(".")) {
      sonucEl.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      sonucEl.className = "mesaj hata";
      return;
    }

    if (mesaj.length < 10) {
      sonucEl.textContent = "Mesajınız en az 10 karakter olmalıdır.";
      sonucEl.className = "mesaj hata";
      return;
    }

    sonucEl.textContent = "Mesajınız başarıyla doğrulandı.";
    sonucEl.className = "mesaj basari";
    iletisimForm.reset();
  });
}


gorevleriListele();
tamamlananlariListele();
istatistikleriGuncelle();

async function gununNotunuGetir() {
  const notEl = document.getElementById("api-not");
  if (!notEl) return;

  notEl.textContent = "Not yükleniyor...";
  try {
    const yanit = await fetch("https://dummyjson.com/quotes/random");
    if (!yanit.ok) {
      throw new Error("API yanıtı başarısız");
    }
    const veri = await yanit.json();
    notEl.textContent = `"${veri.quote}" — ${veri.author}`;
  } catch (hata) {
    notEl.textContent = "Günün notu şu anda alınamadı; lütfen bağlantınızı kontrol edin veya daha sonra tekrar deneyin.";
    notEl.classList.add("hata");
  }
}

const apiYenileBtn = document.getElementById("api-yenile-btn");
if (apiYenileBtn) {
  apiYenileBtn.addEventListener("click", gununNotunuGetir);
}

gununNotunuGetir();