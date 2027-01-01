# Family TV

[Direktna M3U lista za TiviMate](https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u)

Lista okuplja holandske, srpske, regionalne i međunarodne kanale. SOS Kanal Plus je u grupi **Sport**, a CMC i četiri srpska muzička izvora u grupi **Muzika iz regiona**. SBS6 Classics prikazuje emisije iz arhive SBS6. Video se preuzima direktno od izvora. Dostupnost zavisi od emitera i lokacije gledaoca. Lista nema ugrađen programski vodič (EPG).

## Osvežavanje postojeće liste

U TiviMate-u izaberi **Settings → Playlists → Family TV → Update playlist**. Ako nove grupe nisu vidljive, proveri **Manage groups → Hide new groups on update**. Besplatna verzija zahteva ručno osvežavanje. Za automatsko osvežavanje u Premium verziji otvori **Update options**.

Provera od 1. januara 2027. obuhvatila je sliku i zvuk na kratkom uzorku za 52 nova izvora. Ukupno je na listi 81 kanal u 14 grupa. Dostupnost uživo može da se promeni. Europe by Satellite prikazuje najavu van termina prenosa.

## Dodavanje na televizoru

1. U TiviMate-u otvori **Settings → Playlists → Add playlist**.
2. Izaberi **Use your phone or computer** i skeniraj QR kod. Možeš i da otvoriš [tivimate.com/add](https://tivimate.com/add) na telefonu i uneseš kod sa televizora.
3. Izaberi **M3U playlist**, nalepi direktnu adresu liste i pošalji je na televizor. Ako unosiš daljinskim, u meniju **Add playlist** izaberi **M3U playlist → Enter URL**.
4. Sačekaj učitavanje, nazovi listu **Family TV** i preskoči unos EPG adrese. Sačuvaj listu.
5. U TV vodiču pritisni strelicu ulevo da izabereš grupu, pa **OK** na željenom kanalu.

```text
https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u
```

[Zvanično uputstvo za TiviMate](https://tivimate.com/faq)

## Održavanje liste

Zadrži putanju `tv.m3u` na grani `main` kako bi postojeći link ostao važeći. Pre dodavanja kanala proveri da emiter dozvoljava korišćenje izvora. Izostavi privatne linkove, pristupne podatke, privremene tokene i sadržaj iza pretplate.

Za pronalaženje izvora korišćene su stranice emitera i javni [IPTV-org katalozi po zemljama](https://github.com/iptv-org/iptv/tree/master/streams). Javna dostupnost sama po sebi ne potvrđuje prava korišćenja u svim zemljama.
