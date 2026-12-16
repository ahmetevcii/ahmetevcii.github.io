+++
title = "Exploring Billionaires Data with R / R ile Milyarderler Veri Analizi"
date = 2026-12-16T16:59:00+03:00
draft = false
tags = ["r", "tidyverse", "data-analysis", "project"]
+++

[TR](#tr) | [EN](#en)

## TR

**Proje nedir?** CORGIS milyarderler veri setini R ve tidyverse ile inceledim. Çalışmanın tamamı R Markdown dosyası olarak [GitHub'da](https://github.com/ahmetevcii/billionaires-analysis).

**Hangi problemi ele alıyor?** Veri setinde gizli eksik değerler ve imkânsız değerler var: boş hücreler, `nan`, `Unknown`, yaşı 0 ya da negatif olan satırlar, GDP ve kuruluş yılı 0 olanlar. Amaç önce veriyi dürüstçe temizlemek, sonra servet, yaş, sektör ve servet türü arasındaki ilişkilere bakmak.

**Araçlar ve yöntemler.** R, tidyverse (dplyr, tidyr, ggplot2, purrr), knitr ve R Markdown. Analiz altı aşamada ilerliyor: içe aktarma ve denetim, özel fonksiyonlar, tablo birleştirme ve yeniden şekillendirme, `purrr`, grafikler ve yönetici özeti.

**Öne çıkan teknik kararlar:**

- **Önce denetim.** İmkânsız değerleri (yaş 0, negatif yaş, GDP 0, kuruluş yılı 0) `NA` yaptım. GDP'de çok fazla 0 olduğu için satırları GDP'ye göre silmedim.
- **Servet oranı.** `wealth_rate` fonksiyonuyla serveti yaşa göre oranladım (servet bölü yaşın onda biri), böylece "yaşına göre zengin" olanları görebildim. `class_rate` ile bunu terciles üzerinden Düşük, Orta ve Yüksek diye üçe böldüm.
- **Spearman korelasyonu.** Servet dağılımı çarpık olduğu için ortalama yerine medyana ve Pearson yerine Spearman korelasyonuna baktım.
- **`purrr` ile döngüsüz özet.** `map_dfr` ile tüm sayısal sütunlar için tek fonksiyonla özet tablo çıkardım, `nest`, `map` ve `possibly` ile sektör gruplarını ayrı ayrı analiz ettim.

**Sonuçlar** (son çalıştırmadan):

- Temizlikten sonra 1.760 kişiye ait 2.216 satır kaldı, 398 satır çıkarıldı. Veri 3 yılı kapsıyor, bu yüzden bir kişi birden fazla kez geçebiliyor.
- Servetin medyanı 2,1 milyar, ortalaması 3,73 milyar: dağılım çarpık.
- Satırların %34,4'ü miras serveti. Bu oran Yüksek servet oranı grubunda %42,2, Düşük grupta %28,3.
- Sektör grupları arasında medyan servet birbirine yakın (2,0 ile 2,3 milyar), ama en büyük servet Teknoloji ve sağlık grubunda 76,0 milyar, Kaynak ve sanayi grubunda 18,6 milyar.
- Yaş ve servet arasındaki ilişki zayıf: gruplara göre Spearman rho -0,01 ile 0,26 arasında.

**Grafikler.** Dört grafik üretiyorum (ggplot2). Hepsi son çalıştırmanın çıktısı.

**1. Sektör grubuna göre servet** (kutu grafiği ve nokta dağılımı, log ölçek). Medyan servet her grupta 2,0 ile 2,3 milyar arasında, yani fark üst uçlarda.

![Sektör grubuna göre servet](/images/billionaires/plot1-net-worth-by-industry.png)

**2. Bloklara göre servet oranı** (yoğunluk grafiği, kesikli çizgiler tercile sınırları). Yüksek grubun payı G7'de en yüksek (%36,8), Doğu Asya merkezlerinde en düşük (%27,1). Bloklar için 15 ülkelik küçük bir eşleme tablosu yaptım (G7, BRIC, Doğu Asya merkezleri); tabloda olmayan ülkeler `anti_join` ile görülüyor ve `left_join` sonrası "Other" oluyor.

![Bloklara göre servet oranı](/images/billionaires/plot2-wealth-rate-by-bloc.png)

**3. Yaş ve servet** (her sektör grubu için dağılım grafiği ve LOESS çizgisi). Spearman rho -0,01 ile 0,26 arasında, yani ilişki zayıf.

![Yaş ve servet](/images/billionaires/plot3-age-vs-net-worth.png)

**4. Servet türüne göre dört ölçü** (ortalama ± 1 standart hata; `pivot_longer` ile uzun veriye çevirip tek grafikte çizdim). Ortalama servet en yüksek Kurucu (finans dışı), en düşük Yönetici grubunda.

![Servet türüne göre dört ölçü](/images/billionaires/plot4-metrics-by-wealth-type.png)

**Nasıl çalıştırılır?** R ve `tidyverse`, `knitr` paketleri gerekli. `billionaires.Rmd` dosyasını RStudio'da açıp **Knit**'e basman yeterli. CSV yoksa dosya CORGIS'ten indiriliyor.

**Neler öğrendim?** Eksik ve imkânsız değerleri sessizce silmek yerine nedenini yazarak işlemenin analizi daha güvenilir yaptığını, ve `purrr` ile döngü yazmadan gruplu analiz yapmanın kodu kısalttığını öğrendim.

**Sınırlar ve sonraki adımlar.** Veri yalnızca 3 yıl içeriyor ve tekrar eden kişiler ayıklanmadı. Neyin "geçersiz" sayılacağı seçimi sonuçları etkiliyor. Korelasyonlar tanımlayıcı, nedensellik göstermiyor. İleride kişi bazında tekilleştirme ve zamana göre karşılaştırma yapılabilir.

## EN

**What is it?** I explored the CORGIS billionaires dataset with R and the tidyverse. The whole analysis is one R Markdown file on [GitHub](https://github.com/ahmetevcii/billionaires-analysis).

**What problem does it address?** The data has hidden missing and impossible values: blank cells, `nan`, `Unknown`, ages of 0 or below, and zero GDP or founding years. The goal was to clean the data honestly first, then look at how wealth, age, industry and wealth type relate.

**Tools and methods.** R, tidyverse (dplyr, tidyr, ggplot2, purrr), knitr and R Markdown. The analysis has six stages: import and audit, custom functions, join and reshape, `purrr`, plots, and an executive summary.

**Key technical decisions:**

- **Audit first.** I turned impossible values (age 0, negative age, GDP 0, founding year 0) into `NA`. GDP has too many zeros, so I did not drop rows based on GDP.
- **Wealth rate.** The `wealth_rate` function divides net worth by age over ten, to show who is rich for their age. `class_rate` splits it into Low, Medium and High tiers with terciles.
- **Spearman correlation.** Net worth is skewed, so I looked at the median and used Spearman instead of Pearson.
- **Loop-free summaries with `purrr`.** `map_dfr` builds a summary table for all numeric columns with one function, and `nest`, `map` and `possibly` analyze each industry group separately.

**Results** (from the last run):

- After cleaning, 2,216 rows (1,760 people) remain and 398 rows were removed. The data covers 3 years, so one person can appear more than once.
- Median net worth is 2.1 billion and the mean is 3.73 billion: the distribution is skewed.
- 34.4% of rows are inherited wealth: 42.2% in the High wealth-rate tier and 28.3% in the Low tier.
- Median net worth is similar across industry groups (2.0 to 2.3 billion), but the largest fortune is 76.0 billion in Technology & health and 18.6 billion in Resources & industry.
- Age and net worth are only weakly related: Spearman rho ranges from -0.01 to 0.26 across groups.

**Plots.** The analysis produces four ggplot2 plots, all from the last run.

**1. Net worth by industry group** (boxplot with jittered points, log scale). Median net worth is 2.0 to 2.3 billion in every group, so the difference is at the top.

![Net worth by industry group](/images/billionaires/plot1-net-worth-by-industry.png)

**2. Wealth rate by bloc** (density, dashed lines are the tier cut points). The High tier share is highest in G7 (36.8%) and lowest in East Asia hubs (27.1%). For the blocs I made a small lookup table of 15 countries (G7, BRIC, East Asia hubs); countries not in it show up with `anti_join` and become "Other" after the `left_join`.

![Wealth rate by bloc](/images/billionaires/plot2-wealth-rate-by-bloc.png)

**3. Age and net worth** (scatter plot with a LOESS line for each industry group). Spearman rho runs from -0.01 to 0.26, so the relation is weak.

![Age and net worth](/images/billionaires/plot3-age-vs-net-worth.png)

**4. Four metrics by wealth type** (mean ± 1 standard error; I reshaped the data with `pivot_longer` to draw all four in one figure). Mean net worth is highest for Founder (non-finance) and lowest for Executive.

![Four metrics by wealth type](/images/billionaires/plot4-metrics-by-wealth-type.png)

**How to run it.** You need R with `tidyverse` and `knitr`. Open `billionaires.Rmd` in RStudio and click **Knit**. If the CSV is missing, the file is downloaded from CORGIS.

**What I learned.** Documenting why a value is invalid instead of silently deleting it makes an analysis more trustworthy, and `purrr` keeps grouped analysis short without writing loops.

**Limitations and next steps.** The data covers only 3 years and repeated people are not de-duplicated. The definition of "invalid" affects the results, and the correlations are descriptive, not causal. Next steps could be person-level de-duplication and comparing across years.
