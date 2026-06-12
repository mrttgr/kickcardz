// KickCardz — Zusätzliche WM 2026 Nationen
// Ergänzt players.js mit den restlichen 41 Teams

const WM_SQUADS_EXTRA = {

  // ====================================================
  // 🇺🇸 USA  (Gruppe A)
  // ====================================================
  USA: {
    flag:"🇺🇸", group:"A", coach:"Mauricio Pochettino", color_primary:"#002868", color_secondary:"#BF0A30",
    players:[
      {name:"Matt Turner",        pos:"TW", born:1994, age:32, club:"Crystal Palace",      caps:40, goals:0, assists:0, value:"€8M",  rating:79, rarity:"common", jersey:1,  height:"193cm", bio:"Erfahrener US-Keeper. Wechsel von Arsenal zu Crystal Palace. Solide Nummer 1.", photo:null},
      {name:"Zack Steffen",       pos:"TW", born:1995, age:31, club:"Colorado Rapids",     caps:34, goals:0, assists:0, value:"€2M",  rating:76, rarity:"common", jersey:13, height:"190cm", bio:"Ex-ManCity-Keeper. Nach Europa-Abenteuern zurück in der MLS.", photo:null},
      {name:"Patrick Schulte",    pos:"TW", born:2000, age:25, club:"Columbus Crew",       caps:8,  goals:0, assists:0, value:"€4M",  rating:74, rarity:"common", jersey:23, height:"191cm", bio:"Junges Torhütertalent aus der MLS. Starke Saison mit Columbus.", photo:null},
      {name:"Tim Ream",           pos:"IV", born:1987, age:39, club:"Charlotte FC",        caps:62, goals:2, assists:1, value:"€1M",  rating:75, rarity:"common", jersey:5,  height:"185cm", bio:"Veteran-Verteidiger. Letzte WM für den erfahrenen Abwehrchef.", photo:null},
      {name:"Chris Richards",     pos:"IV", born:2000, age:25, club:"Crystal Palace",      caps:22, goals:1, assists:0, value:"€18M", rating:80, rarity:"common", jersey:4,  height:"187cm", bio:"Bundesliga-geformt bei Hoffenheim, nun Premier-League-Stammspieler. Großes Potenzial.", photo:null},
      {name:"Miles Robinson",     pos:"IV", born:1997, age:29, club:"FC Cincinnati",       caps:30, goals:2, assists:0, value:"€8M",  rating:78, rarity:"common", jersey:3,  height:"188cm", bio:"Physisch starker Innenverteidiger. Nach Verletzung zurück im Nationalkader.", photo:null},
      {name:"Joe Scally",         pos:"RV", born:2002, age:24, club:"Borussia M'gladbach", caps:18, goals:0, assists:2, value:"€12M", rating:78, rarity:"common", jersey:2,  height:"181cm", bio:"Bundesliga-erprobter Rechtsverteidiger. Junges US-Talent mit Erfahrung in Deutschland.", photo:null},
      {name:"Antonee Robinson",   pos:"LV", born:1997, age:29, club:"Fulham FC",           caps:52, goals:3, assists:6, value:"€20M", rating:82, rarity:"common", jersey:14, height:"183cm", bio:"Einer der besten US-Verteidiger. Bei Fulham Stammspieler. Schnell und offensiv stark.", photo:null},
      {name:"DeJon Dah",          pos:"IV", born:2003, age:22, club:"Stade Rennais",       caps:10, goals:0, assists:0, value:"€8M",  rating:76, rarity:"common", jersey:22, height:"186cm", bio:"Junges Defensivtalent. Ligue-1-Erfahrung bei Rennais.", photo:null},
      {name:"Sergino Dest",       pos:"RV", born:2000, age:25, club:"PSV Eindhoven",       caps:38, goals:2, assists:5, value:"€12M", rating:80, rarity:"common", jersey:15, height:"177cm", bio:"Ehemaliger Barcelona- und Milan-Spieler. Technisch versierter Außenverteidiger.", photo:null},
      {name:"Weston McKennie",    pos:"ZM", born:1998, age:27, club:"Juventus FC",         caps:58, goals:11, assists:8, value:"€18M", rating:82, rarity:"rare",   jersey:8,  height:"183cm", bio:"Kämpferischer Mittelfeldspieler. Juventus-Stammspieler. Tor-Qualitäten für einen Sechser.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Weston_McKennie_2022.jpg?width=480"},
      {name:"Tyler Adams",        pos:"DM", born:2000, age:26, club:"Arsenal FC",          caps:50, goals:2, assists:4, value:"€35M", rating:84, rarity:"rare",   jersey:6,  height:"178cm", bio:"Kapitän der US-Nationalmannschaft. Arsenal-Stammspieler. Intelligent, zweikampfstark.", photo:null},
      {name:"Yunus Musah",        pos:"ZM", born:2002, age:23, club:"AC Mailand",          caps:40, goals:3, assists:5, value:"€30M", rating:82, rarity:"rare",   jersey:17, height:"179cm", bio:"AC-Mailand-Star mit US-amerikanischen und englischen Wurzeln. Dynamisch und kreativ.", photo:null},
      {name:"Luca de la Torre",   pos:"ZM", born:1998, age:27, club:"Celta Vigo",          caps:28, goals:2, assists:3, value:"€6M",  rating:77, rarity:"common", jersey:20, height:"178cm", bio:"Intelligenter Spielmacher in LaLiga. Zuverlässiger Backup im US-Mittelfeld.", photo:null},
      {name:"Gio Reyna",          pos:"OM", born:2002, age:23, club:"Borussia Dortmund",   caps:35, goals:8, assists:9, value:"€25M", rating:83, rarity:"rare",   jersey:7,  height:"182cm", bio:"Sohn von US-Legende Claudio Reyna. Dortmund-Talent mit Weltklasse-Potenzial. Endlich fit.", photo:null},
      {name:"Christian Pulisic",  pos:"RA", born:1998, age:28, club:"AC Mailand",          caps:72, goals:26, assists:18, value:"€28M", rating:84, rarity:"rare",  jersey:10, height:"177cm", bio:"Kapitän und US-Superstar. Chelsea-Held, nun bei AC Mailand. 'Captain America'.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Christian_Pulisic_2019.jpg?width=480"},
      {name:"Brenden Aaronson",   pos:"OM", born:2000, age:25, club:"Leeds United",        caps:42, goals:8, assists:7, value:"€12M", rating:79, rarity:"common", jersey:11, height:"178cm", bio:"Offensiver Allrounder. Nach Leeds-Rückkehr wieder in Form. Fleißig und variabel.", photo:null},
      {name:"Tim Weah",           pos:"RA", born:2000, age:25, club:"Juventus FC",         caps:38, goals:6, assists:5, value:"€15M", rating:79, rarity:"common", jersey:22, height:"182cm", bio:"Sohn von George Weah. Bei Juventus gereift. Schneller Außenstürmer.", photo:null},
      {name:"Josh Sargent",       pos:"ST", born:2000, age:25, club:"Norwich City",        caps:35, goals:9, assists:4, value:"€8M",  rating:77, rarity:"common", jersey:9,  height:"183cm", bio:"Klassischer Mittelstürmer. Physisch präsent. Torgefährlich in der Championship.", photo:null},
      {name:"Ricardo Pepi",       pos:"ST", born:2003, age:22, club:"PSV Eindhoven",       caps:30, goals:12, assists:3, value:"€18M", rating:80, rarity:"common", jersey:19, height:"186cm", bio:"Junger Torjäger. Bei PSV explodiert. Klinischer Abschluss für sein Alter.", photo:null},
      {name:"Folarin Balogun",    pos:"ST", born:2001, age:24, club:"AS Monaco",           caps:18, goals:7, assists:2, value:"€22M", rating:80, rarity:"rare",   jersey:21, height:"178cm", bio:"Entschied sich für USA statt England. Monaco-Stürmer mit feinem Abschluss.", photo:null},
      {name:"Cade Cowell",        pos:"LA", born:2003, age:22, club:"Guadalajara",         caps:12, goals:3, assists:2, value:"€8M",  rating:76, rarity:"common", jersey:24, height:"180cm", bio:"Schneller Linksaußen aus der MLS. Gastgeber-Nation-Bonus-Kandidat.", photo:null},
      {name:"Matt Miazga",        pos:"IV", born:1995, age:30, club:"FC Cincinnati",       caps:28, goals:1, assists:0, value:"€3M",  rating:74, rarity:"common", jersey:25, height:"193cm", bio:"Großer Innenverteidiger. Europäische Erfahrung, nun MLS-Führungsspieler.", photo:null},
      {name:"Walker Zimmerman",   pos:"IV", born:1993, age:32, club:"Nashville SC",        caps:38, goals:3, assists:1, value:"€4M",  rating:76, rarity:"common", jersey:16, height:"190cm", bio:"Erfahrener MLS-Verteidiger. Kopfballstark und lösungsorientiert.", photo:null},
      {name:"Johnny Cardoso",     pos:"DM", born:2001, age:24, club:"Real Betis",          caps:15, goals:0, assists:1, value:"€20M", rating:79, rarity:"common", jersey:18, height:"183cm", bio:"Brasilianisch-amerikanischer Doppelstaatsbürger. Betis-Stammspieler. Solider Sechser.", photo:null},
      {name:"Patrick Agyemang",   pos:"ST", born:2003, age:22, club:"Brighton & HA",       caps:8,  goals:2, assists:1, value:"€10M", rating:75, rarity:"common", jersey:26, height:"182cm", bio:"Jüngster Stürmer im US-Kader. Brighton-Talent mit viel Potenzial.", photo:null},
    ]
  },

  // ====================================================
  // 🇲🇽 MEXIKO  (Gruppe D)
  // ====================================================
  Mexiko: {
    flag:"🇲🇽", group:"D", coach:"Javier Aguirre", color_primary:"#006847", color_secondary:"#CE1126",
    players:[
      {name:"Guillermo Ochoa",    pos:"TW", born:1985, age:41, club:"Club América",        caps:145, goals:0, assists:0, value:"€1M",  rating:80, rarity:"rare",   jersey:1,  height:"183cm", bio:"Mexiko-Legende. 6. WM-Teilnahme. Berühmt für seinen Save gegen Brasilien 2014.", photo:null},
      {name:"Rodolfo Cota",       pos:"TW", born:1987, age:38, club:"Club León",           caps:15,  goals:0, assists:0, value:"€1M",  rating:74, rarity:"common", jersey:13, height:"190cm", bio:"Erfahrener Liga-MX-Keeper. Solider Backup hinter Ochoa.", photo:null},
      {name:"Luis Malagón",       pos:"TW", born:1998, age:27, club:"Club América",        caps:12,  goals:0, assists:0, value:"€3M",  rating:75, rarity:"common", jersey:23, height:"188cm", bio:"Neues Torwart-Talent. Ochoas designierter Nachfolger.", photo:null},
      {name:"César Montes",       pos:"IV", born:1997, age:28, club:"Espanyol",            caps:42,  goals:3, assists:1, value:"€8M",  rating:78, rarity:"common", jersey:3,  height:"191cm", bio:"Physisch imposanter Innenverteidiger. LaLiga-Erfahrung bei Espanyol.", photo:null},
      {name:"Johan Vásquez",      pos:"IV", born:1998, age:27, club:"Genoa CFC",           caps:32,  goals:1, assists:0, value:"€6M",  rating:76, rarity:"common", jersey:15, height:"188cm", bio:"Serie-A-Verteidiger. Ruhig am Ball, gut in der Raumdeckung.", photo:null},
      {name:"Gilberto Sepúlveda", pos:"IV", born:1997, age:28, club:"Chivas Guadalajara",  caps:20,  goals:0, assists:0, value:"€3M",  rating:73, rarity:"common", jersey:22, height:"187cm", bio:"Solider Liga-MX-Verteidiger. Backup in der mexikanischen Abwehr.", photo:null},
      {name:"Gerardo Arteaga",    pos:"LV", born:1998, age:27, club:"Getafe CF",           caps:28,  goals:1, assists:2, value:"€5M",  rating:76, rarity:"common", jersey:16, height:"176cm", bio:"Athletischer Linksverteidiger. LaLiga-Erfahrung. Dribbelstark.", photo:null},
      {name:"Jorge Sánchez",      pos:"RV", born:1998, age:27, club:"Porto FC",            caps:30,  goals:1, assists:3, value:"€6M",  rating:77, rarity:"common", jersey:2,  height:"175cm", bio:"Schneller Rechtsverteidiger. Champions-League-Erfahrung mit Porto.", photo:null},
      {name:"Jesús Gallardo",     pos:"LV", born:1994, age:31, club:"Club de Fútbol Monterrey", caps:55, goals:2, assists:5, value:"€2M", rating:75, rarity:"common", jersey:23, height:"172cm", bio:"Erfahrener Linksverteidiger. Liga-MX-Veteran mit vielen Länderspielen.", photo:null},
      {name:"Edson Álvarez",      pos:"DM", born:1997, age:28, club:"West Ham United",     caps:68,  goals:5, assists:4, value:"€25M", rating:83, rarity:"rare",   jersey:18, height:"186cm", bio:"Mexikos bester Mittelfeldspieler. Premier-League-Star. Unnachgiebiger Abräumer mit Führungsqualitäten.", photo:null},
      {name:"Héctor Herrera",     pos:"ZM", born:1990, age:35, club:"Houston Dynamo",      caps:98,  goals:18, assists:14, value:"€1M", rating:76, rarity:"common", jersey:16, height:"180cm", bio:"Veteranen-Spielmacher. WM-Held 2018. Karriereabschluss in der MLS.", photo:null},
      {name:"Carlos Rodríguez",   pos:"ZM", born:1997, age:28, club:"Cruz Azul",           caps:38,  goals:3, assists:5, value:"€4M",  rating:76, rarity:"common", jersey:8,  height:"175cm", bio:"Intelligenter Spielmacher aus der Liga MX. Gute Passqualität.", photo:null},
      {name:"Luis Romo",          pos:"ZM", born:1995, age:30, club:"Cruz Azul",           caps:42,  goals:4, assists:6, value:"€3M",  rating:75, rarity:"common", jersey:14, height:"177cm", bio:"Box-to-Box-Mittelfeldspieler. Fleißig und taktisch diszipliniert.", photo:null},
      {name:"Andrés Guardado",    pos:"ZM", born:1986, age:39, club:"Club León",           caps:180, goals:28, assists:35, value:"€0.5M", rating:74, rarity:"rare",  jersey:18, height:"173cm", bio:"Mexiko-Legende. Über 180 Länderspiele. Letzter WM-Auftritt für den Kapitän.", photo:null},
      {name:"Orbelin Pineda",     pos:"OM", born:1996, age:29, club:"AEK Athen",           caps:55,  goals:8, assists:10, value:"€5M",  rating:77, rarity:"common", jersey:20, height:"171cm", bio:"Kreativer Spielmacher. Technisch versiert. In Griechenland gut in Form.", photo:null},
      {name:"Hirving Lozano",     pos:"RA", born:1995, age:30, club:"San Diego FC",        caps:75,  goals:18, assists:16, value:"€10M", rating:81, rarity:"rare",   jersey:22, height:"174cm", bio:"'Chucky'. Ex-Napoli-Star. WM-Torschütze gegen Deutschland 2018. Schnell und direkt.", photo:null},
      {name:"Jesús Corona",       pos:"RA", born:1993, age:32, club:"Sevilla FC",          caps:65,  goals:8, assists:12, value:"€5M",  rating:77, rarity:"common", jersey:9,  height:"175cm", bio:"'Tecatito'. Vielseitiger Außenspieler. LaLiga-Erfahrung bei Sevilla.", photo:null},
      {name:"Alexis Vega",        pos:"LA", born:1997, age:28, club:"Chivas Guadalajara",  caps:35,  goals:6, assists:7, value:"€4M",  rating:76, rarity:"common", jersey:11, height:"172cm", bio:"Technisch versierter Linksaußen. Liga-MX-Star mit WM-Ambitionen.", photo:null},
      {name:"Roberto Alvarado",   pos:"OM", born:1999, age:26, club:"Chivas Guadalajara",  caps:22,  goals:4, assists:5, value:"€5M",  rating:76, rarity:"common", jersey:7,  height:"168cm", bio:"Kreativer Mittelfeldspieler. Kleiner aber feiner Techniker.", photo:null},
      {name:"Santiago Giménez",   pos:"ST", born:2001, age:24, club:"Feyenoord",           caps:25,  goals:14, assists:4, value:"€35M", rating:83, rarity:"rare",   jersey:9,  height:"184cm", bio:"Mexikos Zukunft im Sturm. Bei Feyenoord Tormaschine. Vater ex-Profi Christan Giménez.", photo:null},
      {name:"Raúl Jiménez",       pos:"ST", born:1991, age:34, club:"Club América",        caps:105, goals:38, assists:18, value:"€3M", rating:78, rarity:"rare",   jersey:17, height:"188cm", bio:"Mexiko-Torjäger-Legende. Nach Schädelbruch zurückgekämpft. Erfahrener Stürmer.", photo:null},
      {name:"Henry Martín",       pos:"ST", born:1992, age:33, club:"Club América",        caps:42,  goals:15, assists:5, value:"€2M",  rating:75, rarity:"common", jersey:21, height:"183cm", bio:"Liga-MX-Torjäger. Zuverlässiger Backup-Stürmer für die Nationalelf.", photo:null},
      {name:"Charly Rodríguez",   pos:"ZM", born:2003, age:22, club:"Club Tijuana",        caps:8,   goals:0, assists:1, value:"€3M",  rating:72, rarity:"common", jersey:25, height:"178cm", bio:"Junges Talent aus der Liga MX. Gastgeber-Bonus-Nominierung.", photo:null},
      {name:"Alan Pulido",        pos:"ST", born:1991, age:34, club:"Sporting KC",         caps:30,  goals:9, assists:3, value:"€1M",  rating:72, rarity:"common", jersey:24, height:"176cm", bio:"MLS-Star. Erfahrener Stürmer als Backup.", photo:null},
      {name:"Fernando Beltrán",   pos:"ZM", born:1998, age:27, club:"Chivas Guadalajara",  caps:18,  goals:2, assists:3, value:"€4M",  rating:74, rarity:"common", jersey:19, height:"180cm", bio:"Moderner Mittelfeldspieler. Gute Bindung zwischen Defensive und Offensive.", photo:null},
      {name:"Kevin Álvarez",      pos:"RV", born:2000, age:25, club:"Club América",        caps:12,  goals:0, assists:2, value:"€5M",  rating:74, rarity:"common", jersey:26, height:"174cm", bio:"Aufstrebender Rechtsverteidiger. Liga-MX-Nationalspieler.", photo:null},
    ]
  },

  // ====================================================
  // 🇨🇦 KANADA  (Gruppe B)
  // ====================================================
  Kanada: {
    flag:"🇨🇦", group:"B", coach:"Jesse Marsch", color_primary:"#FF0000", color_secondary:"#FFFFFF",
    players:[
      {name:"Maxime Crépeau",     pos:"TW", born:1994, age:31, club:"LA Galaxy",           caps:38, goals:0, assists:0, value:"€3M",  rating:76, rarity:"common", jersey:1,  height:"184cm", bio:"Kanadas Nummer 1. MLS-Stammkeeper mit Europa-Erfahrung.", photo:null},
      {name:"Dayne St. Clair",    pos:"TW", born:1997, age:28, club:"Minnesota United",    caps:15, goals:0, assists:0, value:"€2M",  rating:74, rarity:"common", jersey:18, height:"188cm", bio:"Athletischer Keeper. Wartet auf seine Chance als Starter.", photo:null},
      {name:"Milan Borjan",       pos:"TW", born:1987, age:38, club:"Roter Stern Belgrad", caps:62, goals:0, assists:0, value:"€1M",  rating:75, rarity:"common", jersey:18, height:"193cm", bio:"Veteran-Keeper. Serbisch-kanadischer Doppelstaatsbürger. Erfahren in Europa.", photo:null},
      {name:"Kamal Miller",       pos:"IV", born:1997, age:28, club:"LA Galaxy",           caps:40, goals:2, assists:1, value:"€5M",  rating:76, rarity:"common", jersey:5,  height:"187cm", bio:"Solider Innenverteidiger. Beim kanadischen WM-Debüt 2022 dabei.", photo:null},
      {name:"Steven Vitória",     pos:"IV", born:1987, age:38, club:"SC Farense",          caps:30, goals:2, assists:0, value:"€1M",  rating:73, rarity:"common", jersey:4,  height:"188cm", bio:"Portugiesisch-kanadischer Veteran. Lange Karriere in Europa.", photo:null},
      {name:"Alistair Johnston",  pos:"RV", born:1998, age:27, club:"Celtic FC",           caps:35, goals:2, assists:5, value:"€8M",  rating:78, rarity:"common", jersey:2,  height:"179cm", bio:"Celtic-Stammspieler. Angriffsfreudiger Rechtsverteidiger. Champions-League-Erfahrung.", photo:null},
      {name:"Sam Adekugbe",       pos:"LV", born:1996, age:29, club:"Hatayspor",           caps:40, goals:2, assists:4, value:"€3M",  rating:75, rarity:"common", jersey:3,  height:"171cm", bio:"Schneller Linksverteidiger. Erfahrung in Europa und der MLS.", photo:null},
      {name:"Derek Cornelius",    pos:"IV", born:1997, age:28, club:"FC Panathinaikos",    caps:28, goals:1, assists:0, value:"€3M",  rating:74, rarity:"common", jersey:23, height:"189cm", bio:"Solider Innenverteidiger mit griechischer Erfahrung.", photo:null},
      {name:"Richie Laryea",      pos:"RV", born:1995, age:30, club:"Toronto FC",          caps:32, goals:2, assists:6, value:"€3M",  rating:75, rarity:"common", jersey:22, height:"172cm", bio:"Schneller Außenverteidiger. Nottingham-Forest- und MLS-Erfahrung.", photo:null},
      {name:"Stephen Eustáquio",  pos:"DM", born:1996, age:29, club:"FC Porto",            caps:45, goals:5, assists:7, value:"€15M", rating:81, rarity:"rare",   jersey:7,  height:"177cm", bio:"Champions-League-Stammspieler bei Porto. Kanadas Schlüsselspieler im Zentrum.", photo:null},
      {name:"Atiba Hutchinson",   pos:"ZM", born:1983, age:42, club:"Beşiktaş JK",         caps:102,goals:10, assists:14, value:"€0.5M", rating:73, rarity:"common", jersey:13, height:"182cm", bio:"Kanada-Legende. 100+ Länderspiele. Ältester Spieler im WM-Kader.", photo:null},
      {name:"Mark-Anthony Kaye",  pos:"ZM", born:1994, age:31, club:"Toronto FC",          caps:35, goals:3, assists:4, value:"€3M",  rating:75, rarity:"common", jersey:14, height:"180cm", bio:"Intelligenter Mittelfeldspieler. Gute Kombinationen mit Eustáquio.", photo:null},
      {name:"Samuel Piette",      pos:"DM", born:1994, age:31, club:"CF Montréal",         caps:30, goals:0, assists:1, value:"€2M",  rating:73, rarity:"common", jersey:6,  height:"185cm", bio:"Kampfstarker Sechser. Liebling der kanadischen Fans.", photo:null},
      {name:"Jonathan David",     pos:"ST", born:2000, age:25, club:"FC Barcelona",        caps:45, goals:28, assists:8, value:"€60M", rating:87, rarity:"epic",   jersey:9,  height:"180cm", bio:"Kanadas absoluter Superstar. Torjäger-König der Ligue 1, nun bei Barcelona. Torgefährlich wie kein anderer Kanadier.", photo:null},
      {name:"Cyle Larin",         pos:"ST", born:1995, age:30, club:"Club Brugge",         caps:62, goals:29, assists:10, value:"€8M", rating:79, rarity:"common", jersey:17, height:"190cm", bio:"Kanadas Rekord-Torschütze. Physisch dominanter Stürmer. Europa-Erfahrung.", photo:null},
      {name:"Tajon Buchanan",     pos:"LA", born:1999, age:26, club:"Inter Mailand",       caps:40, goals:7, assists:9, value:"€20M", rating:81, rarity:"rare",   jersey:11, height:"181cm", bio:"Inter-Mailand-Flügelspieler. Schnell, direkt, technisch versiert.", photo:null},
      {name:"Alphonso Davies",    pos:"LV", born:2000, age:25, club:"Real Madrid",         caps:55, goals:12, assists:18, value:"€70M", rating:89, rarity:"epic",   jersey:19, height:"182cm", bio:"Kanadas größte Hoffnung. Real Madrid nach Jahren bei Bayern München. Weltklasse-Linksverteidiger mit Offensivpower.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Alphonso_Davies_2021.jpg?width=480"},
      {name:"Liam Millar",        pos:"RA", born:1999, age:26, club:"FC Basel",            caps:28, goals:4, assists:5, value:"€5M",  rating:75, rarity:"common", jersey:16, height:"181cm", bio:"Technisch versierter Rechtsaußen. Schweizer Liga-Erfahrung.", photo:null},
      {name:"Ali Ahmed",          pos:"RA", born:2003, age:22, club:"Toronto FC",          caps:8,  goals:1, assists:1, value:"€4M",  rating:73, rarity:"common", jersey:21, height:"176cm", bio:"Jungstes Talent im Kader. MLS-Aufsteiger mit großem Potenzial.", photo:null},
      {name:"David Wotherspoon",  pos:"OM", born:1990, age:35, club:"St. Johnstone",       caps:28, goals:3, assists:4, value:"€1M",  rating:72, rarity:"common", jersey:20, height:"178cm", bio:"Erfahrener Spielmacher. Schottisch-kanadischer Doppelstaatsbürger.", photo:null},
      {name:"Charles-Andreas Brym",pos:"RA",born:1998, age:27, club:"Göztepe SK",          caps:18, goals:3, assists:2, value:"€3M",  rating:74, rarity:"common", jersey:24, height:"179cm", bio:"Schneller Außenstürmer. Türkei-Erfahrung.", photo:null},
      {name:"Jacob Shaffelburg",  pos:"LA", born:1999, age:26, club:"Nashville SC",        caps:15, goals:2, assists:3, value:"€3M",  rating:73, rarity:"common", jersey:25, height:"185cm", bio:"Athletischer Linksaußen aus der MLS.", photo:null},
      {name:"Ismael Koné",        pos:"ZM", born:2002, age:23, club:"Watford FC",          caps:15, goals:1, assists:2, value:"€8M",  rating:76, rarity:"common", jersey:8,  height:"187cm", bio:"Junges MF-Talent. Aus Montréal zu Watford. Großes Potenzial.", photo:null},
      {name:"Junior Hoilett",     pos:"LA", born:1990, age:35, club:"Vancouver Whitecaps", caps:58, goals:8, assists:10, value:"€1M", rating:72, rarity:"common", jersey:10, height:"173cm", bio:"Kanada-Veteran. Lange Karriere in England. Letztes Turnier.", photo:null},
      {name:"Patrick Metcalfe",   pos:"ZM", born:2001, age:24, club:"Swansea City",        caps:10, goals:0, assists:1, value:"€3M",  rating:72, rarity:"common", jersey:26, height:"182cm", bio:"Junger Mittelfeldspieler. Championship-Erfahrung mit Swansea.", photo:null},
      {name:"Theo Corbeanu",      pos:"RA", born:2002, age:23, club:"Maccabi Tel Aviv",    caps:12, goals:2, assists:2, value:"€2M",  rating:72, rarity:"common", jersey:15, height:"185cm", bio:"Junger Angreifer mit israelischer Erfahrung.", photo:null},
    ]
  },

  // ====================================================
  // 🇯🇵 JAPAN  (Gruppe TBD)
  // ====================================================
  Japan: {
    flag:"🇯🇵", group:"I", coach:"Hajime Moriyasu", color_primary:"#002868", color_secondary:"#FFFFFF",
    players:[
      {name:"Shuichi Gonda",      pos:"TW", born:1989, age:37, club:"Shimizu S-Pulse",     caps:52, goals:0, assists:0, value:"€1M",  rating:76, rarity:"common", jersey:1,  height:"188cm", bio:"Japans Nummer 1. WM-Held von Katar. Sichere Hände.", photo:null},
      {name:"Kosei Tani",         pos:"TW", born:2002, age:23, club:"Shonan Bellmare",      caps:10, goals:0, assists:0, value:"€2M",  rating:73, rarity:"common", jersey:12, height:"189cm", bio:"Junges Torwarttalent der J-League.", photo:null},
      {name:"Daniel Schmidt",     pos:"TW", born:1991, age:34, club:"Sint-Truiden VV",     caps:15, goals:0, assists:0, value:"€1M",  rating:74, rarity:"common", jersey:23, height:"188cm", bio:"Deutsch-japanischer Keeper. Belgien-Erfahrung.", photo:null},
      {name:"Maya Yoshida",       pos:"IV", born:1988, age:37, club:"Urawa Red Diamonds",  caps:128,goals:4, assists:2, value:"€0.5M",rating:74, rarity:"rare",   jersey:22, height:"189cm", bio:"Japan-Legende. Über 128 Länderspiele. Spielte in England, Italien und Deutschland.", photo:null},
      {name:"Ko Itakura",         pos:"IV", born:1997, age:28, club:"Borussia M'gladbach", caps:40, goals:2, assists:1, value:"€12M", rating:79, rarity:"common", jersey:4,  height:"187cm", bio:"Bundesliga-Verteidiger. Harter Zweikämpfer. Japans moderner Abwehrchef.", photo:null},
      {name:"Takehiro Tomiyasu",  pos:"RV", born:1998, age:27, club:"Arsenal FC",          caps:48, goals:2, assists:3, value:"€22M", rating:82, rarity:"rare",   jersey:5,  height:"188cm", bio:"Arsenal-Verteidiger. Vielseitig einsetzbar, kann IV und RV spielen. Technisch stark.", photo:null},
      {name:"Yuto Nagatomo",      pos:"LV", born:1986, age:39, club:"FC Tokyo",            caps:142,goals:4, assists:8, value:"€0.5M",rating:73, rarity:"common", jersey:3,  height:"170cm", bio:"Japan-Ikone. Inter-Mailand-Held. Letztes Turnier für die Legende.", photo:null},
      {name:"Hiroki Ito",         pos:"IV", born:1999, age:26, club:"Bayern München",      caps:22, goals:1, assists:0, value:"€30M", rating:81, rarity:"rare",   jersey:16, height:"188cm", bio:"Bayern-München-Neuzugang. Defensiv stark, am Ball sicher. Japans Abwehr-Zukunft.", photo:null},
      {name:"Yukinari Sugawara",  pos:"RV", born:2000, age:25, club:"AZ Alkmaar",          caps:22, goals:2, assists:4, value:"€15M", rating:79, rarity:"common", jersey:21, height:"172cm", bio:"Schneller Rechtsverteidiger aus der Eredivisie. Offensiv stark.", photo:null},
      {name:"Morita Hidemasa",    pos:"DM", born:1995, age:30, club:"Sporting CP",         caps:38, goals:3, assists:5, value:"€15M", rating:81, rarity:"rare",   jersey:6,  height:"178cm", bio:"Sporting-CP-Stammspieler. Intelligenter Sechser. Champions-League-Erfahrung.", photo:null},
      {name:"Wataru Endō",        pos:"DM", born:1993, age:32, club:"Liverpool FC",        caps:58, goals:2, assists:4, value:"€18M", rating:82, rarity:"rare",   jersey:14, height:"179cm", bio:"Liverpool-Mittelfeldspieler. Japans Anführer im Zentrum. Zweikampfstärke auf höchstem Niveau.", photo:null},
      {name:"Kaoru Mitoma",       pos:"LA", born:1997, age:28, club:"Brighton & HA",       caps:38, goals:12, assists:10, value:"€50M", rating:86, rarity:"epic",   jersey:10, height:"178cm", bio:"Japans Superstar. Brighton-Flügelstürmer mit weltweitem Ruf. Dribbelkünstler und WM-Held von Katar.", photo:null},
      {name:"Takumi Minamino",    pos:"OM", born:1995, age:30, club:"Monaco",              caps:65, goals:21, assists:16, value:"€12M", rating:80, rarity:"rare",   jersey:9,  height:"173cm", bio:"Vielseitiger Angreifer. Liverpool- und Monaco-Erfahrung. Tore und Vorlagen.", photo:null},
      {name:"Junya Ito",          pos:"RA", born:1993, age:32, club:"Stade Rennais",       caps:55, goals:10, assists:8, value:"€8M",  rating:78, rarity:"common", jersey:15, height:"176cm", bio:"Schneller Rechtsaußen. Ligue-1-Erfahrung. WM-Held von Katar 2022.", photo:null},
      {name:"Ritsu Doan",         pos:"RA", born:1998, age:27, club:"SC Freiburg",         caps:45, goals:14, assists:10, value:"€15M", rating:81, rarity:"rare",   jersey:8,  height:"171cm", bio:"Bundesliga-Star bei Freiburg. Tore und Assists am Laufband. WM-Torschütze 2022.", photo:null},
      {name:"Ao Tanaka",          pos:"ZM", born:2000, age:25, club:"Leeds United",        caps:30, goals:3, assists:5, value:"€15M", rating:79, rarity:"common", jersey:17, height:"179cm", bio:"Ex-Fortuna-Düsseldorf-Star. Championship-Aufstieg mit Leeds. Intelligenter Spielmacher.", photo:null},
      {name:"Daichi Kamada",      pos:"OM", born:1996, age:29, club:"Lazio Roma",          caps:48, goals:14, assists:12, value:"€15M", rating:81, rarity:"rare",   jersey:7,  height:"182cm", bio:"Ehemaliger Eintracht-Frankfurt-Held. UCL-Torschütze. Kreativ und treffsicher.", photo:null},
      {name:"Yuki Soma",          pos:"RA", born:1997, age:28, club:"Nagoya Grampus",      caps:18, goals:4, assists:3, value:"€3M",  rating:75, rarity:"common", jersey:11, height:"175cm", bio:"J-League-Star. Schneller Außenstürmer.", photo:null},
      {name:"Shogo Taniguchi",    pos:"IV", born:1991, age:34, club:"Kawasaki Frontale",   caps:22, goals:1, assists:0, value:"€1M",  rating:73, rarity:"common", jersey:20, height:"182cm", bio:"Erfahrener Innenverteidiger aus der J-League.", photo:null},
      {name:"Ayase Ueda",         pos:"ST", born:1998, age:27, club:"Feyenoord",           caps:22, goals:10, assists:3, value:"€12M", rating:79, rarity:"common", jersey:13, height:"182cm", bio:"Feyenoord-Stürmer. Torgefährlich. Entwicklung von der J-League nach Europa.", photo:null},
      {name:"Kyogo Furuhashi",    pos:"ST", born:1995, age:30, club:"Celtic FC",           caps:38, goals:18, assists:8, value:"€12M", rating:80, rarity:"rare",   jersey:11, height:"172cm", bio:"Celtic-Torjäger. Schnell und torgefährlich. Champions-League-Erfahrung.", photo:null},
      {name:"Shuto Machino",      pos:"ST", born:1999, age:26, club:"Gent",               caps:12, goals:4, assists:1, value:"€6M",  rating:75, rarity:"common", jersey:19, height:"182cm", bio:"Belgische Liga-Erfahrung. Physisch starker Stürmer.", photo:null},
      {name:"Keito Nakamura",     pos:"OM", born:2000, age:25, club:"Reims",              caps:15, goals:3, assists:4, value:"€8M",  rating:76, rarity:"common", jersey:24, height:"179cm", bio:"Ligue-1-Talent. Kreativer Offensivspieler.", photo:null},
      {name:"Kota Yamada",        pos:"LA", born:2002, age:23, club:"Marseille",           caps:8,  goals:1, assists:2, value:"€10M", rating:75, rarity:"common", jersey:25, height:"172cm", bio:"Junges Talent. Marseille-Neuzugang. Direktes Dribbling.", photo:null},
      {name:"Takuma Asano",       pos:"ST", born:1994, age:31, club:"Bochum",             caps:40, goals:12, assists:6, value:"€5M",  rating:76, rarity:"common", jersey:14, height:"173cm", bio:"WM-Held 2022: Volley-Tor gegen Deutschland. Bundesliga-Veteran.", photo:null},
      {name:"Kou Itakura",        pos:"IV", born:2000, age:25, club:"Sanfrecce Hiroshima", caps:10, goals:0, assists:0, value:"€2M",  rating:72, rarity:"common", jersey:26, height:"183cm", bio:"Junges Defensivtalent aus der J-League.", photo:null},
    ]
  },

  // ====================================================
  // 🇲🇦 MAROKKO  (Gruppe A/C)
  // ====================================================
  Marokko: {
    flag:"🇲🇦", group:"C", coach:"Walid Regragui", color_primary:"#C1272D", color_secondary:"#006233",
    players:[
      {name:"Yassine Bounou",     pos:"TW", born:1991, age:34, club:"Al-Hilal",            caps:52, goals:0, assists:0, value:"€10M", rating:84, rarity:"rare",   jersey:1,  height:"192cm", bio:"'Bono'. WM-Held 2022. Elfmeter-Spezialist. Einer der besten afrikanischen Keeper.", photo:null},
      {name:"Munir El Kajoui",    pos:"TW", born:1995, age:30, club:"UD Las Palmas",       caps:12, goals:0, assists:0, value:"€2M",  rating:74, rarity:"common", jersey:16, height:"191cm", bio:"Solider Backup-Keeper. LaLiga-Erfahrung.", photo:null},
      {name:"Anas Zniti",         pos:"TW", born:1988, age:37, club:"Raja Casablanca",     caps:25, goals:0, assists:0, value:"€0.5M",rating:72, rarity:"common", jersey:23, height:"184cm", bio:"Veteran-Keeper. Marokkanische Liga-Legende.", photo:null},
      {name:"Nayef Aguerd",       pos:"IV", born:1996, age:29, club:"West Ham United",     caps:38, goals:3, assists:1, value:"€25M", rating:82, rarity:"rare",   jersey:5,  height:"190cm", bio:"Marokkos Abwehrfels. West-Ham-Stammspieler. WM-Halbfinalheld 2022.", photo:null},
      {name:"Romain Saïss",       pos:"IV", born:1990, age:35, club:"Beşiktaş JK",         caps:68, goals:6, assists:3, value:"€3M",  rating:78, rarity:"common", jersey:18, height:"188cm", bio:"Kapitän und Anführer. WM-2022-Legende. Letztes großes Turnier.", photo:null},
      {name:"Jawad El Yamiq",     pos:"IV", born:1992, age:33, club:"Real Valladolid",     caps:32, goals:2, assists:0, value:"€3M",  rating:76, rarity:"common", jersey:3,  height:"191cm", bio:"Erfahrener Innenverteidiger. LaLiga-Erfahrung.", photo:null},
      {name:"Achraf Dari",        pos:"IV", born:1999, age:26, club:"Stade Brest",         caps:22, goals:1, assists:1, value:"€12M", rating:78, rarity:"common", jersey:15, height:"190cm", bio:"Aufstrebender Innenverteidiger. Champions-League-Erfahrung mit Brest.", photo:null},
      {name:"Achraf Hakimi",      pos:"RV", born:1998, age:27, club:"Paris Saint-Germain", caps:68, goals:14, assists:20, value:"€65M", rating:88, rarity:"epic",   jersey:2,  height:"181cm", bio:"Afrikas bester Spieler. PSG-Star. WM-2022-Held. Explosiver Rechtsverteidiger — einer der besten der Welt.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Achraf_Hakimi_2022.jpg?width=480"},
      {name:"Noussair Mazraoui",  pos:"RV", born:1997, age:28, club:"Manchester United",   caps:38, goals:3, assists:8, value:"€28M", rating:82, rarity:"rare",   jersey:12, height:"182cm", bio:"ManUnited-Rechtsverteidiger. WM-2022-Halbfinalist. Offensiv stark.", photo:null},
      {name:"Adam Masina",        pos:"LV", born:1994, age:31, club:"Udinese Calcio",      caps:28, goals:0, assists:2, value:"€3M",  rating:74, rarity:"common", jersey:22, height:"187cm", bio:"Erfahrener Linksverteidiger. Serie-A-Veteran.", photo:null},
      {name:"Sofyan Amrabat",     pos:"DM", born:1996, age:29, club:"Fenerbahçe SK",       caps:52, goals:1, assists:4, value:"€20M", rating:83, rarity:"rare",   jersey:4,  height:"182cm", bio:"WM-2022-Sensation. Weltklasse-Sechser. Unnachgiebig, lautstark, taktisch brilliant.", photo:null},
      {name:"Azzedine Ounahi",    pos:"ZM", born:2000, age:25, club:"Olympique Marseille", caps:30, goals:3, assists:5, value:"€18M", rating:80, rarity:"rare",   jersey:8,  height:"178cm", bio:"WM-2022-Überraschung. Marseille-Stammspieler. Elegant und kreativ.", photo:null},
      {name:"Selim Amallah",      pos:"ZM", born:1996, age:29, club:"RCD Espanyol",        caps:28, goals:4, assists:3, value:"€6M",  rating:76, rarity:"common", jersey:14, height:"183cm", bio:"Belgisch-marokkanischer Mittelfeldspieler. LaLiga-Erfahrung.", photo:null},
      {name:"Bilal El Khannouss", pos:"OM", born:2004, age:21, club:"Leicester City",      caps:18, goals:3, assists:5, value:"€25M", rating:80, rarity:"rare",   jersey:7,  height:"181cm", bio:"Jüngster Marokkaner im WM-Kader 2022. Leicester-Star. Riesiges Talent.", photo:null},
      {name:"Hakim Ziyech",       pos:"RA", born:1993, age:32, club:"Galatasaray SK",      caps:68, goals:22, assists:24, value:"€10M", rating:82, rarity:"rare",   jersey:7,  height:"181cm", bio:"Marokkanischer Spielmacher. Chelsea- und Ajax-Vergangenheit. Freistöße auf Weltklasse-Niveau.", photo:null},
      {name:"Soufiane Rahimi",    pos:"LA", born:2000, age:25, club:"Al-Ain FC",           caps:20, goals:6, assists:5, value:"€15M", rating:78, rarity:"common", jersey:11, height:"178cm", bio:"Schneller Linksaußen. Torjäger in der arabischen Liga.", photo:null},
      {name:"Abde Ezzalzouli",    pos:"LA", born:2001, age:24, club:"Real Betis",          caps:18, goals:4, assists:6, value:"€20M", rating:79, rarity:"common", jersey:17, height:"174cm", bio:"LaLiga-Flügelstürmer. Direktes Dribbling und Tempo.", photo:null},
      {name:"Ilias Chair",        pos:"OM", born:1997, age:28, club:"Stade Rennais",       caps:20, goals:3, assists:4, value:"€8M",  rating:77, rarity:"common", jersey:20, height:"173cm", bio:"Belgisch-marokkanischer Spielmacher. Ligue-1-Erfahrung.", photo:null},
      {name:"En-Nesyri Youssef",  pos:"ST", born:1997, age:28, club:"Fenerbahçe SK",       caps:52, goals:26, assists:8, value:"€20M", rating:81, rarity:"rare",   jersey:19, height:"193cm", bio:"WM-2022-Torjäger. Kopfballungeheuer. Fenerbahçe-Stürmer. Marokkos Nummer 9.", photo:null},
      {name:"Ayoub El Kaabi",     pos:"ST", born:1997, age:28, club:"Olympique Marseille", caps:22, goals:10, assists:3, value:"€15M", rating:78, rarity:"common", jersey:9,  height:"185cm", bio:"AFCON-Torschützenkönig 2025. Marseille-Stürmer.", photo:null},
      {name:"Munir El Haddadi",   pos:"RA", born:1995, age:30, club:"Almería",            caps:18, goals:4, assists:3, value:"€3M",  rating:75, rarity:"common", jersey:21, height:"172cm", bio:"Ex-Barcelona-Talent. Zwischen Spanien und Marokko entschieden.", photo:null},
      {name:"Brahim Díaz",        pos:"OM", born:1999, age:26, club:"Real Madrid",         caps:15, goals:3, assists:4, value:"€30M", rating:80, rarity:"rare",   jersey:10, height:"172cm", bio:"Real-Madrid-Star. Entschied sich für Marokko. Technischer Zauberer.", photo:null},
      {name:"Yahia Attiat-Allah", pos:"LV", born:1996, age:29, club:"Wydad Casablanca",    caps:22, goals:0, assists:3, value:"€2M",  rating:73, rarity:"common", jersey:24, height:"176cm", bio:"Heimischer Linksverteidiger. Marokkos Backup.", photo:null},
      {name:"Badr Benoun",        pos:"IV", born:1993, age:32, club:"Wydad Casablanca",    caps:18, goals:0, assists:0, value:"€1M",  rating:72, rarity:"common", jersey:25, height:"185cm", bio:"Liga-CAF-Verteidiger. Backup in der Abwehr.", photo:null},
      {name:"Mohamed Chibi",      pos:"ZM", born:2001, age:24, club:"Olympique Marseille", caps:8,  goals:0, assists:1, value:"€6M",  rating:73, rarity:"common", jersey:26, height:"180cm", bio:"Junges Talent aus Marseille. Zukunft des marokkanischen Mittelfelds.", photo:null},
      {name:"Nassim Azaouzi",     pos:"DM", born:2002, age:23, club:"RSC Anderlecht",      caps:5,  goals:0, assists:0, value:"€4M",  rating:71, rarity:"common", jersey:13, height:"182cm", bio:"Belgisch-marokkanisches Talent. Anderlecht-Mittelfeldspieler.", photo:null},
    ]
  },

  // ====================================================
  // 🇳🇱 NIEDERLANDE  (Gruppe TBD)
  // ====================================================
  Niederlande: {
    flag:"🇳🇱", group:"G", coach:"Ronald Koeman", color_primary:"#FF6600", color_secondary:"#FFFFFF",
    players:[
      {name:"Bart Verbruggen",    pos:"TW", born:2002, age:23, club:"Brighton & HA",       caps:18, goals:0, assists:0, value:"€25M", rating:80, rarity:"rare",   jersey:1,  height:"192cm", bio:"Junges Torwarttalent. Brighton-Stammspieler. Nachfolger von Cilessen.", photo:null},
      {name:"Mark Flekken",       pos:"TW", born:1993, age:32, club:"Brentford FC",        caps:12, goals:0, assists:0, value:"€8M",  rating:78, rarity:"common", jersey:22, height:"193cm", bio:"Premier-League-Keeper. Solide und erfahren.", photo:null},
      {name:"Justin Bijlow",      pos:"TW", born:1998, age:27, club:"Feyenoord",           caps:15, goals:0, assists:0, value:"€10M", rating:78, rarity:"common", jersey:13, height:"188cm", bio:"Feyenoord-Keeper. Verletzungsgeplagt aber talentiert.", photo:null},
      {name:"Virgil van Dijk",    pos:"IV", born:1991, age:34, club:"Liverpool FC",         caps:68, goals:8, assists:3, value:"€20M", rating:87, rarity:"epic",   jersey:4,  height:"193cm", bio:"Einer der besten Innenverteidiger der Fußballgeschichte. Liverpool-Kapitän. Unerschütterlich.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Virgil_van_Dijk_2022.jpg?width=480"},
      {name:"Stefan de Vrij",     pos:"IV", born:1992, age:33, club:"Inter Mailand",       caps:58, goals:4, assists:2, value:"€8M",  rating:82, rarity:"rare",   jersey:6,  height:"189cm", bio:"Inter-Verteidiger. Erfahren, kopfballstark, zuverlässig.", photo:null},
      {name:"Matthijs de Ligt",   pos:"IV", born:1999, age:26, club:"Manchester United",   caps:48, goals:4, assists:1, value:"€40M", rating:84, rarity:"rare",   jersey:3,  height:"189cm", bio:"Ehemalige Weltklasse-Hoffnung. ManUnited-Neuzugang. Muss die Erwartungen erfüllen.", photo:null},
      {name:"Denzel Dumfries",    pos:"RV", born:1996, age:29, club:"Inter Mailand",       caps:58, goals:8, assists:12, value:"€35M", rating:84, rarity:"rare",   jersey:2,  height:"183cm", bio:"Inter-Flügelverteidiger. WM-Held 2022. Explosiv und treffsicher.", photo:null},
      {name:"Daley Blind",        pos:"LV", born:1990, age:35, club:"Girona FC",           caps:102,goals:8, assists:18, value:"€3M", rating:77, rarity:"common", jersey:17, height:"180cm", bio:"Holland-Veteran. 100+ Länderspiele. Letzte WM für den erfahrenen Linksverteidiger.", photo:null},
      {name:"Nathan Aké",         pos:"IV", born:1995, age:30, club:"Manchester City",     caps:42, goals:4, assists:2, value:"€25M", rating:82, rarity:"rare",   jersey:5,  height:"180cm", bio:"ManCity-Verteidiger. Vielseitig (IV und LV). UCL-Sieger 2023.", photo:null},
      {name:"Frenkie de Jong",    pos:"ZM", born:1997, age:28, club:"FC Barcelona",        caps:62, goals:7, assists:12, value:"€55M", rating:87, rarity:"epic",   jersey:21, height:"181cm", bio:"Barcelonas elegantester Spielmacher. Dribbling, Pässe, Spielübersicht — alles vorhanden.", photo:null},
      {name:"Tijjani Reijnders",  pos:"ZM", born:1998, age:27, club:"AC Mailand",          caps:30, goals:5, assists:7, value:"€45M", rating:84, rarity:"rare",   jersey:14, height:"183cm", bio:"AC-Mailand-Entdeckung. Eleganter Mittelfeldspieler. Serie-A-Stern.", photo:null},
      {name:"Ryan Gravenberch",   pos:"ZM", born:2002, age:23, club:"Liverpool FC",        caps:22, goals:2, assists:4, value:"€60M", rating:84, rarity:"rare",   jersey:16, height:"187cm", bio:"Liverpool-Mittelfeldspieler. Nach schwacher Bayern-Zeit neu geboren. Riesiges Potenzial.", photo:null},
      {name:"Teun Koopmeiners",   pos:"OM", born:1998, age:27, club:"Juventus FC",         caps:35, goals:8, assists:9, value:"€55M", rating:85, rarity:"epic",   jersey:8,  height:"181cm", bio:"Juventus-Star. Tore und Vorlagen aus dem Mittelfeld. Eleganter Spielmacher.", photo:null},
      {name:"Georginio Wijnaldum",pos:"ZM", born:1990, age:35, club:"Al-Ettifaq",          caps:88, goals:26, assists:12, value:"€2M", rating:76, rarity:"common", jersey:6, height:"177cm", bio:"Holland-Veteran. Champions-League-Sieger. Letzte WM-Teilnahme.", photo:null},
      {name:"Xavi Simons",        pos:"OM", born:2003, age:22, club:"PSG/RB Leipzig",      caps:22, goals:5, assists:7, value:"€60M", rating:84, rarity:"rare",   jersey:10, height:"176cm", bio:"Ehemaliges Messi/Iniesta-Akademie-Talent. Dorthin wo er gebraucht wird. Enorm talentiert.", photo:null},
      {name:"Cody Gakpo",         pos:"LA", born:2000, age:25, club:"Liverpool FC",        caps:40, goals:14, assists:10, value:"€55M", rating:85, rarity:"epic",   jersey:11, height:"189cm", bio:"Liverpool-Star. WM-2022-Torschütze. Tore und Vorlagen in der Premier League.", photo:null},
      {name:"Donyell Malen",      pos:"RA", born:1999, age:26, club:"Aston Villa",         caps:32, goals:8, assists:8, value:"€30M", rating:82, rarity:"rare",   jersey:12, height:"178cm", bio:"Schneller Rechtsaußen. Ehemaliger Dortmund-Star, nun bei Aston Villa.", photo:null},
      {name:"Wout Weghorst",      pos:"ST", born:1992, age:33, club:"Hoffenheim",          caps:50, goals:14, assists:6, value:"€6M",  rating:77, rarity:"common", jersey:9,  height:"197cm", bio:"WM-Held 2022 (Spät-Tor gegen Argentinien). Langer Stürmer mit Instinkt.", photo:null},
      {name:"Memphis Depay",      pos:"ST", born:1994, age:31, club:"Corinthians",         caps:102,goals:47, assists:22, value:"€5M", rating:82, rarity:"rare",   jersey:10, height:"176cm", bio:"Holland-Legende. 47 Länderspieltore. Nun in Brasilien. Letzte WM.", photo:null},
      {name:"Brian Brobbey",      pos:"ST", born:2002, age:23, club:"Ajax Amsterdam",      caps:18, goals:7, assists:2, value:"€35M", rating:80, rarity:"rare",   jersey:19, height:"181cm", bio:"Ajax-Torjäger. Physisch stark, schnell. Großes Potenzial.", photo:null},
      {name:"Jeremie Frimpong",   pos:"RV", born:2001, age:24, club:"Bayer Leverkusen",    caps:20, goals:4, assists:6, value:"€45M", rating:83, rarity:"rare",   jersey:15, height:"172cm", bio:"Bundesliga-Meister 2024. Unglaubliche Energie auf der rechten Seite.", photo:null},
      {name:"Quinten Timber",     pos:"ZM", born:2001, age:24, club:"Arsenal FC",          caps:8,  goals:1, assists:2, value:"€30M", rating:79, rarity:"common", jersey:24, height:"181cm", bio:"Julien Timbers Bruder. Arsenal-Neuzugang. Vielseitiger Spieler.", photo:null},
      {name:"Lutsharel Geertruida",pos:"RV",born:2000, age:25, club:"Bayer Leverkusen",   caps:15, goals:1, assists:2, value:"€25M", rating:79, rarity:"common", jersey:25, height:"183cm", bio:"Bundesliga-Meister 2024. Vielseitiger Außenspieler.", photo:null},
      {name:"Guus Til",           pos:"ZM", born:1997, age:28, club:"Feyenoord",           caps:10, goals:2, assists:1, value:"€8M",  rating:76, rarity:"common", jersey:20, height:"187cm", bio:"Feyenoord-Mittelfeldspieler. Solider Backup.", photo:null},
      {name:"Noa Lang",           pos:"LA", born:1999, age:26, club:"PSV Eindhoven",       caps:18, goals:4, assists:6, value:"€25M", rating:80, rarity:"rare",   jersey:26, height:"175cm", bio:"PSV-Star. Kreativ und unberechenbar. Champions-League-Erfahrung.", photo:null},
      {name:"Kenneth Taylor",     pos:"ZM", born:2002, age:23, club:"Ajax Amsterdam",      caps:8,  goals:1, assists:1, value:"€12M", rating:75, rarity:"common", jersey:18, height:"181cm", bio:"Ajax-Talent. Junger Mittelfeldspieler mit Potenzial.", photo:null},
    ]
  },

  // ====================================================
  // 🇨🇴 KOLUMBIEN  (Gruppe TBD)
  // ====================================================
  Kolumbien: {
    flag:"🇨🇴", group:"J", coach:"Néstor Lorenzo", color_primary:"#FCD116", color_secondary:"#003087",
    players:[
      {name:"Camilo Vargas",      pos:"TW", born:1992, age:33, club:"Atlas FC",            caps:38, goals:0, assists:0, value:"€2M",  rating:76, rarity:"common", jersey:1,  height:"185cm", bio:"Kolumbiens Nummer 1. Erfahren in Mexiko. Solider Rückhalt.", photo:null},
      {name:"David Ospina",       pos:"TW", born:1988, age:37, club:"Al-Qadsiah",          caps:115,goals:0, assists:0, value:"€1M",  rating:77, rarity:"rare",   jersey:25, height:"183cm", bio:"Kolumbien-Legende. 115 Länderspiele. Ex-Arsenal- und Napoli-Keeper.", photo:null},
      {name:"Álvaro Montero",     pos:"TW", born:1997, age:28, club:"Millonarios FC",      caps:12, goals:0, assists:0, value:"€2M",  rating:73, rarity:"common", jersey:23, height:"185cm", bio:"Junger Backup-Keeper aus der Liga Colombiana.", photo:null},
      {name:"Daniel Muñoz",       pos:"RV", born:1996, age:29, club:"Crystal Palace",      caps:32, goals:2, assists:5, value:"€15M", rating:79, rarity:"common", jersey:2,  height:"176cm", bio:"Premier-League-Rechtsverteidiger. Copa-América-Held 2024.", photo:null},
      {name:"Yerry Mina",         pos:"IV", born:1994, age:31, club:"Atalanta BC",         caps:68, goals:10, assists:2, value:"€5M",  rating:78, rarity:"common", jersey:13, height:"195cm", bio:"Riesiger Innenverteidiger. WM-2018-Held. Kopfball-Spezialist.", photo:null},
      {name:"Carlos Cuesta",      pos:"IV", born:1999, age:26, club:"KRC Genk",            caps:18, goals:0, assists:0, value:"€8M",  rating:75, rarity:"common", jersey:3,  height:"185cm", bio:"Belgien-erprobter Innenverteidiger. Solider Copa-América-Teilnehmer.", photo:null},
      {name:"Johan Mojica",       pos:"LV", born:1992, age:33, club:"Getafe CF",           caps:35, goals:1, assists:5, value:"€3M",  rating:74, rarity:"common", jersey:15, height:"179cm", bio:"Erfahrener Linksverteidiger. LaLiga-Stammspieler.", photo:null},
      {name:"Santiago Arias",     pos:"RV", born:1992, age:33, club:"Girona FC",           caps:52, goals:2, assists:4, value:"€2M",  rating:75, rarity:"common", jersey:22, height:"179cm", bio:"Erfahrener Rechtsverteidiger. LaLiga-Erfahrung.", photo:null},
      {name:"Davinson Sánchez",   pos:"IV", born:1996, age:29, club:"Galatasaray SK",      caps:62, goals:3, assists:1, value:"€10M", rating:79, rarity:"common", jersey:4,  height:"187cm", bio:"Ex-Tottenham-Verteidiger. Physisch stark. Türkei-Erfahrung.", photo:null},
      {name:"Wilmar Barrios",     pos:"DM", born:1993, age:32, club:"Zenit St. Petersburg",caps:45, goals:1, assists:2, value:"€5M",  rating:77, rarity:"common", jersey:5,  height:"178cm", bio:"Kampfstarker Sechser. Russland-Erfahrung. Kolumbiens Abräumer.", photo:null},
      {name:"Jefferson Lerma",    pos:"DM", born:1994, age:31, club:"Crystal Palace",      caps:65, goals:4, assists:5, value:"€10M", rating:78, rarity:"common", jersey:6,  height:"181cm", bio:"Premier-League-Mittelfeldspieler. Zweikampfstark und ausdauernd.", photo:null},
      {name:"Mateus Uribe",       pos:"ZM", born:1991, age:34, club:"FC Porto",            caps:52, goals:8, assists:6, value:"€4M",  rating:76, rarity:"common", jersey:8,  height:"175cm", bio:"Intelligenter Spielmacher. Porto-Veteran mit Champions-League-Erfahrung.", photo:null},
      {name:"Richard Ríos",       pos:"ZM", born:2000, age:25, club:"Palmeiras",           caps:22, goals:3, assists:4, value:"€18M", rating:79, rarity:"common", jersey:16, height:"179cm", bio:"Copa-América-Entdeckung 2024. Palmeiras-Talent mit Zukunft.", photo:null},
      {name:"Juan Cuadrado",      pos:"RA", born:1988, age:37, club:"Club Atlético Independiente",caps:102,goals:18,assists:28, value:"€1M", rating:75, rarity:"common",jersey:11,height:"176cm",bio:"Kolumbien-Legende. 102 Länderspiele. Letzte WM für den Uralt-Kapitän.", photo:null},
      {name:"James Rodríguez",    pos:"OM", born:1991, age:34, club:"Rayo Vallecano",      caps:98, goals:32, assists:44, value:"€4M", rating:81, rarity:"rare",   jersey:10, height:"180cm", bio:"WM-2014-Torschützenkönig. Goldener Schuh. Comeback nach Jahren. Noch immer magisch.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/James_Rodr%C3%ADguez_2022.jpg?width=480"},
      {name:"Luis Díaz",          pos:"LA", born:1997, age:28, club:"Liverpool FC",        caps:58, goals:20, assists:16, value:"€70M", rating:87, rarity:"epic",   jersey:7,  height:"180cm", bio:"Liverpool-Star. Copa-América-Finalist 2024. Explosiver Linksaußen — einer der besten der Welt.", photo:null},
      {name:"Rafael Santos Borré",pos:"ST", born:1995, age:30, club:"Eintracht Frankfurt", caps:45, goals:18, assists:8, value:"€10M", rating:78, rarity:"common", jersey:19, height:"175cm", bio:"Kopfball-König. Copa-Lib-Sieger. Frankfurt-Legende.", photo:null},
      {name:"Jhon Jáder Durán",   pos:"ST", born:2003, age:22, club:"Aston Villa",         caps:18, goals:7, assists:2, value:"€50M", rating:82, rarity:"rare",   jersey:9,  height:"188cm", bio:"Aston-Villa-Joker der Extraklasse. Kopfballstark, schnell, treffsicher. Riesige Zukunft.", photo:null},
      {name:"Jhon Córdoba",       pos:"ST", born:1993, age:32, club:"Krasnodar",           caps:28, goals:10, assists:3, value:"€4M",  rating:75, rarity:"common", jersey:21, height:"189cm", bio:"Physisch dominanter Mittelstürmer. Bundesliga-Erfahrung.", photo:null},
      {name:"Eder Balanta",       pos:"IV", born:1993, age:32, club:"FC Basel",            caps:18, goals:0, assists:0, value:"€1M",  rating:72, rarity:"common", jersey:24, height:"184cm", bio:"Erfahrener Innenverteidiger. Schweizer Liga.", photo:null},
      {name:"Sebastián Villa",    pos:"LA", born:1996, age:29, club:"Boca Juniors",        caps:15, goals:3, assists:4, value:"€3M",  rating:74, rarity:"common", jersey:18, height:"170cm", bio:"Technisch versierter Linksaußen. Boca-Star.", photo:null},
      {name:"Cucho Hernández",    pos:"ST", born:1999, age:26, club:"Columbus Crew",       caps:25, goals:8, assists:5, value:"€15M", rating:77, rarity:"common", jersey:14, height:"179cm", bio:"MLS-Torjäger. Athletisch und torgefährlich. MLS-Cup-Sieger.", photo:null},
      {name:"Jorge Carrascal",    pos:"OM", born:1998, age:27, club:"Dynamo Kyiv",         caps:12, goals:2, assists:3, value:"€4M",  rating:73, rarity:"common", jersey:20, height:"176cm", bio:"Kreativer Spielmacher. Ukraine-Liga-Erfahrung.", photo:null},
      {name:"Yaser Asprilla",     pos:"RA", born:2003, age:22, club:"Watford FC",          caps:10, goals:2, assists:3, value:"€10M", rating:74, rarity:"common", jersey:26, height:"177cm", bio:"Junges Talent. Sohn von Faustino Asprilla.", photo:null},
      {name:"Kevin Castaño",      pos:"DM", born:1998, age:27, club:"Columbus Crew",       caps:8,  goals:0, assists:1, value:"€3M",  rating:72, rarity:"common", jersey:17, height:"180cm", bio:"MLS-Mittelfeldspieler. Solider Backup.", photo:null},
      {name:"Nicolás Moreno",     pos:"ZM", born:2001, age:24, club:"Atlético Nacional",   caps:5,  goals:0, assists:0, value:"€2M",  rating:70, rarity:"common", jersey:12, height:"176cm", bio:"Kolumbianisches Heimtalent. Zukunftsversprechen.", photo:null},
    ]
  },

  // ====================================================
  // 🇧🇪 BELGIEN  (Gruppe G)
  // ====================================================
  Belgien: {
    flag:"🇧🇪", group:"G", coach:"Domenico Tedesco", color_primary:"#000000", color_secondary:"#ED2939",
    players:[
      {name:"Koen Casteels",      pos:"TW", born:1992, age:33, club:"VfL Wolfsburg",       caps:28, goals:0, assists:0, value:"€8M",  rating:81, rarity:"rare",   jersey:1,  height:"196cm", bio:"Belgiens Nummer 1. Wolfsburg-Stammspieler. Groß, reaktionsschnell.", photo:null},
      {name:"Matz Sels",          pos:"TW", born:1992, age:33, club:"Nottingham Forest",   caps:12, goals:0, assists:0, value:"€8M",  rating:78, rarity:"common", jersey:12, height:"188cm", bio:"Premier-League-Keeper. Solider Backup.", photo:null},
      {name:"Thomas Kaminski",    pos:"TW", born:1992, age:33, club:"Luton Town",          caps:8,  goals:0, assists:0, value:"€3M",  rating:75, rarity:"common", jersey:23, height:"196cm", bio:"Erfahrener Backup-Keeper.", photo:null},
      {name:"Toby Alderweireld",  pos:"IV", born:1989, age:36, club:"R. Antwerp FC",       caps:128,goals:6, assists:5, value:"€2M",  rating:77, rarity:"common", jersey:2,  height:"187cm", bio:"Belgien-Legende. 128 Länderspiele. Letzte WM für den Routinier.", photo:null},
      {name:"Jan Vertonghen",     pos:"IV", born:1987, age:38, club:"RSC Anderlecht",      caps:162,goals:11, assists:8, value:"€1M", rating:76, rarity:"rare",   jersey:5,  height:"189cm", bio:"Rekord-Länderspieler Belgiens. 162 Caps. Absolute Legende.", photo:null},
      {name:"Wout Faes",          pos:"IV", born:1998, age:27, club:"Leicester City",      caps:25, goals:2, assists:0, value:"€18M", rating:79, rarity:"common", jersey:3,  height:"188cm", bio:"Belgiens Abwehr-Zukunft. Starke Saison in der Premier League.", photo:null},
      {name:"Arthur Theate",      pos:"IV", born:2000, age:25, club:"Stade Rennais",       caps:22, goals:2, assists:1, value:"€20M", rating:79, rarity:"common", jersey:15, height:"186cm", bio:"Moderner Innenverteidiger. Ligue-1-Erfahrung.", photo:null},
      {name:"Timothy Castagne",   pos:"RV", born:1995, age:30, club:"Fulham FC",           caps:55, goals:3, assists:8, value:"€12M", rating:79, rarity:"common", jersey:22, height:"184cm", bio:"Vielseitiger Außenverteidiger. Premier-League-Erfahrung.", photo:null},
      {name:"Thomas Meunier",     pos:"RV", born:1991, age:34, club:"Trabzonspor",         caps:82, goals:9, assists:12, value:"€3M", rating:76, rarity:"common", jersey:11, height:"188cm", bio:"Erfahrener Rechtsverteidiger. Türkei-Erfahrung.", photo:null},
      {name:"Yannick Carrasco",   pos:"LA", born:1993, age:32, club:"Al-Qadsiah",          caps:78, goals:15, assists:14, value:"€5M", rating:78, rarity:"common", jersey:17, height:"178cm", bio:"Ehemaliger Atlético-Star. Saudi-Liga. Noch immer gefährlich.", photo:null},
      {name:"Axel Witsel",        pos:"DM", born:1989, age:36, club:"Atlético Madrid",     caps:138,goals:12, assists:12, value:"€2M", rating:76, rarity:"common", jersey:6, height:"187cm", bio:"Belgienhttps Veteran. 138 Länderspiele. Atlético-Erfahrung.", photo:null},
      {name:"Leandro Trossard",   pos:"LA", born:1994, age:31, club:"Arsenal FC",          caps:52, goals:10, assists:12, value:"£20M", rating:82, rarity:"rare",  jersey:11, height:"172cm", bio:"Arsenal-Star. Tore und Vorlagen aus der linken Seite.", photo:null},
      {name:"Amadou Onana",       pos:"DM", born:2001, age:24, club:"Aston Villa",         caps:28, goals:2, assists:3, value:"€45M", rating:82, rarity:"rare",   jersey:18, height:"194cm", bio:"Belgiens neuer Abräumer. Aston Villa. Riesige Statur, technisch stark.", photo:null},
      {name:"Orel Mangala",       pos:"ZM", born:1998, age:27, club:"Nottingham Forest",   caps:22, goals:1, assists:2, value:"€15M", rating:78, rarity:"common", jersey:14, height:"185cm", bio:"Intelligenter Mittelfeldspieler. Premier-League-Erfahrung.", photo:null},
      {name:"Kevin De Bruyne",    pos:"OM", born:1991, age:34, club:"Manchester City",     caps:102,goals:28, assists:52, value:"€20M", rating:91, rarity:"legend", jersey:7, height:"181cm", bio:"Einer der besten Spieler der Fußballgeschichte. ManCity-Herzstück. 52 Länderspiel-Assists. Letzte WM.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Kevin_De_Bruyne_2022.jpg?width=480"},
      {name:"Dodi Lukebakio",     pos:"RA", born:1997, age:28, club:"Sevilla FC",          caps:22, goals:5, assists:4, value:"€15M", rating:77, rarity:"common", jersey:16, height:"180cm", bio:"Schneller Rechtsaußen. LaLiga-Erfahrung.", photo:null},
      {name:"Charles De Ketelaere",pos:"OM",born:2001, age:24, club:"Atalanta BC",        caps:28, goals:6, assists:8, value:"€35M", rating:82, rarity:"rare",   jersey:10, height:"188cm", bio:"Atalanta-Star. Nach schwacher Milan-Zeit aufgeblüht. Kreativ und treffsicher.", photo:null},
      {name:"Jeremy Doku",        pos:"LA", born:2002, age:23, club:"Manchester City",     caps:25, goals:4, assists:6, value:"€55M", rating:83, rarity:"rare",   jersey:11, height:"175cm", bio:"ManCity-Flügelstürmer. Unglaubliche Schnelligkeit und Dribbling. Belgiens Zukunft.", photo:null},
      {name:"Romelu Lukaku",      pos:"ST", born:1993, age:32, club:"AS Napoli",           caps:112,goals:74, assists:18, value:"€15M", rating:83, rarity:"rare",  jersey:9,  height:"191cm", bio:"Belgiens ewiger Rekordtorschütze. 74 Tore. Napoli-Star. Wenn er in Form ist unaufhaltbar.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Romelu_Lukaku_2022.jpg?width=480"},
      {name:"Lois Openda",        pos:"ST", born:2000, age:25, club:"RB Leipzig",          caps:25, goals:9, assists:3, value:"€45M", rating:82, rarity:"rare",   jersey:19, height:"178cm", bio:"Leipzig-Torjäger. Bundesliga-Toptorschütze. Schnell und effizient.", photo:null},
      {name:"Loïs Openda",        pos:"ST", born:2000, age:25, club:"RB Leipzig",          caps:25, goals:9, assists:3, value:"€45M", rating:82, rarity:"rare",   jersey:20, height:"178cm", bio:"Backup-Stürmer-Option.", photo:null},
      {name:"Johan Bakayoko",     pos:"RA", born:2002, age:23, club:"PSV Eindhoven",       caps:15, goals:3, assists:5, value:"€35M", rating:80, rarity:"rare",   jersey:21, height:"175cm", bio:"PSV-Flügelstürmer. Direktes Dribbling. Riesiges Potenzial.", photo:null},
      {name:"Zeno Debast",        pos:"IV", born:2003, age:22, club:"RSC Anderlecht",      caps:12, goals:0, assists:0, value:"€18M", rating:76, rarity:"common", jersey:24, height:"188cm", bio:"Junger Innenverteidiger. Anderlecht-Kapitän mit 20 Jahren.", photo:null},
      {name:"Julien Duranville",  pos:"RA", born:2005, age:20, club:"Borussia Dortmund",   caps:8,  goals:1, assists:2, value:"€20M", rating:75, rarity:"common", jersey:25, height:"172cm", bio:"Jüngstes Talent im Kader. Dortmund-Entdeckung.", photo:null},
      {name:"Aster Vranckx",      pos:"ZM", born:2002, age:23, club:"Wolverhampton W.",    caps:8,  goals:0, assists:1, value:"€8M",  rating:73, rarity:"common", jersey:26, height:"181cm", bio:"Junger Mittelfeldspieler. Premier-League-Erfahrung.", photo:null},
      {name:"Hugo Siquet",        pos:"RV", born:2002, age:23, club:"SC Freiburg",         caps:5,  goals:0, assists:0, value:"€6M",  rating:71, rarity:"common", jersey:4,  height:"180cm", bio:"Junger Rechtsverteidiger. Bundesliga-Erfahrung.", photo:null},
    ]
  },

  // ====================================================
  // 🇺🇾 URUGUAY  (Gruppe D)
  // ====================================================
  Uruguay: {
    flag:"🇺🇾", group:"D", coach:"Marcelo Bielsa", color_primary:"#75AADB", color_secondary:"#FFFFFF",
    players:[
      {name:"Sergio Rochet",      pos:"TW", born:1993, age:32, club:"Inter de Milán",      caps:28, goals:0, assists:0, value:"€3M",  rating:76, rarity:"common", jersey:1,  height:"188cm", bio:"Uruguays Nummer 1. Inter-Montevideo-Star. Solider Rückhalt.", photo:null},
      {name:"Santiago Mele",      pos:"TW", born:1999, age:26, club:"Club Nacional",       caps:8,  goals:0, assists:0, value:"€1M",  rating:72, rarity:"common", jersey:12, height:"190cm", bio:"Junger Backup-Keeper aus Uruguay.", photo:null},
      {name:"Guillermo Varela",   pos:"RV", born:1993, age:32, club:"Flamengo",            caps:38, goals:1, assists:3, value:"€2M",  rating:74, rarity:"common", jersey:2,  height:"178cm", bio:"Erfahrener Rechtsverteidiger. Brasilien-Erfahrung.", photo:null},
      {name:"Diego Godín",        pos:"IV", born:1986, age:40, club:"Club Atlético Peñarol",caps:162,goals:10,assists:4, value:"€0.2M",rating:73, rarity:"rare",   jersey:3,  height:"187cm", bio:"Uruguay-Legende. 162 Länderspiele. Letztes Turnier für den Verteidigungsmonolithen.", photo:null},
      {name:"José Giménez",       pos:"IV", born:1995, age:30, club:"Atlético Madrid",     caps:68, goals:3, assists:2, value:"€18M", rating:81, rarity:"rare",   jersey:6,  height:"186cm", bio:"Atlético-Verteidiger. Unnachgiebig, kopfballstark. Uruguays Abwehranker.", photo:null},
      {name:"Mathías Olivera",    pos:"LV", born:1997, age:28, club:"SSC Napoli",          caps:35, goals:2, assists:5, value:"€20M", rating:80, rarity:"rare",   jersey:16, height:"181cm", bio:"Napoli-Linksverteidiger. Schnell und offensiv. Champions-League-Erfahrung.", photo:null},
      {name:"Sebastián Cáceres",  pos:"IV", born:1997, age:28, club:"Club América",        caps:20, goals:1, assists:0, value:"€4M",  rating:75, rarity:"common", jersey:23, height:"185cm", bio:"Solider Innenverteidiger. Liga-MX-Erfahrung.", photo:null},
      {name:"Nahitan Nández",     pos:"DM", born:1996, age:29, club:"CA Talleres",         caps:40, goals:3, assists:4, value:"€5M",  rating:76, rarity:"common", jersey:15, height:"182cm", bio:"Energiegeladener Mittelfeldspieler. Cagliari-Erfahrung.", photo:null},
      {name:"Lucas Torreira",     pos:"DM", born:1996, age:29, club:"Galatasaray SK",      caps:52, goals:3, assists:3, value:"€8M",  rating:78, rarity:"common", jersey:14, height:"166cm", bio:"Kleiner aber feiner Sechser. Arsenal- und Galatasaray-Erfahrung.", photo:null},
      {name:"Rodrigo Bentancur",  pos:"ZM", born:1997, age:28, club:"Tottenham Hotspur",   caps:55, goals:5, assists:8, value:"€28M", rating:82, rarity:"rare",   jersey:8,  height:"187cm", bio:"Premier-League-Mittelfeldspieler. Juventus-Vergangenheit. Intelligent und zweikampfstark.", photo:null},
      {name:"Federico Valverde",  pos:"ZM", born:1998, age:27, club:"Real Madrid",         caps:55, goals:10, assists:12, value:"€120M", rating:90, rarity:"legend", jersey:15, height:"182cm", bio:"Real-Madrids Motor. Ballon-d'Or-Kandidat. Weltklasse-Box-to-Box-Spieler mit Toren und Vorlagen.", photo:null},
      {name:"Manuel Ugarte",      pos:"DM", born:2001, age:24, club:"Manchester United",   caps:28, goals:1, assists:2, value:"€50M", rating:82, rarity:"rare",   jersey:5,  height:"182cm", bio:"ManUnited-Neuzugang von PSG. Einer der besten Sechser seiner Generation.", photo:null},
      {name:"Giorgian De Arrascaeta",pos:"OM",born:1994,age:31,club:"Flamengo",            caps:52, goals:15, assists:16, value:"€10M", rating:82, rarity:"rare",  jersey:10, height:"178cm", bio:"Flamengo-Spielmacher. Copa-Lib-Sieger. Kreativer Zehner.", photo:null},
      {name:"Nicolás de la Cruz",  pos:"OM",born:1997, age:28, club:"Flamengo",            caps:30, goals:6, assists:8, value:"€15M", rating:80, rarity:"rare",   jersey:20, height:"174cm", bio:"Flamengo-Kreativspieler. Copa-América-Finalist.", photo:null},
      {name:"Brian Rodríguez",    pos:"LA", born:2000, age:25, club:"LA Galaxy",           caps:22, goals:5, assists:4, value:"€5M",  rating:75, rarity:"common", jersey:11, height:"175cm", bio:"Schneller Linksaußen aus der MLS.", photo:null},
      {name:"Darwin Núñez",       pos:"ST", born:2000, age:25, club:"Liverpool FC",        caps:45, goals:20, assists:8, value:"€75M", rating:86, rarity:"epic",   jersey:9,  height:"187cm", bio:"Liverpool-Stürmer. Explosiv, schnell, torgefährlich. Uruguays Hoffnung im Sturm.", photo:null},
      {name:"Luis Suárez",        pos:"ST", born:1987, age:39, club:"Inter de Milán",      caps:142,goals:68, assists:42, value:"€0.5M", rating:76, rarity:"rare",  jersey:9,  height:"182cm", bio:"Uruguay-Legende. 68 Tore. Ex-Barcelona und Liverpool. Letzte WM.", photo:null},
      {name:"Edinson Cavani",     pos:"ST", born:1987, age:38, club:"Club Nacional",       caps:138,goals:58, assists:22, value:"€0.5M", rating:74, rarity:"rare",  jersey:21, height:"184cm", bio:"Uruguays ewiger Torjäger. 58 Tore. Paris-Saint-Germain-Ikone. Letzte WM.", photo:null},
      {name:"Agustín Canobbio",   pos:"LA", born:1998, age:27, club:"Athletico Paranaense",caps:18, goals:3, assists:4, value:"€5M",  rating:74, rarity:"common", jersey:22, height:"178cm", bio:"Schneller Linksaußen. Brasilien-Liga-Erfahrung.", photo:null},
      {name:"Maximiliano Araújo",  pos:"RA",born:2000, age:25, club:"St. Louis City SC",   caps:12, goals:2, assists:3, value:"€5M",  rating:74, rarity:"common", jersey:17, height:"177cm", bio:"MLS-Außenstürmer. Schnell und kreativ.", photo:null},
      {name:"Santiago Bueno",     pos:"IV", born:1999, age:26, club:"Wolverhampton W.",    caps:15, goals:0, assists:0, value:"€12M", rating:76, rarity:"common", jersey:24, height:"187cm", bio:"Premier-League-Verteidiger. Backup in der Abwehr.", photo:null},
      {name:"Facundo Torres",     pos:"OM", born:1999, age:26, club:"Orlando City",        caps:15, goals:4, assists:5, value:"€8M",  rating:75, rarity:"common", jersey:18, height:"178cm", bio:"MLS-Star. Kreativ und treffsicher.", photo:null},
      {name:"Maxi Gómez",         pos:"ST", born:1997, age:28, club:"Spartak Moskau",      caps:20, goals:6, assists:2, value:"€3M",  rating:73, rarity:"common", jersey:19, height:"188cm", bio:"Physischer Stürmer. Russland-Liga-Erfahrung.", photo:null},
      {name:"Gastón Pereiro",     pos:"OM", born:1995, age:30, club:"CA Peñarol",          caps:18, goals:3, assists:2, value:"€2M",  rating:72, rarity:"common", jersey:25, height:"178cm", bio:"Heimkehrender Spielmacher. Uruguay-Liga-Star.", photo:null},
      {name:"Franco Israel",      pos:"TW", born:1999, age:26, club:"Sporting CP",         caps:5,  goals:0, assists:0, value:"€3M",  rating:72, rarity:"common", jersey:13, height:"186cm", bio:"Backup-Keeper. Sporting-CP-Erfahrung.", photo:null},
      {name:"Emiliano Martínez",  pos:"IV", born:1995, age:30, club:"Club Nacional",       caps:8,  goals:0, assists:0, value:"€1M",  rating:70, rarity:"common", jersey:26, height:"183cm", bio:"Reserve-Verteidiger aus Uruguay.", photo:null},
    ]
  },

  // ====================================================
  // 🇰🇷 SÜDKOREA
  // ====================================================
  Südkorea: {
    flag:"🇰🇷", group:"H", coach:"Hong Myung-bo", color_primary:"#CD2E3A", color_secondary:"#0047A0",
    players:[
      {name:"Jo Hyeon-woo",       pos:"TW", born:1991, age:35, club:"Ulsan HD FC",         caps:28, goals:0, assists:0, value:"€1M",  rating:75, rarity:"common", jersey:1,  height:"190cm", bio:"Koreas Nummer 1. K-League-Stammkeeper.", photo:null},
      {name:"Kim Seung-gyu",      pos:"TW", born:1990, age:35, club:"Vissel Kobe",         caps:48, goals:0, assists:0, value:"€1M",  rating:74, rarity:"common", jersey:21, height:"190cm", bio:"Erfahrener Keeper mit Japan-Erfahrung.", photo:null},
      {name:"Kim Min-jae",        pos:"IV", born:1996, age:29, club:"Bayern München",      caps:52, goals:3, assists:1, value:"€50M", rating:87, rarity:"epic",   jersey:3,  height:"190cm", bio:"Bayern-Abwehrgigant. Einer der besten Innenverteidiger der Bundesliga. Unnachgiebig.", photo:null},
      {name:"Kim Young-gwon",     pos:"IV", born:1990, age:35, club:"Ulsan HD FC",         caps:82, goals:6, assists:2, value:"€1M",  rating:74, rarity:"common", jersey:19, height:"184cm", bio:"Korea-Veteran. 82 Länderspiele. Erfahrener Abwehrchef.", photo:null},
      {name:"Kim Jin-su",         pos:"LV", born:1992, age:33, club:"Jeonbuk Hyundai",     caps:58, goals:1, assists:5, value:"€1M",  rating:73, rarity:"common", jersey:23, height:"180cm", bio:"Erfahrener Linksverteidiger. K-League-Star.", photo:null},
      {name:"Lee Yong",           pos:"RV", born:1986, age:39, club:"Jeonbuk Hyundai",     caps:122,goals:4, assists:8, value:"€0.3M",rating:71, rarity:"common", jersey:2,  height:"182cm", bio:"Korea-Legende. 122 Länderspiele. Abschied vom Nationaldress.", photo:null},
      {name:"Hwang In-beom",      pos:"ZM", born:1996, age:29, club:"Vancouver Whitecaps", caps:52, goals:5, assists:7, value:"€4M",  rating:76, rarity:"common", jersey:16, height:"179cm", bio:"MLS-Mittelfeldspieler. Fleißig und zweikampfstark.", photo:null},
      {name:"Jung Woo-young",     pos:"DM", born:1989, age:36, club:"Al-Qadsiah",          caps:102,goals:4, assists:6, value:"€1M",  rating:74, rarity:"common", jersey:16, height:"183cm", bio:"Korea-Veteran. 100+ Caps. Saudi-Liga-Erfahrung.", photo:null},
      {name:"Hwang Hee-chan",      pos:"LA", born:1996, age:29, club:"Wolverhampton W.",    caps:58, goals:18, assists:10, value:"€20M", rating:80, rarity:"rare",  jersey:11, height:"177cm", bio:"Premier-League-Star. Doppel-Torschütze gegen Portugal bei WM 2022. Explosiv.", photo:null},
      {name:"Lee Jae-sung",       pos:"ZM", born:1992, age:33, club:"Mainz 05",            caps:62, goals:8, assists:10, value:"€4M",  rating:76, rarity:"common", jersey:7,  height:"176cm", bio:"Bundesliga-Veteran. Erfahrener Mittelfeldspieler.", photo:null},
      {name:"Son Heung-min",      pos:"LA", born:1992, age:34, club:"Tottenham Hotspur",   caps:122,goals:52, assists:38, value:"€20M", rating:88, rarity:"epic",   jersey:7,  height:"183cm", bio:"Kapitän und Superstar. Tottenham-Legende. Premier-League-Torschützenkönig 2022. Schnell, treffsicher.", photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Son_Heung-min_2022.jpg?width=480"},
      {name:"Lee Kang-in",        pos:"OM", born:2001, age:24, club:"Paris Saint-Germain", caps:38, goals:10, assists:12, value:"€35M", rating:82, rarity:"rare",   jersey:17, height:"173cm", bio:"PSG-Star. Valencia-geformt. U20-WM-Goldener Ball. Koreas Kreativkopf.", photo:null},
      {name:"Oh Hyeon-gyu",       pos:"ST", born:2001, age:24, club:"Celtic FC",           caps:18, goals:7, assists:3, value:"€12M", rating:77, rarity:"common", jersey:9,  height:"185cm", bio:"Celtic-Torjäger. Junger Stürmer mit Champions-League-Erfahrung.", photo:null},
      {name:"Cho Gue-sung",       pos:"ST", born:1998, age:27, club:"Jeonbuk Hyundai",     caps:22, goals:8, assists:3, value:"€3M",  rating:74, rarity:"common", jersey:19, height:"188cm", bio:"WM-2022-Torschütze. Physischer Stürmer.", photo:null},
      {name:"Hwang Ui-jo",        pos:"ST", born:1992, age:33, club:"Nottingham Forest",   caps:88, goals:28, assists:15, value:"€5M", rating:77, rarity:"common", jersey:10, height:"185cm", bio:"Koreas Torjäger-Veteran. Premier-League-Erfahrung.", photo:null},
      {name:"Kim Hyun-woo",       pos:"IV", born:1997, age:28, club:"Jeonbuk Hyundai",     caps:15, goals:0, assists:0, value:"€1M",  rating:72, rarity:"common", jersey:20, height:"186cm", bio:"K-League-Verteidiger. Backup.", photo:null},
      {name:"Kwon Chang-hoon",    pos:"OM", born:1994, age:31, club:"Jeju United",         caps:48, goals:8, assists:10, value:"€1M", rating:74, rarity:"common", jersey:14, height:"175cm", bio:"Erfahrener Offensivspieler. Bundesliga-Vergangenheit.", photo:null},
      {name:"Paik Seung-ho",      pos:"ZM", born:1997, age:28, club:"Girona FC",           caps:22, goals:2, assists:3, value:"€5M",  rating:75, rarity:"common", jersey:8,  height:"178cm", bio:"LaLiga-Erfahrung mit Girona. Solider Mittelfeldspieler.", photo:null},
      {name:"Na Sang-ho",         pos:"LA", born:1996, age:29, club:"Seoul E-Land FC",     caps:18, goals:3, assists:4, value:"€1M",  rating:72, rarity:"common", jersey:13, height:"179cm", bio:"K-League-Flügelstürmer.", photo:null},
      {name:"Yang Hyun-jun",      pos:"RA", born:2002, age:23, club:"Celtic FC",           caps:12, goals:3, assists:2, value:"€8M",  rating:74, rarity:"common", jersey:15, height:"181cm", bio:"Junges Talent. Celtic-Flügelstürmer.", photo:null},
      {name:"Jeong Sang-bin",     pos:"ST", born:2002, age:23, club:"Feyenoord",           caps:8,  goals:2, assists:1, value:"€6M",  rating:73, rarity:"common", jersey:18, height:"186cm", bio:"Junger Stürmer aus den Niederlanden.", photo:null},
      {name:"Park Hyun-bin",      pos:"ST", born:1997, age:28, club:"FC Seoul",            caps:10, goals:3, assists:1, value:"€1M",  rating:71, rarity:"common", jersey:22, height:"183cm", bio:"K-League-Stürmer. Reserve.", photo:null},
      {name:"Lee Chang-geun",     pos:"RV", born:1994, age:31, club:"Gamba Osaka",         caps:15, goals:0, assists:2, value:"€1M",  rating:71, rarity:"common", jersey:24, height:"180cm", bio:"Japan-Liga-Erfahrung. Backup-Rechtsverteidiger.", photo:null},
      {name:"Koo Ja-cheol",       pos:"OM", born:1989, age:36, club:"FC Augsburg",         caps:98, goals:19, assists:18, value:"€0.3M",rating:72, rarity:"common",jersey:25, height:"177cm", bio:"Korea-Legende. Bundesliga-Veteran. Letzte WM.", photo:null},
      {name:"Hong Chul",          pos:"LV", born:1990, age:35, club:"Jeonbuk Hyundai",     caps:35, goals:0, assists:3, value:"€0.5M",rating:70, rarity:"common", jersey:26, height:"177cm", bio:"Reserve-Linksverteidiger. K-League.", photo:null},
      {name:"TW Backup",          pos:"TW", born:1998, age:27, club:"Seongnam FC",         caps:3,  goals:0, assists:0, value:"€0.5M",rating:68, rarity:"common", jersey:31, height:"187cm", bio:"Dritter Keeper im Aufgebot.", photo:null},
    ]
  },

};

// Merge with existing WM_SQUADS
if(typeof WM_SQUADS !== 'undefined'){
  Object.assign(WM_SQUADS, WM_SQUADS_EXTRA);
  // Rebuild ALL_PLAYERS
  ALL_PLAYERS.length = 0;
  for(const [nation, data] of Object.entries(WM_SQUADS)){
    for(const p of data.players){
      ALL_PLAYERS.push({
        ...p,
        country: nation,
        flag: data.flag,
        color_primary: data.color_primary,
        color_secondary: data.color_secondary,
        group: data.group,
        id: nation.toLowerCase().replace(/[^a-z]/g,'_')+'_'+p.name.toLowerCase().replace(/[^a-z]/g,'_').substring(0,20),
        serial_max: p.serial_max || {legend:300,epic:800,rare:1500,common:3000}[p.rarity] || 1000,
      });
    }
  }
  console.log(`KickCardz: ${Object.keys(WM_SQUADS).length} Nationen, ${ALL_PLAYERS.length} Spieler geladen`);
}
