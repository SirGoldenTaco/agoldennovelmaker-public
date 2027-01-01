<!-- source-sha256: b613fac279102fba26424d733a41e602d8ba98536c1cc7b49c874dec8f527d97 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Windows'ta [Ren'Py](https://www.renpy.org) ile görsel roman yapar: hikâye ağaç, bloklar ya da kod olarak, sahnesi de yanında. Romanınız sıradan bir Ren'Py projesi olarak kalır: Ren'Py'nin ve her düzenleyicinin de açtığı düz `.rpy` dosyaları.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından derlenir ve bunu kendiniz de kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

Ren'Py ekibi tarafından yapılmamıştır ve içinde Ren'Py yoktur: romanınızı çalıştırmak ve derlemek için Ren'Py'nin kendisine ihtiyacınız var (ücretsiz, [renpy.org](https://www.renpy.org) adresinden).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındakilerin tümü bir yapay zekâ (Claude) ile çevrildi ve sonra
ana dili konuşanlarca değil, bir betikle denetlendi: birkaç satır biraz tutuk okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, varsa cihazınızın dilinde, yoksa İngilizce açılır. **Ayarlar → Dil** bunu istediğiniz zaman değiştirir.
Tüm metinler uygulamanın içindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez. Romanınızın
kendi adları, replikleri ve dosyaları asla çevrilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): bu uygulamanın fikri, adı ve yapması gerekenlerin listesi
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="Ağaç olarak hikâye"></a><br><b>Ağaç olarak hikâye</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="Aynı hikâye bloklar olarak"></a><br><b>Aynı hikâye bloklar olarak</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Ekranlar"></a><br><b>Ekranlar</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Karakterler (açık tema)"></a><br><b>Karakterler (açık tema)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Dönüşümler"></a><br><b>Dönüşümler</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Romanın dilleri"></a><br><b>Romanın dilleri</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Ses"></a><br><b>Ses</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Video"></a><br><b>Video</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Derleme"></a><br><b>Derleme</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Kod, renk seçiciyle"></a><br><b>Kod, renk seçiciyle</b></td></tr>
</table>

<sub>Ekran görüntüleri, uydurma bir roman olan "Harbour Lights" ile uygulamanın kendisidir.</sub>

## İlk açılış

İlk açışınızda (ve bir güncellemeden sonra bir kez), kısa bir **Kurulumu başlat** akışı her ayarı tek tek ekranlarda gözden geçirir. Siz değiştirmediğiniz sürece hiçbir şey değişmez; **Kurulumu atla** her şeyi olduğu gibi bırakır.

Ardından zaten sahip olduğunuz bir projeyi açın (içinde `game` klasörü olan klasör) yenisini oluşturun ya da önce kısa bir uydurma hikâyede etrafa bakmak için **Örnek romanı dene**'ye basın. Romanınızı çalıştırmak ve uygulamanın sürümünüzün tam olarak neler yapabildiğini bilmesi için Ren'Py klasörünüzü ekleyin: **Ayarlar → Ren'Py**. Burada, klasörün adı ne olursa olsun (`renpy-8.3.3-sdk`, …) PC'nizde bulduklarını listeler ya da `renpy.exe` dosyasını kendiniz seçersiniz.

## Neler yapar

- **Hikâye, üç biçimde:** **Ağaç** (her replik için resimli bir kart, her seçim için dallar; Shift + fare tekerleği yakınlaştırır, orta düğmeyle sürüklemek onu istediğiniz yere taşır, **Sığdır** tüm genişliği gösterir), **Bloklar** (her satır için renkli bir blok, seçilecek listelerle) ve **Kod** (renklendirme, her renk kodunun önünde kendi renginde bir kare ve tıklayınca renk seçici, katlama, bul ve değiştir, Ctrl + Space ile öneriler). Bunlar aynı dosyadır: birinde yapılan değişiklik diğerlerinde de görünür. Dosyalar sekmelerde açılır ve **Tüm dosyalar harita olarak** betiklerin birbirine nasıl bağlandığını gösterir. Kod görünümü, Ren'Py belgelerindeki adlardan bulunduğunuz yere uyan her birini, parantez içine ne yazılacağıyla birlikte önerir.
- **Yanında sahne:** okuyucunun o satırda gördüğü şey, oyununuzun kendi metin kutusu, yazı tipleri ve seçim düğmeleriyle, renk tonlamaları (`matrixcolor`), bulanıklaştırması ve shader'larıyla. Kimin konuştuğunu ve ne dediğini değiştirin, karakter ekleyin ya da kaldırın, her biri için sahneye nasıl geldiğini, nerede durduğunu ve nasıl gittiğini ayarlayın. **Ayrı pencere** sahneyi oyunun gerçek boyutunda kendi penceresinde açar ve siz yazarken onu izler. Yan resimler, konuşma balonları, devam etmek için tıkla işareti, metin gölgelendiricileri ve `renpy.input` kutusu da görünür.
- **Karakterler:** `Character()` ile oluşturulan herkes: adı, rengi, resimleri ve nerede konuştuğu.
- **Resimler:** her resim ve animasyon (`image`), hareket ettiği gibi oynatılır. Katmanlı resimler (`layeredimage`) görünümlerini denemeye hazır olarak gösterir.
- **Değerler:** her `define`, `default` ve `persistent` ve nerede kullanıldığı.
- **Ekranlar:** `screen` menüleri, oyununuzun kendi görünümüyle çizilir: `gui.rpy` dosyasının yazı tipleri, boyutları ve renkleri ile `gui` klasöründeki düğme ve çerçeve resimleri. Bir parçayı sürükleyin, ayarlarını değiştirin ya da yeni bir tane ekleyin. **Şöyle göster** ekrandaki her `if` durumunu dener ve **Ayrı pencere** burada da çalışır. Ok tuşları bir parçayı küçük adımlarla taşır. **▶** parçaların hareketlerini oynatır, böylece her birinin nerede durduğunu görürsünüz. Resim de ağaç gibi yakınlaştırılır ve sürüklenir. Sürüklenen parça ortaya, kenarlara ve diğer parçalara yapışır; tek tıkla da hizalanır. Ctrl + tıklama birden çok parça seçer; birlikte taşıyın, hizalayın ve aralayın. Bir parçaya tıklayıp kullandığı `gui.rpy` renklerini, yazı tipini ve boyutunu gör ve hemen orada değiştir. **Stiller**, bir parçanın arkasındaki `style` değerlerini gösterir, `style window is default` gibi tek satırlıkları da; onları değiştirebilir veya yenilerini ekleyebilirsin. Shift'i basılı tutup bir düğmenin üzerine gelerek fare altındaki resmini, renklerini, ipucunu ve hareketini gör. **Ekran görüntüsü** ya da F12, burada veya hikâyede gördüğünüz resmi oyunun gerçek boyutunda PNG olarak seçtiğiniz klasöre kaydeder. **Bölüm ekle  → Fare alanı** bir `mousearea` koyar, yani fare içindeyken başka bir ekranı gösteren bir yer: sürükleyin, köşesinden boyutlandırın ve o ekranın belirdiğini görmek için üzerindeyken Shift'i basılı tutun.
- **Kendi tuşlarınız:** **Ayarlar → Tuşlar** her tuşun ne yaptığını gösterir; değiştirmek için tıklayın.
- **Dönüşümler:** adım adım hareketler, kendi resimlerinizden biri üzerinde denenir; yalnızca bir kez ya da yalnızca üzerine gelindiğinde çalışanlar da. **Normal**, **On show** ve **On hide** ayrı ayrı oynatılır ve düzenlenir; eksik olanı tek tık ekler.
- **Ses:** her sesi dinleyin ve dalga olarak görün. Bir bölümü tutun, kesip çıkarın, susturun ya da yavaşça kısın; sesi yükseltin ya da alçaltın, hızlandırın ya da yavaşlatın, sıçrama olmadan döngüye alın, içine başka bir ses koyun ya da üstüne bir tane bindirin. `.ogg` ya da `.wav` olarak kaydeder.
- **Video:** her videoyu kare kare oynatın. Bir bölümü tutun, kenarlarını kırpın, döndürün, boyutunu, hızını ve sesini değiştirin, karartarak geçiş ekleyin ya da bir anı resim olarak kaydedin. `.webm` olarak kaydeder.
- **Diller:** romanınızın `tl` klasörü bir liste olarak: solda sizin satırınız, sağda çevirisi ve hâlâ neyin eksik olduğu.
- **Sayılarla romanınız:** kelimeler, okuma süresi, seçimler ve sonlar, kimin ne kadar konuştuğu ve hiçbir betikte adı geçmeyen dosyalar (proje menüsünde).
- **Tüm betiklerde bul** (Ctrl + Shift + F): bir şey değişmeden önce her yer listelenir; **Tümünü değiştir**, **Geri al** ile tek adımda geri alınır. Yalnızca okunan metinde arayabilir ve çevirilerinize dokunmaz. İşaretini kaldırdığınız yerler olduğu gibi kalır.
- **Diyaloglar dosya olarak:** herkesin ya da tek bir karakterin replikleri, metin veya tablo (`.csv`) olarak; seslendirenler için ya da baştan okumak için (proje menüsünde). Düzeltilmiş tablo betiklere geri alınabilir: önce değişen her satır gösterilir.
- **Ses denetimi:** hangi satırların ses dosyası var, hangilerinin yok ve hangi dosyalar eksik, karakter karakter (proje menüsünde).
- **Derleme:** bitmiş oyuna neler girer: `build.classify`, `build.archive` ve `build.documentation`, değiştirip sıraya koyduğunuz listeler olarak. Her dosya için nereye gittiğini ve buna hangi kuralın karar verdiğini gösterir. Ardından oyunu Ren'Py'nin kendi başlatıcısı oluşturur.
- **Ren'Py sürümünüz:** sürümü projeden ya da Ren'Py klasörünüzden okur ve o sürümün henüz yapamadıklarını satırıyla işaretler. Örneğin `while` hikâyede çalışır ama `screen` içinde asla çalışmaz ve Ren'Py 7, Python 2.7 çalıştırır.
- **Ren'Py bir hata bildirdiğinde:** uygulama Ren'Py'nin kendi `traceback.txt` ve `errors.txt` dosyalarını okur, neyin ters gittiğini sade sözlerle söyler ve satırı açar. Asistanı kullanıyorsanız tek basışla ona hatayı sorar.
- **▶ Çalıştır** romanı Ren'Py'nizle başlatır, **Buradan çalıştır** bulunduğunuz satırdan başlatır ve Ren'Py'nin kendi denetimi (lint) sorunlar listesinden istenebilir.
- **Yeni projeler** uygulamanın kendi şablonundan, kendi şablon klasörünüzden, GitHub'dan (`name/project` yazın ya da arayın) veya elinizdeki bir `.zip` dosyasından. Şablonun içindeki programlar (`.exe`, `.bat` ve benzeri) dışarıda bırakılır.
- **Ren'Py belgeleri** hikâyenizin yanında, aranabilir: Ren'Py klasörünüzden ya da düğmeye bastığınızda renpy.org'dan bir kez okunur.
- **Dosyalarınıza özenli:** yalnızca değiştirdiğiniz satırlar yazılır; yorumlar, boş satırlar ve satır sonları kalır. Değişiklikler yaklaşık bir saniye sonra kaydedilir, **Geri Al** tüm dosyalarda adım adım geri gider ve değiştirilen her betiğin, sesin ve videonun her gün için bir önceki kopyası saklanır. Sizin de değiştirdiğiniz bir dosyayı başka bir program değiştirdiyse uygulama sorar. `game/gui` resimleri her değişiklikte saklanır; **Önceki kopyalar** birini ya da hepsini geri getirir.
- **Aynı anda birden çok roman:** **+** veya Ctrl + T aynı pencerede yeni bir sekme açar; her birinin kendi romanı, geri alması ve önizlemesi vardır.
- **İstediğiniz gibi kaydetme:** bir **Kaydet** düğmesi ve ne zaman kendiliğinden kaydedeceğini seçtiğiniz **Ayarlar → Kaydetme**: her değişiklikten hemen sonra, birkaç dakikada bir veya hiçbir zaman. Kaydedilmemiş metin ve açık romanların listesi, bu bilgisayarda uygulamanın `Settings` klasöründe tutulur; çökme veya elektrik kesintisinden sonra **Geri yükle** ya da **Yeniden başla** seçeneklerini sunar.
- **Romanınızın sürümü:** beta, alfa ya da demo işareti (`1.0.1d`) koyar ve kendiliğinden sayabilir (kapalı).
- **✨ Asistan (isteğe bağlı, kapalı):** betiğinizle ilgili soruları yanıtlar ve değişiklik önerir. Her değişiklik önce gösterilir ve uygulamanın kendi betik okuyucusuyla denetlenir; siz **Ekle**'ye basmadan hiçbir şey eklenmez. Kimin yanıt vereceğini siz seçersiniz: **Claude** (kendi anahtarınız, `api.anthropic.com`), **OpenRouter** (kendi anahtarınız, `openrouter.ai`; ücretsiz modelleri, gönderdiklerinizi saklayabilen sağlayıcılar çalıştırır ve kart bunu söyler), **Diğer hizmet** (yazdığınız herhangi bir OpenAI uyumlu adres ve anahtar) ya da **Bu PC'de** (`127.0.0.1:11434` üzerinde Ollama: bilgisayarınızdan hiçbir şey çıkmaz).
- **Yapay zekâ, siz isteyene kadar ortada görünmez.** Ayarlar → **Yapay zekâ özelliklerini göster** kapalı başlar: siz açana kadar bir yapay zekâya hiçbir şey gönderilmez.
- **Yedekleme (isteğe bağlı, kapalı):** bu uygulamanın ayarlarının seçtiğiniz yerlerdeki kopyaları: bir klasör (OneDrive, Google Drive ve Dropbox klasörleri de olur), bir USB bellek ya da WebDAV / Nextcloud (yazdığınız bir adres). Anahtarlarınız bir kopyaya yalnızca onu bir parolayla kilitlediğinizde girer (AES-256-GCM). Romanlarınız bunun içinde değildir: onların kopyalarını kendiniz saklayın.
- **Ayarlar → Günlükler:** uygulama kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB); hiçbir şey gönderilmez.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, hareket, sistem tepsisi seçenekleri ve *Windows ile birlikte başlat*, hepsi kapalı.
- **Uygulama kilidi (isteğe bağlı, kapalı):** uygulama açılmadan önce bir PIN, desen veya parola ya da Windows Hello veya geçiş anahtarı. Uygulamadakileri gizler; dosyalarınızı şifrelemez. PIN'in kendisi asla saklanmaz, yalnızca yavaş hesaplanan bir parmak izi saklanır.

**Her şey kapalı başlar.** İlk açışınızda Ayarlar'daki her anahtar kapalıdır ve siz bir şeye basana kadar uygulama internete bağlanmaz. Tema, siz birini seçene kadar cihazınızın açık / koyu ayarını izler.

## İndirin ve çalıştırın

### Windows 10 / 11 (64 bit)
1. **`aGoldenNovelMaker.exe`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest) indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değildir (bu her yıl para tutar), bu yüzden Windows *"Windows kişisel bilgisayarınızı korudu"* diyebilir: **Ek bilgi → Yine de çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için bkz. [Kendiniz kontrol edin](#checking-it-yourself).

.exe, koyduğunuz her klasörden çalışır ve onu istediğiniz zaman taşıyabilirsiniz.

## Nerede ne saklar

- **Romanlarınız** bulundukları yerde kalır. Yenileri `Documents\Ren'Py projects` içine ya da seçtiğiniz bir klasöre gider.
- **Uygulamanın kendi öğeleri** Windows hesabınızın tek bir klasöründedir, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: ayarları, son açtığınız projeler, eklediyseniz yapay zekâ anahtarlarınız, hata listesi, renpy.org'dan okuttuysanız Ren'Py belgeleri ve kapanırken henüz kaydedilmemiş olanlar.
  - `Files`: betiklerinizin, seslerinizin ve videolarınızın önceki kopyaları (günde bir) ve `game/gui` resimlerinin önceki kopyaları (her değişiklikte), kendi şablon klasörünüz ve Ren'Py'nin son denetimi.
  - `bin`: uygulama gerek duyarsa küçük bir yardımcı program (her başlatmadan önce SHA-256 değeriyle doğrulanır).
- **Anahtarlar (yapay zekâ anahtarlarınız) şifreli saklanır**, Windows'un hesabınız için sunduğu kendi korumasıyla (DPAPI).

## Bilgisayarınızda neye dokunur

| | |
|---|---|
| **Okur** | Açtığınız projeyi, eklediğiniz Ren'Py klasörünü (sürümünü, belgelerini ve komut listesini) ve içeri aldığınız dosyaları. Ren'Py klasörü ekleme düğmesine bastığınızda, adında "renpy" geçen klasörleri projenizin yanında, Documents, Downloads, Desktop ve kendi klasörünüzde, sürücülerinizin en üst düzeyinde ve oradaki birkaç alışılmış klasörde (Games ve Program Files gibi) arar. |
| **Yazar** | Açık projenin içinde değiştirdiğiniz betikleri, kaydettiğiniz sesleri, videoları ve resimleri ve içeri aldığınız dosyaları; seçtiğiniz yere diyalog dosyasını; yeni projeleri; yukarıdaki kendi klasörünü. |
| **Siler** | Bir projeden kaldırdığınız dosyalar, bir sorudan sonra Geri Dönüşüm Kutusu'na gider. |
| **Başlatır** | **▶ Çalıştır**'a bastığınızda, Ren'Py'nin denetimini istediğinizde, yeni proje oluşturduğunuzda (menülerini Ren'Py yapar) ya da başlatıcısını açtığınızda kendi Ren'Py'nizi. Bir roman bir programdır: yalnızca güvendiğiniz kişilerin projelerini ve şablonlarını çalıştırın. |
| **aGoldenHub notları** | Uygulama çalışırken kendi `Settings` klasöründe iki küçük not dosyasına saniyede yaklaşık iki kez bakar: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'ın uygulamayı güncellemeden, kaldırmadan ya da kapatmadan önce, veya bu uygulamanın ikinci bir kopyasının **Zorla kapat** seçtiğinizde bıraktığı `quit.txt` ve uygulama zaten açıkken aGoldenHub'da ona tıkladığınızda aGoldenHub'ın bıraktığı `raise.txt`. Uygulama notu siler ve içinden hiçbir şey okumaz. İnternete hiçbir şey çıkmaz. |
| **Başlat menüsü girdisi** | Uygulama ilk kez bir bildirim gösterdiğinde Windows'ta onun için bir girdi oluşur. Uygulama her açılışta bu girdinin (ve görev çubuğuna sabitlenmiş kopyasının) sakladığınız `.exe` dosyasını açtığını denetler; böylece simgesi ve girdi güncellemeden sonra da çalışır. Başlat menüsünde başka hiçbir şeye dokunulmaz. |
| **Windows'ta değişiklikler** | Yalnızca *Windows ile birlikte başlat*'ı açarsanız: kullanıcınızın başlangıç listesinde tek bir giriş, kapattığınızda kaldırılır. |
| **Yönetici hakları** | Gerekmez. Tek istisna aşağıdaki **Zorla kapat**'tır. |

