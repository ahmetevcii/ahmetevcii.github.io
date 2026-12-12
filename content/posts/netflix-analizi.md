+++
title = "Netflix Content Analysis with R / R ile Netflix İçerik Analizi"
date = 2026-12-12T04:30:00+03:00
draft = false
+++

**TR**

Netflix'teki film ve dizilerin dağılımını merak ettim ve Kaggle'daki "Netflix Movies and TV Shows" veri setini (8.807 kayıt, 12 sütun) R ve tidyverse ile inceledim. Projenin tamamı [GitHub'da](https://github.com/ahmetevcii/netflix-analizi).

**Veri temizleme.** Tarih sütununu yazıdan tarihe çevirdim, eksik yönetmen, oyuncu ve ülke değerlerini "Bilinmiyor" ile doldurdum, süre sütununu film için dakika, dizi için sezon sayısı olarak ikiye ayırdım ve süresi yanlış sütuna kaymış 3 filmi düzelttim.

**Bulgular:**

- İçeriğin yaklaşık %70'i film (6.131), %30'u dizi (2.676).
- En çok içerik 2019'da eklenmiş. Film sayısı 2019'da zirve yapıp (1.424) sonra düşmüş. Veri seti Eylül 2021'de bittiği için 2021'deki düşüş gerçek bir düşüş sayılmaz.
- ABD açık ara birinci, ardından Hindistan ve Birleşik Krallık geliyor.
- En yaygın tür International Movies (2.752), ardından Dramas ve Comedies.
- Filmlerin medyan süresi 98 dakika.
- Türkiye'nin yer aldığı 113 içerik var: 83 film ve 30 dizi.

**Öğrendiklerim.** Bir içerik birden fazla ülke ve türde listelendiği için toplamlar kayıt sayısını aşıyor. Bunu analizde not ettim. Ayrıca eksik verinin bir kısmını silmek yerine etiketlemenin analizi daha dürüst yaptığını gördüm.

**EN**

I wanted to understand what is on Netflix, so I explored the Kaggle "Netflix Movies and TV Shows" dataset (8,807 records, 12 columns) using R and the tidyverse. The full project is on [GitHub](https://github.com/ahmetevcii/netflix-analizi).

**Data cleaning.** I converted the date column from text to dates, filled missing director, cast and country values with "Unknown", split the duration column into minutes for movies and seasons for TV shows, and fixed 3 movies whose duration had slipped into the rating column.

**Findings:**

- About 70% of the content is movies (6,131) and 30% is TV shows (2,676).
- The most content was added in 2019. Movies peaked that year (1,424) and declined afterwards. The dataset ends in September 2021, so the drop in 2021 is not a real decline.
- The United States leads by a wide margin, followed by India and the United Kingdom.
- The most common genre is International Movies (2,752), followed by Dramas and Comedies.
- The median movie length is 98 minutes.
- 113 titles involve Turkey: 83 movies and 30 TV shows.

**What I learned.** Titles can list several countries and genres, so totals exceed the number of records, and I noted this in the analysis. I also saw that labeling missing values is often more honest than dropping them.
