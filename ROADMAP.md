# OSRS Companion – roadmap (voor ons)

Bijgewerkt 2026-11-03. Werkdocument voor de gebruiker en Claude. Een bewerkbare kopie staat als Claude Doc; deze file is wat Claude aan het begin van een sessie leest.

## 1. Werkafspraken
- Eén release per vrijdag, kleine versiestappen (0.5.x). Extra cijfer = hotfix (0.5.16.1). Middelgrote stap (0.6, 0.7) alleen als opslag of naam verandert.
- Elke wijziging: aanpassen, testen in Linux-Chromium met mocks, exe bouwen, sturen, `RELEASE-NOTES-x.y.z.md` in de repo.
- Claude test niet op Windows; de gebruiker wel. Dat bepaalt de bufferweken.
- Releasetag `vX.Y.Z`, titel "Weekly update <dag> <datum> (X.Y.Z)", bijvoorbeeld "Weekly update zaterdag 25 oktober (0.5.16.3)". Bij een hotfix (vier cijfers, zoals 0.5.22.2) staat er in Discord "Hotfix" in plaats van "Weekly release", en in de titel "Hotfix" in plaats van "Weekly update". De tag bepaalt de versie, de titel is voor mensen en voor Discord. Het bestand moet op .exe eindigen.
- Release notes bevatten alleen wat er gewijzigd is (Nieuw, Opgelost, Verbeterd). Geen kopje "Let op" met beperkingen of "niet getest"; die melding gaat alleen in het gesprek.
- Alleen Windows. Niets betaalds. Geen automatisering of uitlezen van het spel (Jagex).
- De broncode staat in `app/` (sinds 3 nov). Werkafspraken voor Claude staan in `CLAUDE.md`.
- Elke exe die naar de gebruiker gaat, krijgt een eigen versienummer. Na het versturen nooit dezelfde versie opnieuw bouwen met andere inhoud: dan x.y.z.1, x.y.z.2.
- Een nieuwe `RELEASE-NOTES-x.y.z.md` op main maakt vanzelf een draft-release (titel "Versie x.y.z"). De gebruiker voegt de exe toe en publiceert, of de geplande release doet het vrijdag om 19:00 (nooit zonder exe).
- Bugs: Meld een probleem in de app → #bugs op Discord → elke 15 minuten een issue met de labels `bug` en `uit-de-app`, met een thread en tag voor de melder. Een gesloten issue meldt "Opgelost" in die thread. Verwijs in releasenotities naar het issuenummer, bijvoorbeeld (#2).
- Gegevens van OSRS Wiki, Shortest Path (BSD) en RuneLite (BSD), met bron.
- `package.json`: driedelig `version` plus eigen `appVersie`; de updater leest `appVersie`.

### Wekelijkse controle op nieuwe OSRS-inhoud (elke vrijdag, vóór het bouwen)
Doel: alles wat Jagex uitbrengt komt ook in de app. Elke vrijdag loop ik de lijst hieronder langs en zet wat nieuw is in de release van die week. Is er niets nieuw, dan staat dat in de releasenotities.
1. **Nieuws:** de laatste OSRS-nieuwsberichten en de updatepost van de week (nieuwe content, aanpassingen aan bestaande content, balanswijzigingen).
2. **Quests en miniquests:** nieuwe quests en wijzigingen in eisen of beloningen. Aantal in de app vergelijken met de wiki (nu 192 quests; laatste controle 10 december 2026: nieuws, quests, miniquests en items nagelopen; drops, kaart, diaries en clues niet gecontroleerd).
3. **Items:** nieuwe handelbare items voor de Grand Exchange-lijst en de prijzen, plus nieuwe uitrusting voor Gear en Schade.
4. **Skills en bronnen:** nieuwe trainingsmethoden, vispotten, ertsen, bomen, patches en altaren; wijzigingen in levelsvereisten.
5. **Monsters en drops:** nieuwe bazen en vijanden, aangepaste drops en drop-kansen, nieuwe pets.
6. **Kaart en vervoer:** nieuwe gebieden, teleports, shortcuts en banken.
7. **Achievement Diaries, clues en geld verdienen:** nieuwe taken, nieuwe cluestappen, aangepaste winstschattingen.
8. **Prijzen:** de momentopname van de Grand Exchange vernieuwen.
Regels: alleen wat ik op de wiki of bij de officiële nieuwsberichten kan nalezen; wat ik niet kan controleren, markeer ik als "niet gecontroleerd". Nieuwe plekken en levels komen met bron in de releasenotities. Wat te groot is voor één week gaat als eigen punt op de lijst.

