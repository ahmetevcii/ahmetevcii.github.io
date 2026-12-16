+++
title = "VMotors: Car Gallery Management with ASP.NET Core MVC / VMotors: ASP.NET Core MVC ile Oto Galeri Yönetimi"
date = 2026-12-16T16:55:00+03:00
draft = false
tags = ["asp.net-core", "mvc", "csharp", "sqlite", "project"]
+++

[TR](#tr) | [EN](#en)

## TR

**Proje nedir?** VMotors, bir oto galerinin stoklarını, müşterilerini ve satışlarını yönetmek için yazdığım bir ASP.NET Core MVC uygulaması. CIF205 Web Tasarımı ve Programlama dersi için hazırladım. Kodu [GitHub'da](https://github.com/ahmetevcii/vmotors) bulabilirsin.

**Hangi problemi çözüyor?** Galeri sahibi araçları, müşterileri ve satışları tek yerden yönetmek, ziyaretçiler de araçları inceleyip talep göndermek istiyor. Uygulama iki yüz sunuyor: giriş gerektirmeyen herkese açık bir vitrin ve rol tabanlı (Admin ve Kullanıcı) bir panel.

**Araçlar ve yöntemler.** ASP.NET Core MVC (.NET 8) ve C#, Razor görünümleri, Bootstrap 5 ile koyu tema, SQLite ve Entity Framework Core, çerez tabanlı kimlik doğrulama.

**Öne çıkan teknik kararlar:**

- **Şifreler hash'li.** ASP.NET'in `PasswordHasher` sınıfını kullandım, şifreler veritabanında açık metin olarak durmuyor.
- **Her POST için sahte istek koruması.** `AutoValidateAntiforgeryToken` filtresini global olarak ekledim, her formda ayrı ayrı yazmam gerekmedi.
- **Oturum her istekte doğrulanıyor.** Çerezdeki kullanıcının hâlâ var olduğunu ve rolünün değişmediğini kontrol ediyorum. Admin bir kullanıcıyı silerse ya da rolünü değiştirirse oturumu hemen geçersiz oluyor.
- **Kâr saklanmıyor, hesaplanıyor.** Kâr, satış tutarı eksi alış fiyatı olarak her seferinde hesaplanıyor, böylece veri tutarsız kalamaz.
- **İş kuralları kodda.** Satış eklenince araç "Satıldı", satış silinince "Stokta" oluyor. Satışı olan araç ya da müşteri silinemiyor. Sistemde en az bir admin kalmak zorunda.
- **Bildirimler basit tutuldu.** Admin sayfasındaki JavaScript, 10 saniyede bir `fetch` ile yeni bildirim var mı diye soruyor ve sağ altta bir kutucuk gösteriyor.

**Sonuç.** Çalışan bir galeri uygulaması ortaya çıktı: 28 örnek araç, herkese açık vitrin, yönetim paneli, talep ve bildirim akışı. İlk çalıştırmada veritabanı kendiliğinden oluşuyor ve örnek veriyle doluyor.

**Neler öğrendim?** MVC'de sorumlulukları ayırmayı (Model, Controller, View), kimlik doğrulama ile yetkilendirmenin farkını ve güvenlik ayarlarını tek tek yazmak yerine merkezî bir yerde toplamanın daha güvenli olduğunu gördüm.

**Sınırlar ve sonraki adımlar.** Veritabanı şeması `EnsureCreated` ile oluşuyor ve bir tabloyu elle `CREATE TABLE IF NOT EXISTS` ile ekliyorum, yani EF Core migration kullanmıyorum. Otomatik test yok, bildirimler gerçek zamanlı değil (düzenli sorgu). Demo hesaplar ve örnek veri içine gömülü, bu yüzden üretim için hazır değil. Sıradaki adımlar migration'lar, testler ve bildirimler için SignalR olabilir.

## EN

**What is it?** VMotors is an ASP.NET Core MVC app for managing a car gallery: stock, customers and sales. I built it for the CIF205 Web Design and Programming course. The code is on [GitHub](https://github.com/ahmetevcii/vmotors).

**What problem does it address?** A gallery owner wants to manage cars, customers and sales in one place, while visitors want to browse cars and send requests. The app has two sides: a public showroom that needs no login, and a role-based panel (Admin and User).

**Tools and methods.** ASP.NET Core MVC (.NET 8) and C#, Razor views, Bootstrap 5 with a dark theme, SQLite with Entity Framework Core, cookie authentication.

**Key technical decisions:**

- **Hashed passwords.** I used ASP.NET's `PasswordHasher`, so passwords are never stored as plain text.
- **Anti-forgery on every POST.** I added the `AutoValidateAntiforgeryToken` filter globally instead of repeating it per form.
- **Session checked on every request.** The cookie handler confirms the user still exists and the role has not changed. If an admin deletes a user or changes a role, that session becomes invalid immediately.
- **Profit is calculated, not stored.** Profit is the sale price minus the purchase price, computed each time, so the data cannot drift out of sync.
- **Business rules in code.** Adding a sale marks the car as sold and deleting it puts the car back in stock. Cars or customers with sales cannot be deleted. At least one admin must always exist.
- **Simple notifications.** JavaScript on the admin pages polls with `fetch` every 10 seconds and shows a toast when something new arrives.

**Result.** A working gallery app: 28 sample cars, a public showroom, an admin panel, and request and notification flows. On first run the database is created and filled with sample data automatically.

**What I learned.** Separating responsibilities in MVC (Model, Controller, View), the difference between authentication and authorization, and that putting security settings in one central place is safer than repeating them everywhere.

**Limitations and next steps.** The schema is created with `EnsureCreated` plus one manual `CREATE TABLE IF NOT EXISTS`, so there are no EF Core migrations. There are no automated tests, notifications are polled rather than real-time, and demo accounts and sample data are built in, so it is not production-ready. Next steps could be migrations, tests, and SignalR for notifications.
