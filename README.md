# Family TV

[Lista za TiviMate](https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u) · [Dnevna provera linkova](https://github.com/BojanKocijan/family-tv/actions/workflows/check.yml) · [Uputstvo za TiviMate](https://tivimate.com/faq)

Lista ima 81 kanal u 14 grupa. Svaka stavka ima adresu za ikonicu. KTV je označen inicijalima. Video se učitava direktno od izvora. Dostupnost zavisi od programa, zemlje i uslova emitera. Sama tehnička dostupnost ne potvrđuje dozvolu za zaseban plejer u Holandiji za svih 81 kanal.

## Osvežavanje postojeće liste

U TiviMate-u izaberi **Settings → Playlists → Family TV → Update playlist**. Ako nove grupe nisu vidljive, proveri **Manage groups → Hide new groups on update**. Besplatna verzija zahteva ručno osvežavanje. Za automatsko osvežavanje u Premium verziji otvori **Update options**.

## TV vodič

Prilikom provere 1. januara 2027. za 47 kanala pronađeni su termini i nazivi emisija u osam besplatnih izvora [EPGShare01](https://epgshare01.online/). Podaci se učitavaju sa njihovog servera. Pokrivenost i tačnost termina mogu da se menjaju. Za preostale kanale TiviMate može da prikaže „No information“.

1. Osveži listu pa otvori **Settings → Playlists → Family TV → EPG sources**. Uključi željene izvore.
2. Ako ih nema, kopiraj adresu pojedinačnog izvora iz tabele i dodaj je u **Settings → EPG → EPG sources → Add source**. Zatim ga uključi za Family TV. Besplatna verzija dozvoljava jedan izvor vodiča. U Premium verziji počni sa NL1 i RS1.
3. Izaberi **Settings → EPG → Update EPG**. Ako nedostaje raspored pojedinačnog kanala, zadrži **OK → Assign EPG** i proveri pod kojim imenom se vodi.

| Program | Povezani kanali | XMLTV |
|---|---:|---|
| Holandija i tri međunarodna kanala | 17 | [NL1](https://epgshare01.online/epgshare01/epg_ripper_NL1.xml.gz) |
| Srbija i region | 13 | [RS1](https://epgshare01.online/epgshare01/epg_ripper_RS1.xml.gz) |
| Hrvatska i France 24 | 8 | [HR1](https://epgshare01.online/epgshare01/epg_ripper_HR1.xml.gz) |
| BiH i Crna Gora | 2 | [BA1](https://epgshare01.online/epgshare01/epg_ripper_BA1.xml.gz) |
| KiKA i NHK World Japan | 2 | [DE1](https://epgshare01.online/epgshare01/epg_ripper_DE1.xml.gz) |
| DW, TRT World i CGTN Documentary | 3 | [TR1](https://epgshare01.online/epgshare01/epg_ripper_TR1.xml.gz) |
| TV1 | 1 | [BG1](https://epgshare01.online/epgshare01/epg_ripper_BG1.xml.gz) |
| Euronews na mađarskom | 1 | [HU1](https://epgshare01.online/epgshare01/epg_ripper_HU1.xml.gz) |

## Dodavanje na televizoru

1. U TiviMate-u otvori **Settings → Playlists → Add playlist**.
2. Izaberi **Use your phone or computer** i skeniraj QR kod. Možeš i da otvoriš [tivimate.com/add](https://tivimate.com/add) na telefonu i uneseš kod sa televizora.
3. Izaberi **M3U playlist**, nalepi direktnu adresu liste i pošalji je na televizor. Ako unosiš daljinskim, u meniju **Add playlist** izaberi **M3U playlist → Enter URL**.
4. Sačekaj učitavanje, nazovi listu **Family TV** i proveri ponuđene izvore vodiča. Sačuvaj listu.
5. U TV vodiču pritisni strelicu ulevo da izabereš grupu, pa **OK** na željenom kanalu.

```text
https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u
```

## Provera linkova

GitHub Actions je podešen za dnevnu proveru u 05.27 UTC, kao i za ručno pokretanje. Otvori poslednje izvršavanje i pogledaj **Summary**. Rezultati prikazuju odgovor početne HLS liste sa mreže na kojoj provera radi. Ne proveravaju sliku, zvuk ili prava prenosa. Nijedan kanal se automatski ne uklanja. Lokalna provera se pokreće iz korena projekta komandom `python3 check.py` uz instaliran curl.

## Izvori i izbor kanala

Zadrži putanju `tv.m3u` na grani `main`. Dodaj samo kanale za koje emiter ili ovlašćeni distributer dozvoljava besplatno gledanje u Holandiji preko zasebnog plejera i deljenje veze. Zabeleži izvor potvrde pre dodavanja. Izostavi privatne adrese, pristupne podatke, privremene tokene i sadržaj iza pretplate. Poštuj geografska ograničenja.

Za raniju listu korišćene su stranice emitera i [IPTV-org katalozi](https://github.com/iptv-org/iptv/tree/master/streams). Ikonice su povezane preko [IPTV-org](https://github.com/iptv-org/database), [tv-logos](https://github.com/tv-logo/tv-logos) i stranica emitera. Nijedan spoljni katalog se ne uvozi automatski.

[RTS Svet](https://rtsplaneta.rs/sr_lat/static/4/cesta-pitanja) dostupan je besplatno iz inostranstva preko RTS Planete. Za njega koristi zvaničnu uslugu.