## 2. Stand
Klaar: 0.5.24.2 (hotfix: Controleer op updates ook op het inlogscherm), 0.5.24.1 (hotfix: nieuwe Discord-uitnodiging die niet verloopt), 0.5.23 (voortgang over tijd: xp per dag, 99-schatting en grafiek per skill; miniquests open in de lijst bij Quests, #12; exe bouwen op GitHub), 0.5.22.3 (hotfix: beta-updates in de app voor wie de Beta-rol heeft), 0.5.22.2 (hotfix: Meld een probleem werkt weer, exe met webhook gebouwd op GitHub), 0.5.22.1 (Meld een probleem naar #bugs met issues op GitHub, hoek linksonder met versie en updates; leeg scherm bij opstarten op de Quest-volgorde, #2), 0.5.22 (timers op het Overzicht met melding en geluid, hiscores opgehaald om, questgegevens aangevuld), 0.5.21 (prijsinzicht bij de grafiek, iconen onthouden), 0.5.20.1 (nieuw uiterlijk: menu, overzicht, volgorde, prijsmeldingen, kaart; eerder 0.5.19.x) (begrippen, automatische prijzen, grote prijsmelding, slepen, quest-volgorde, rondleiding, meld een probleem). Online op GitHub: controleer welke versie de gebruiker als laatste heeft gepubliceerd.
Gedaan sinds 0.5.7: Sailing-stappen, Achievement Diaries, Prijsmeldingen (#39), Skilling-planner (#38), nieuws als krant, kaart met producten en Runecraft-altaren, kaartopties als dropdowns, skill-icoontjes, Discord-setup en changelog-workflow, nieuwe naam Gielinor Guide (0.5.15), verkoopcalculator met slim zoeken (0.5.17 en 0.5.17.1), menu bovenin met uitklapmenu's en nieuw logo (0.5.17.1), kleinere kaart met positiebalk (0.5.17.2), nieuw startscherm met sleepbare blokken en verplicht inloggen met Discord (0.5.17.3 t/m 0.5.17.6). `handleiding/Mac.txt` is uit de repo.

## 3. Planning
| Vrijdag | Versie | Inhoud |
|---|---|---|
| ma 2 nov | 0.5.21 | Klaar: prijsinzicht, beste moment om te kopen en te verkopen, iconen onthouden |
| di 3 nov | 0.5.22 en 0.5.22.1 | Klaar: timers met melding en geluid, Meld een probleem naar #bugs en GitHub, hoek linksonder, twee nieuwe quests, leeg scherm verholpen (#2) |
| 6 nov | 0.5.23 | Klaar: **exe bouwen op GitHub** (GitHub Actions bouwt de Windows-exe uit `app/` met de secret DISCORD_BUG_WEBHOOK en zet hem bij de draft) en **voortgang over tijd** (momentopname bij elke hiscores-ophaling, xp per dag, wanneer je 99 haalt, grafiek per skill) en **kaarticonen** van de OSRS Wiki (bank, altaar, aambeeld en winkels per soort). Deze week geen nieuwe Quest Month-quest |
| 13 nov | 0.5.24 | **Klaar voor release; staat als draft, de release gaat vrijdag 13 november om 19:00 vanzelf uit.** (Beta voor testers vanaf zondag 8 november, nummer 0.5.23.91 en hoger; daarna meer betas tot vrijdag. 0.5.23.1 vervalt.) **Duidelijkere prijsgrafiek** bij Prijzen (standaard één lijn met de gemiddelde prijs, hoog en laag via een vakje; de analyse en het beste moment om te kopen en te verkopen blijven). **Vinkje bij Quest-volgorde** (#9: een quest afvinken kan nu ook op die pagina). **Slayer-hulp:** opdracht invullen, dan waar je heen moet, welke gear en spullen je nodig hebt, en advies wat je blokkeert of overslaat. **Waar was ik?:** een korte notitie bij elke quest (wat je al gedaan hebt en wat je nog nodig hebt), met op het Overzicht een kaartje met je laatste notitie en een knop "Verder met deze quest", en een herinnering als je de app opent; alles blijft op je pc (ontwerp in Claude Design goedgekeurd). **Meldingen:** "Je kunt weer iets doen" (na het ophalen van je levels: welke quests je nu kunt starten) en een weeksamenvatting van je xp uit de voortgang over tijd. Verder: nieuwe quests van Quest Month (week twee: The Birds and the Wasps en A Shell of a Friend), de stap-voor-stap-route van vier nieuwe quests (Mudfoot's Big Adventure, The Writing's on the Wall en de twee nieuwe), en de xp-beloningen van 18 oudere quests sinds 3 november. **Klaar in beta 0.5.23.93 (11 november):** Slayer-hulp, de routes, de nieuwe quests, quest-xp en 7 nieuwe items; Slayer-gegevens zijn van de OSRS Wiki en niet allemaal nagelopen. Quest Month brengt tot eind november elke week nieuwe quests; die komen in de volgende versies. |
| 18 dec | 0.5.25 | **Beta voor testers: 0.5.24.91 (donderdag 10 december) met de drie nieuwe quests van Quest Month (A New Leaf, Rag and Bone Man III, The Graveyard) en het item Seed of growth.** Verschoven van 20 november. **Meldingencentrum:** een belletje in de app met alle meldingen die er zijn geweest (timers die klaar zijn, prijsmeldingen, "Je kunt weer iets doen", de weeksamenvatting, de herinnering bij Waar was ik?), zodat je ze bij het openen van de app in één oogopslag ziet; met gelezen en ongelezen, en een knop om te wissen. Alles blijft op je pc. **Afbeeldingen en uitleg bij Zelf maken** in de Kennisbank: plaatjes bij de recepten, en bij juwelen zoals de Ring of Life wat ze doen (#30; beta-testers krijgen dit al vanaf dinsdag 17 november). Wat nog openstond uit 0.5.21: zoeken met item-kaarten (4.129 GE-items), snellere opstart, welkomstblok op het Overzicht en route naast de kaart (ontwerp staat klaar). Nieuwe quests van Quest Month |
| 8 jan | 0.6.2 | Bufferweek en opruimen; de nieuwe quests van Quest Month die dan nog ontbreken. Als er tijd is: Hunter-locaties en meer blokken voor het startscherm (Nieuws, Live positie, Pets, Diaries) |
| 15 jan | 0.6.3 | **Bossen en drops:** eisen, gear, waarde per kill, kans op een unieke drop en een droog-rekenaar |
| 22 jan | 0.6.4 | **Ironman-modus:** soort account kiezen (gewoon, Ironman, Hardcore, Ultimate, Group); bij Ironman geen GE-prijzen en flip-tips, wel waar je een item zelf haalt |
| 29 jan | 0.6.5 | Buffer en opruimen |
| half feb | 0.7.1 | Vergelijken met spelers (#36) |
| eind feb | 0.8.0 | Over-pagina uitbreiden (rondleiding staat al in 0.5.19) |
| begin mrt | 0.9.0 | Thema's en compacte modus |
| half mrt | 0.9.5 | Bufferweek en opruimen |
| eind mrt | 0.9.8 | Behaalde doelen verdwijnen vanzelf van het startscherm, met terughalen en een Afgerond-lijst (zie 4b) |
| begin apr | 0.9.9-rc1 | Test op schone pc, updatetest |
| half apr | 1.0.0 | Release met checksums |

Data vanaf 18 december zijn een schatting. Geen release op 25 december en 1 januari (feestdagen). Een release komt elke vrijdag om 19:00 (de geplande release). Schuift iets, dan schuift het laatste item door; de afwerking blijft.

## 4. Na 1.0 (prioriteit A/B/C, moeite S/M/L)
- Melding in de app als een bug die jij hebt gemeld is opgelost, met de versie (de app onthoudt het Discord-nummer van je melding en kijkt elke 10 minuten bij GitHub; werkt alleen voor meldingen vanaf die versie) – A, L
- Optioneel: meldingen ook als de app dicht is (systeemvak of meestarten met Windows) – C, M
- Verdere interface-uitbreidingen (meer thema's, de vier cijfers en de banner van het startscherm sleepbaar) – A, M
- Sneltoetsen en slimmer zoekveld – A, M
- Collection log en Combat Achievements – A, M
- Money-making vergelijker met live prijzen – A, M
- Code opdelen en automatische tests – A, L
- DPS-calculator met sets – B, M
- Clue-gids – B, M
- Quest-routes op de kaart – B, M
- Plannen delen – B, S
- Offline kopie van wiki-gegevens – B, M
- Engelse taal (grootste stap voor meer gebruikers; alle teksten staan nu in de code) – A, L
- Flippen: GE-limiet per 4 uur en een logboek van eigen aan- en verkopen met winst – B, M
- Doelen als Quest cape, Max cape en alle Achievement Diaries, met voortgangsbalk – B, M
- Installatieprogramma met automatische updates – A, M
- RuneLite-koppeling (officiële plugins) – C, L
- Synchronisatie tussen computers (alleen als er vraag naar is; vraagt een databasedienst, zie 4f) – C, L

## 4b. Startscherm: wat nog moet
Gedaan: banner met naam en volgende stap, blokken Mijn doel, Quests, Prijsmelding, Train hierna en Snel naar, slepen, pijltjes, verbergen en terugzetten (0.5.17.4). Nog te doen (0.9.8): een behaald doel verdwijnt vanzelf van het startscherm, met een felicitatie, een Afgerond-lijst, een schakelaar per blok (Verbergen als klaar / Laten staan) en Ongedaan maken. Ontwerpregels: de app kent alleen wat de gebruiker invult; "gehaald" is een afvinkmoment plus automatische controle; verdwijnen mag nooit verrassen en moet altijd terug te halen zijn. Het ontwerp met doel gehaald staat nog niet in Claude Design.

## 4c. Officiële item-icoontjes overal (0.5.21, wens van de gebruiker)
Doel: overal waar een item, cape of stuk uitrusting staat, het officiële icoontje uit het spel tonen (GE-lijst, recepten, drops, Gear, Schade, Geld verdienen, Quests, Skilling-planner, nieuws).
Aanpak (nog te bevestigen bij het bouwen):
- De prijs-API van de OSRS Wiki (`prices.runescape.wiki/api/v2/osrs/mapping`) geeft per verhandelbaar item de bestandsnaam van het icoon. Het plaatje komt dan van de wiki-afbeeldingenserver.
- Niet-verhandelbare items (capes zoals de max cape en skill capes, quest-beloningen, Diary-items): bestandsnaam afleiden van de itemnaam; waar dat niet lukt, valt de app terug op het huidige plaatje of een neutraal icoon.
- Plaatjes eenmalig ophalen en op schijf bewaren (cache), zodat de app daarna ook offline werkt en de wiki niet steeds wordt belast. Vooraf in de exe stoppen kan ik niet: mijn werkomgeving komt niet bij de wiki.
- Altijd een herkenbare User-Agent meesturen (de wiki vraagt dat). Eén aanvraag voor alle prijzen, nooit per item in een lus.
- Alleen de icoontjes van wat de gebruiker echt ziet laden (lui laden), anders wordt de opstart trager.
Aandachtspunten:
- Rechten: de icoontjes zijn kunst van Jagex. Het beleid voor fan-inhoud van Jagex vraagt een zichtbare vermelding ("Created using intellectual property belonging to Jagex Limited under the terms of Jagex's Fan Content Policy", met de mededeling dat het niet door Jagex is goedgekeurd). Volgens mijn samenvatting van dat beleid staan "companion- of gids-apps" ook in de lijst met dingen die niet mogen onder die licentie. Dat is niet door mij in de volledige tekst nagelezen. Eerst nalezen of Jagex mailen (IP@Jagex.com) voordat de app breder wordt gedeeld. Dit geldt nu extra, omdat de app via Discord met anderen gedeeld wordt.
- Zonder internet en zonder cache: terugvallen op het huidige plaatje.

## 4f. Inloggen met Discord (gebouwd in 0.5.17.3 t/m 0.5.17.6): zo werkt het
OAuth2 implicit grant met een localhost-terugkeer (`http://127.0.0.1:53682/callback`), scopes `identify` en `guilds`, geen client secret. De app haalt naam, avatar en serverlijst op, vergelijkt met de server van de uitnodiging (discord.gg/jmeQ95evWc, de server-ID wordt via de uitnodiging opgezocht) en gooit het token weg. Het resultaat staat ondertekend in `discord.json` in de gebruikersmap. Verplicht, opnieuw inloggen na 7 dagen. Instellingen in `discord-config.js`. Bewust niet: voortgang synchroniseren (blijft lokaal; back-up is de weg naar een andere pc), ranglijsten, rollen. De controle zit in de app en is door een bekwaam iemand te omzeilen; echt afdwingen kan alleen met een eigen server.

## 4d. Onderzoek 25 okt: wat bestaat er al en wat kan beter
Bekeken: de OSRS Wiki, RuneLite, Wise Old Man, TempleOSRS, GE Tracker, OSRS Toolkit, Theoatrix, OldSchool.tools. Bruikbare ideeën voor ons, met prioriteit en moeite:
- **Prijsgrafieken per item** (uur, dag, maand, jaar) via de prijs-API van de wiki; past bij de item-kaarten in 0.5.21 – A, M
- **Buy limits en high alch-winst** in de item-kaart (komt uit dezelfde mapping) – A, S
- **Buy limits-teller:** wanneer je weer mag kopen – B, M
- **Best in Slot en Gear-kiezer** per activiteit – B, L
- **Quest-helper-achtig overzicht:** volgorde voor de quest cape en wat je nog mist – A, M (eerste versie staat in 0.5.19)
- **Accountvoortgang** met doelen en XP-winst per dag, week, maand (eerst eigen momentopnames; Wise Old Man later) – A, M
- **Ironman-hulp** (Herblore, Farming, Hunter), **House planner** – C, L
- **Handmatige import van je bank** (csv uit RuneLite) om te zien wat je al hebt voor een recept – B, M
Wat we zelf nog moeten verbeteren: snellere opstart; Windows-testlijst na elke release; automatische tests; uiterlijke punten uit de review van 24 okt; quest-eisen van alle recepten aanvullen; coördinaten van een paar altaren controleren.

## 5. Open beslissingen
- Snellere opstart (grote data apart laden, laadscherm) en de uiterlijke punten uit de review van 24 okt. Voorstel: opstart in 0.5.21.
- Hoeveel tijd heeft de gebruiker per week om te testen?
- Repo publiek maken (gratis ondertekenen via SignPath)?
- Discord-login: wat moet er gebeuren als iemand offline is na 7 dagen (nu: de app blijft op het inlogscherm)? Voorstel: een extra respijtperiode van enkele dagen zonder internet.
- Mogen de vier cijfers en de banner op het startscherm ook verplaatst worden?

## 6. Bekende gaten
- Altaren: de coördinaten van Death, Blood (Morytania), Soul, Astral, Blood (Kourend) en de Wrath-ruine zijn niet of alleen bij benadering gecontroleerd.
- Sea turtle (79) en manta ray (81) staan bij Vis als Fishing Trawler (Port Khazard); de plek is bij benadering.
- Quest-eisen van recepten onvolledig (waar ze ontbreken blijft het recept beschikbaar).
- Nieuwsafbeeldingen, toasts, het menu bovenin en het inloggen met Discord zijn niet op Windows getest.
- Farming-patches: Prifddinas, onderwaterpatches en Hespori ontbreken nog.
- De lijst met GE-belastingvrijstellingen is niet volledig nagelezen.

## 7. Risico's
- Zonder ondertekening: SmartScreen-waarschuwing; uitleg in de notities.
- Alles is getest in Linux-Chromium; Windows-fouten komen pas bij de gebruiker boven.
- Wiki-pagina's wijzigen; gegevens kunnen verouderen.
- Discord-login: poort 53682 moet vrij zijn en het redirectadres in de Developer Portal moet precies kloppen; zonder internet kom je na 7 dagen niet meer in de app.
- Fan-inhoud en rechten van Jagex (zie 4c), nu de app met een groep wordt gedeeld.
