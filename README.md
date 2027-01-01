# Family TV

[Zvanično gledanje: RTS, N1, Nova S i drugi](official-watch.md) · [Lista za TiviMate](https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u) · [Dnevna provera linkova](https://github.com/BojanKocijan/family-tv/actions/workflows/check.yml) · [Uputstvo za TiviMate](https://tivimate.com/faq)

Lista ima 81 kanal u 14 grupa. Svaka stavka ima adresu za ikonicu. KTV je označen inicijalima. Video se učitava direktno od izvora. Dostupnost zavisi od programa, zemlje i uslova emitera. Sama tehnička dostupnost ne potvrđuje dozvolu za zaseban plejer u Holandiji za svih 81 kanal.

## Osvežavanje postojeće liste

U TiviMate-u izaberi **Settings → Playlists → Family TV → Update playlist**. Ako nove grupe nisu vidljive, proveri **Manage groups → Hide new groups on update**. Besplatna verzija zahteva ručno osvežavanje. Za automatsko osvežavanje u Premium verziji otvori **Update options**.

## TV vodič

Prilikom provere 1. januara 2027. za 52 kanala pronađeni su termini i nazivi emisija u deset besplatnih izvora [EPGShare01](https://epgshare01.online/). Podaci se učitavaju sa njihovog servera. Pokrivenost i tačnost termina mogu da se menjaju. Za preostale kanale TiviMate može da prikaže „No information“.

1. Osveži listu pa otvori **Settings → Playlists → Family TV → EPG sources**. Uključi željene izvore.
2. Ako ih nema, kopiraj adresu pojedinačnog izvora iz tabele i dodaj je u **Settings → EPG → EPG sources → Add source**. Zatim ga uključi za Family TV. Besplatna verzija dozvoljava jedan izvor vodiča. U Premium verziji počni sa NL1 i RS1.
3. Izaberi **Settings → EPG → Update EPG**. Ako su baš svi kanali prazni, proveri da li su izvori uključeni za Family TV (ne samo za drugu listu). Ako nedostaje raspored pojedinačnog kanala, zadrži **OK → Assign EPG** i proveri pod kojim imenom se vodi.

| Program | Povezani kanali | XMLTV |
|---|---:|---|
| Holandija i tri međunarodna kanala | 17 | [NL1](https://epgshare01.online/epgshare01/epg_ripper_NL1.xml.gz) |
| Srbija i region | 15 | [RS1](https://epgshare01.online/epgshare01/epg_ripper_RS1.xml.gz) |
| Hrvatska i France 24 | 8 | [HR1](https://epgshare01.online/epgshare01/epg_ripper_HR1.xml.gz) |
| BiH i Crna Gora | 2 | [BA1](https://epgshare01.online/epgshare01/epg_ripper_BA1.xml.gz) |
| KiKA i NHK World Japan | 2 | [DE1](https://epgshare01.online/epgshare01/epg_ripper_DE1.xml.gz) |
| DW, TRT World i CGTN Documentary | 3 | [TR1](https://epgshare01.online/epgshare01/epg_ripper_TR1.xml.gz) |
| TV1 | 1 | [BG1](https://epgshare01.online/epgshare01/epg_ripper_BG1.xml.gz) |
| Euronews na mađarskom | 1 | [HU1](https://epgshare01.online/epgshare01/epg_ripper_HU1.xml.gz) |
| TVR Internațional i TVR Info | 2 | [RO1](https://epgshare01.online/epgshare01/epg_ripper_RO1.xml.gz) |
| ERT Cosmos | 1 | [GR1](https://epgshare01.online/epgshare01/epg_ripper_GR1.xml.gz) |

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

[RTS Svet uživo](https://rtsplaneta.rs/sr_lat/live/tv/16889/rts-svet) dostupan je besplatno iz inostranstva preko RTS Planete. Za njega koristi zvaničnu uslugu.


## Dodatni besplatni programi — zvanično gledanje (provereno 1. januara 2027.)

Ovo su stranice ili aplikacije samih emitera i ovlašćenih distributera; nisu M3U adrese. Besplatno gledanje preko zvanične platforme nije isto što i dozvola da se njen video transport izdvoji i objavi u javnoj TiviMate listi. U ovoj proveri nijedan novi stabilan direktni TV link nije ispunio oba uslova (dozvola za zasebni plejer i za deljenje linka u Holandiji). Postojećih 81 kanala i njihove EPG postavke zato nisu menjani. Dozvola za svaki od tih ranijih linkova nije pojedinačno potvrđena.

| Program | Jezik / sadržaj | Zvanični način gledanja | Potvrda i ograničenje |
|---|---|---|---|
| GOOI&meer | NL, Hilversum i okolina | [Kijk live](https://gooienmeer.nl/kijk/live) | [Emiter](https://gooienmeer.nl/frequenties) navodi KPN 1379 i Ziggo 47 za postojeće korisnike tih operatera; besplatan web pristup je odvojen od TV pretplate. Nema dokumentovanog novog direktnog HLS linka za zasebni plejer. |
| NPO 1, 2, 3, 1 Extra, Politiek & Nieuws | NL, opšti program, obrazovni, dečji i vesti | [NPO Start](https://npo.nl/start), besplatna aplikacija | [NPO korisnička služba](https://npo.nl/service/npo-start) potvrđuje besplatne prenose uživo i bez naloga. [NPO raspored](https://npo.nl/service/npo-en-zenders): Zapp/Zappelin od 18.12.2026. na NPO 2; NPO 3 ima više sporta i događaja. |
| NOS | NL, vesti i sport | [NOS Live](https://nos.nl/live) | U rasporedu je vidljivo kada kreće sledeći prenos; nije 24-časovni sportski kanal. Poštovati prava za svaki događaj. |
| Bright TV | NL, tehnologija i edukacija | [Rakuten TV – Bright](https://www.rakuten.tv/nl/live_channels/bright-tv-nl?q=bright), Samsung TV Plus | [Bright](https://www.bright.nl/pagina/tvkanaal) potvrđuje besplatno gledanje uz oglase, bez pretplate i naloga. Odabrati zvaničnu aplikaciju/stranicu. |
| Rakuten TV Live | NL/EN i drugi jezici, film, dečji i sportski program, vesti | [Rakuten TV](https://www.rakuten.tv/nl) → Live TV | [Holandska podrška](https://support.rakuten.tv/hc/nl-nl/articles/360016822920-Live-TV) opisuje besplatne kanale i opciju gledanja bez naloga na Smart TV. Izabrati samo besplatne stavke; katalog, jezici i oglasi se menjaju. |
| RTS Svet (i RTS 1, 2, 3 kao moguća dodatna ponuda) | SR, opšti program, obrazovanje i vesti | [RTS Svet uživo](https://rtsplaneta.rs/sr_lat/live/tv/16889/rts-svet) / [RTS Planeta](https://rtsplaneta.rs/) | [Uslovi, član 7](https://rtsplaneta.rs/sr_lat/static/3/uslovi-koriscenja) navode RTS 1, 2, 3 i Svet besplatno iz inostranstva, ali [FAQ](https://rtsplaneta.rs/sr_lat/static/4/cesta-pitanja) navodi samo RTS Svet kao besplatni TV kanal izvan Srbije. RTS Svet je potvrđen u oba izvora; dostupnost RTS 1, 2 i 3 iz NL nije testirana. Proveriti ih u aplikaciji. Potreban nalog; sadržaj može imati teritorijalna ograničenja. |
| N1 Srbija i Nova S | SR, vesti i opšti program | [N1 uživo](https://n1nova.live/n1-uzivo.html) / [Nova S uživo](https://n1nova.live/novas-uzivo.html) | [N1 objava](https://n1info.rs/vesti/um-omogucila-gledaocima-iz-inostranstva-da-prate-nase-programe-link-za-uzivo-gledanje/) upućuje na ovaj portal za gledanje van Srbije. Stranica se otvara; reprodukcija iz NL nije testirana. Ne koristiti druge nezvanične linkove. |
| HRT International | HR, opšti program i kultura za dijasporu | [HRTi](https://hrti.hrt.hr/) | [HRT distribucija](https://o-nama.hrt.hr/distribucija/kako-gledati-hrt-international-hrt-int-2751) potvrđuje međunarodni kanal i besplatan nekodirani satelitski prijem u Evropi; [HRT javna objava](https://glashrvatske.hrt.hr/hr/preporucujemo/glas-hrvatske-portal-za-izvandomovinsku-hrvatsku-1891651) navodi HRT Int. u ponudi bez registracije. Poštovati ograničenja HRTi. |
| RTCG | CG, javni program | [TV uživo](https://rtcg.me/tv/tv-uzivo.html) | Zvanična stranica preporučuje i MNE Play aplikaciju. Dostupnost pojedinačnih programa iz NL nije potvrđena; ne dodavati novi direktni stream bez dozvole. |
| NASA+ / NASA Live | EN, nauka i svemir | [NASA Live](https://www.nasa.gov/live/), [NASA+](https://plus.nasa.gov/) | NASA navodi besplatni servis i raspored; nisu svi prenosi stalni. Nije pronađen aktuelni, zvanično objavljeni stalni direktni HLS link. |
| Sky News | EN, vesti | [Sky News live](https://news.sky.com/watch-live) | Zvanična stranica za gledanje uživo; nije potvrđeno da je svaki prenos dostupan iz NL ili da je direktni manifest dopušten za deljenje. |
| FIFA+ | EN / drugi jezici, fudbal | [FIFA+ na DAZN](https://inside.fifa.com/organisation/media-releases/fifa-plus-dazn-global-home-of-football) → zvanični DAZN link | FIFA je 2026. saopštila da je FIFA+ sada ekskluzivno na DAZN, besplatno za određeni sadržaj. Proveriti da li je konkretna utakmica dostupna i označena kao besplatna u NL; ne uključuje automatski premijum lige. |
| ESA Web TV | EN / drugi jezici, nauka i svemir | [ESA Web TV](https://watch.esa.int/) | [ESA Holandija](https://www.esa.int/Space_in_Member_States/The_Netherlands/ESA_Web_TV) potvrđuje kontinuirani web kanal; [uslovi korišćenja](https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos) razlikuju ESA i materijal trećih strana, pa ne dodajemo neprovereni sirovi HLS. |
| EU Parliament / EBS | EN/NL kada je simultani prevod dostupan, institucionalne vesti | [EP Multimedia Centre](https://multimedia.europarl.europa.eu/) / [EBS raspored](https://audiovisual.ec.europa.eu/en/about-ebs) | [EP web streaming](https://www.europarl.europa.eu/website/multimedia-centre/en/webstreaming.html) i EBS podržavaju zvanično ugrađivanje plejera. Ne dokumentuju stabilne direktne HLS adrese u ovim uputstvima. |
| Debat Direct | NL, parlament | [Debat Direct](https://debatdirect.tweedekamer.nl/) | [Tweede Kamer](https://www.tweedekamer.nl/debat_en_vergadering/debat-direct) nudi besplatnu aplikaciju za Android TV/Apple TV i druge uređaje; podrška dozvoljava zvanični embed uz prihvatanje licence, ne objavu neproverenog sirovog HLS linka. |

**BVN i NPO 2 Extra nisu dodati.** [Konačna odluka holandskog ministarstva](https://zoek.officielebekendmakingen.nl/stcrt-2026-15867.html) utvrđuje završetak 31.12.2026; stare stranice i liste koje ih nude mogu biti zastarele.

### GOOI&meer: ProtocolException

Greška je prvobitno prijavljena u TiviMate-u, a naknadni snimak vlasnika pokazuje da kanal ponovo radi. To ukazuje na prolazni problem, ne nužno trajno neispravan URL. Zvanična stranica za gledanje je dostupna, ali nismo pronašli dokumentaciju koja potvrđuje dozvolu za zasebni direktni URL. Ne preporučujemo menjanje protokola, lažne HTTP zaglavlja, izvlačenje tokena ili geografsko zaobilaženje. Možeš koristiti zvaničnu stranicu u TV pregledaču. TV vodič (EPG) i reprodukcija su odvojene stvari: prisutan raspored ne popravlja neispravan video link. Ako raspored izostane, proveri da je EPG izvor uključen za tu listu, zatim probaj Update EPG i Assign EPG za isti kanal. Ne pravi privatne ili objedinjene kopije EPG datoteka bez dozvole. Besplatna verzija TiviMate podržava jednu listu i jedan EPG izvor, Premium više; pogledaj [TiviMate FAQ](https://tivimate.com/faq). Dostupni audio i titlovi zavise od emitera; plejer ne prevodi automatski.

### Provera pre svakog novog dodavanja

- Zabeležiti naziv, jezik, datum, tačan javni URL emitera i njegovu dokumentaciju koja potvrđuje besplatno zasebno gledanje i deljenje veze u NL; posebno tehnički rezultat.
- Provera teksta HLS manifesta bez slanja korisničkih podataka može pokazati da početna lista odgovara. To ne dokazuje dozvolu, kvalitet slike/zvuka ili TV kompatibilnost. Ne preuzimati video/audio segmente.
- Ako nedostaje dozvola ili stabilna adresa, dodati samo zvanični link za gledanje u ovu tabelu. Ne uvoziti nezvanične liste, ni njihove varijante ili zamene.
- Ne uklanjati stare stavke automatski: označiti šta nije potvrđeno i predložiti vlasniku da odluči o reviziji liste.