## İnternet üzerinden ne gönderir

**Kendiliğinden:** hiçbir şey. Yerleşik yazım denetleyicisi kapalıdır, yani sözlük de indirilmez.

Diğer her şey yalnızca özelliği kullandığınızda olur:

- **Güncelleme kontrolleri:** `github.com`; *Güncelleme kontrol et*'e bastığınızda ya da *Uygulama açıldığında güncellemeleri kontrol et*'i açtıysanız (kapalı) her açılışta. *Güncelleme kontrol ettiğimde hemen yükle*'yi açmadığınız sürece (kapalı) kendiliğinden hiçbir zaman yüklemez.
- **GitHub'dan şablonlar:** aradığınız sözcükler ya da adını verdiğiniz proje `api.github.com`'a gider; proje daha sonra GitHub'dan indirilir.
- **Ren'Py belgeleri, çevrimiçi okuma düğmesine basarsanız:** sayfaları `www.renpy.org`'dan okunur ve saklanır. İçlerinde arama bilgisayarınızda yapılır.
- **✨ Asistan, kullandığınızda:** sorunuz, açık betik, romanınızda neler olduğunun listesi ve Ren'Py belgelerinin uyan bölümleri seçtiğiniz yapay zekâya gider: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), yazdığınız adres (Diğer hizmet) ya da bu bilgisayarın dışında hiçbir yere (Bu PC'de, `127.0.0.1:11434`). **Test et** ve **Yenile** o hizmetten model listesini ister.
- **WebDAV / Nextcloud'a yedekleme (yalnızca o yeri eklerseniz):** ayarların kopyası, verdiğiniz kullanıcı adı ve uygulama parolasıyla yazdığınız adrese gider.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub; çubuk başta kapalıdır) diğer herkese açık aGolden uygulamalarını gösterir. Düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez ya da gönderilmez.

Koddaki adreslerin, sizin yazdıklarınızla birlikte tam listesi budur. Romanınız hiçbir zaman yüklenmez; tek istisna, asistana sorduğunuzda açık betiğin seçtiğiniz yapay zekâya gitmesidir. Hesap yok, reklam yok, analiz yok, günlük sunucusu yok.

## Açılır pencereler ve komut pencereleri

Sorular ve mesajlar uygulamanın kendi açılır pencereleridir; yalnızca dosya ya da klasör seçerken Windows'un kendi penceresi kullanılır. **Ayrı pencere** önizleme için fazladan bir pencere açar; o da uygulamayla birlikte kapanır. Komut penceresi yalnızca bir güncelleme yüklenirken (Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü yerine koyar, yeniden açar ve kendini kapatır) ve Tehlike alanındaki **Uygulamayı sıfırla** / **Kaldır** için görünür.

**Zorla kapat** (biri zaten açıkken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows onu kapatmayı reddederse, bir açılır pencere bunu söyler ve önce sorar. Uygulama ancak **Evet**'ten sonra, Windows'tan yönetici hakları istemek için Windows PowerShell'i bir kez başlatır (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz.

<a id="checking-it-yourself"></a>

## Kendiniz kontrol edin

- **Kod:** uygulamanın çalıştırdığı her şey bu depodadır (`desktop/` ve `web/`).
- **GitHub tarafından derlenir:** her sürüm, GitHub Actions tarafından bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub'ın kendi makinelerinde yapılır; hiçbir şey elle yüklenmez. Her sürüm commit'i belirtir ve tam derlemeye bağlantı verir.
- **İmzalı tasdikler:** GitHub, her dosyayı hangi derlemenin yaptığına dair bir kaydı imzalar. [GitHub CLI](https://cli.github.com) ile:
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 ve VirusTotal:** her sürüm dosyanın SHA-256 değerini listeler ve VirusTotal taramasına bağlantı verir (yaklaşık 70 antivirüs motoru).
- **Kendiniz derleyin:** depoyu fork'layıp *Build apps* iş akışını çalıştırın ya da bilgisayarınızda (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** geri alınamaz: uygulamanın ayarlarını ve yapay zekâ anahtarlarınızı silerler. **Romanlarınıza asla dokunulmaz.**

**Uygulamadan:** Ayarlar → **Tehlike alanı** (koyu kırmızı, siz açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve neyin gideceğini, neyin kalacağını tam olarak gösterir; Evet demedikçe hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve uygulamayı yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlamayı kaldırır, sonra .exe'nin nerede olduğunu söyler.
  **Kaydettiğim dosyaları da sil** kutusunu işaretlemezseniz (başta işaretsizdir) betiklerinizin, resimlerinizin, seslerinizin ve videolarınızın önceki kopyaları ve şablon klasörünüz kalır.

**Elle:** kapatın (sistem tepsisinden de), `aGoldenNovelMaker.exe` dosyasını koyduğunuz yerden silin, ardından `C:\Users\<you>\aGolden\aGoldenNovelMaker` klasörünü silin.
*Windows ile birlikte başlat*'ı açtıysanız önce kapatın.

## Notlar

- Henüz genç bir uygulama. Önem verdiğiniz bir romanda denemeden önce projenizin bir kopyasını saklayın (ya da Git kullanın).
- Sahneleri ve ekranları bu uygulama çizer; Ren'Py'ye yakındır ama çizen Ren'Py'nin kendisi değildir: **▶ Çalıştır** gerçeğini gösterir. Roman çalışırken Python kodunun oluşturduğu ekranlar çizilemez; kod olarak kalırlar.
- Yalnızca Ren'Py'nin oynatabildiği videolar (`.avi` ve `.mpg` gibi) listelenir, ama burada gösterilemez ya da değiştirilemez.
- Henüz Linux, Mac ya da telefon sürümü yok.
- İçindeki kod düzenleyici [CodeMirror 5](https://codemirror.net/5/)'tir (MIT lisansı, bkz. `web/vendor/codemirror-LICENSE.txt`). Kirill Live'ın [Tuesday JS](https://kirill-live.itch.io/tuesday-js) çalışması bir hikâye ağacının ne kadar iyi olabileceğini gösterdi; burada onun hiçbir kodu yok.
- Bir hobi projesidir, olduğu gibi, garantisiz sunulur.
- Bir hata mı buldunuz? [Bir issue açın](../../issues/new/choose) (kişisel bilgileri dışarıda tutun). Güvenlik sorunu mu? Bkz. [SECURITY.md](.github/SECURITY.md). Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Neler değişti

Bkz. [CHANGELOG.md](CHANGELOG.md). Her sürüm ayrıca bir öncekinden bu yana değişen dosyaları listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

Windows'ta Ren'Py için bir görsel roman yapıcı: hikâye ağacı, bloklar ve kod, sahneler, karakterler, ekranlar, dönüşümler, sesler, videolar, derleme kuralları ve çeviriler. Kendi .rpy betiklerinizi düzenler. Hesap yok, izleme yok.
