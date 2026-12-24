/** Two more example sentences for every B2 word: id | sentence | sentence */
const rows = `
beruf|Mein Beruf macht mir viel Spaß.|Sie möchte einen neuen Beruf lernen.
stelle|Die Stelle ist seit Montag frei.|Er hat endlich eine neue Stelle gefunden.
systemadministrator|Der Systemadministrator kümmert sich um das Netzwerk.|Unsere Firma sucht einen Systemadministrator.
erzieherin|Die Erzieherin spielt mit den Kindern im Garten.|Meine Tochter mag ihre Erzieherin sehr.
berufserfahrung|Für diese Stelle braucht man zwei Jahre Berufserfahrung.|Sie hat viel Berufserfahrung in der Pflege.
architekt|Mein Cousin ist Architekt und zeichnet Häuser.|Wir haben mit dem Architekten über die Küche gesprochen.
automechaniker|Mein Nachbar ist Automechaniker von Beruf.|Der Automechaniker hat unser Auto in einer Stunde repariert.
beschaeftigen|Wie viele Leute beschäftigt Ihre Firma?|Das Hotel beschäftigt im Sommer mehr Personal.
handwerklich|Mein Vater ist handwerklich sehr geschickt.|Ich suche einen handwerklichen Beruf.
geistig|Geistige Arbeit kann auch müde machen.|Lesen hält uns geistig fit.
sozial|Unsere Chefin ist sehr sozial und hilft allen.|Soziale Berufe sind wichtig für die Gesellschaft.
arbeitgeber|Mein Arbeitgeber bezahlt das Bahnticket.|Die Stadt ist ein großer Arbeitgeber.
firma|In meiner Firma arbeiten Menschen aus zehn Ländern.|Sie hat vor einem Jahr die Firma gewechselt.
betrieb|Der Betrieb ist im August geschlossen.|In unserem Betrieb gibt es drei Auszubildende.
branche|Die IT ist eine moderne Branche.|In dieser Branche verdient man gut.
klinik|Meine Freundin arbeitet als Ärztin in der Klinik.|Die Klinik liegt in der Nähe vom Bahnhof.
praxis|Die Praxis ist am Mittwochnachmittag geschlossen.|Ich rufe in der Praxis an und mache einen Termin.
handwerk|Im Handwerk fehlen viele junge Leute.|Das Handwerk hat in Deutschland eine lange Tradition.
handel|Im Handel muss man oft am Samstag arbeiten.|Der Handel verdient vor Weihnachten besonders viel.
verwaltung|Die Verwaltung ist im zweiten Stock.|Fragen zum Vertrag beantwortet die Verwaltung.
pflege|Die Pflege von alten Menschen braucht viel Geduld.|Er möchte eine Ausbildung in der Pflege machen.
autoproduzent|Viele Autoproduzenten kommen aus Deutschland.|Mein Onkel arbeitet bei einem großen Autoproduzenten.
familienbetrieb|In einem Familienbetrieb kennt jeder jeden.|Der Familienbetrieb gehört jetzt der Tochter.
hilfsorganisation|Sie arbeitet ehrenamtlich für eine Hilfsorganisation.|Viele Hilfsorganisationen brauchen Spenden.
internationales-unternehmen|Er arbeitet bei einem internationalen Unternehmen in Köln.|In internationalen Unternehmen spricht man oft Englisch.
lebensmittelbranche|Die Lebensmittelbranche sucht viele Verkäufer.|Ich habe fünf Jahre in der Lebensmittelbranche gearbeitet.
malerbetrieb|Er macht ein Praktikum in einem Malerbetrieb.|Der Malerbetrieb hat zwölf Mitarbeiter.
sozialer-bereich|Ich suche eine Ausbildung im sozialen Bereich.|Der soziale Bereich braucht dringend mehr Personal.
anrufen|Ruf mich bitte heute Abend an!|Gestern hat die Schule angerufen.
anfangen|Der Unterricht fängt um neun Uhr an.|Ich möchte am Montag mit der Arbeit anfangen.
aufraeumen|Ich muss heute noch die Küche aufräumen.|Am Samstag räumen wir immer die Wohnung auf.
einrichten|Wir haben das Büro neu eingerichtet.|Kannst du mir mein neues Handy einrichten?
abholen|Ich hole dich um acht Uhr vom Bahnhof ab.|Das Paket können Sie morgen abholen.
beratung|Ich habe morgen eine Beratung bei der Agentur für Arbeit.|Vielen Dank für die gute Beratung!
betreuung|Wir suchen eine Betreuung für unsere Tochter.|Die Betreuung in der Kita ist sehr gut.
produzieren|In dieser Firma produziert man Möbel.|Früher wurden hier Autos produziert.
vorbereiten|Sie hat das Essen schon vorbereitet.|Bereiten Sie bitte alle Unterlagen vor.
organisieren|Wer organisiert die Feier im Büro?|Wir haben einen Ausflug für die Kinder organisiert.
halbtags|Ich möchte lieber halbtags arbeiten.|Die Kita ist nur halbtags geöffnet.
besprechung|Die Chefin ist gerade in einer Besprechung.|In der Besprechung haben wir über den Plan gesprochen.
schule|Meine Schule war in einer kleinen Stadt.|Die Kinder gehen gern in die Schule.
abitur|Mein Bruder hat 2015 das Abitur gemacht.|Ohne Abitur kann man auch einen guten Beruf finden.
ausbildung|Sie macht eine Ausbildung zur Köchin.|Nach der Ausbildung hat er sofort Arbeit gefunden.
studium|Nach dem Studium habe ich in Dhaka gearbeitet.|Ein Studium dauert meistens drei bis fünf Jahre.
haelfte|Die Hälfte der Stunde ist schon vorbei.|Ich habe nur die Hälfte verstanden.
drittel|Ein Drittel der Kollegen arbeitet in Teilzeit.|Für die Miete brauche ich ein Drittel meines Gehalts.
grundschule|Die Grundschule dauert meistens vier Jahre.|Unsere Tochter kommt bald in die Grundschule.
weiterfuehrende-schule|Welche weiterführende Schule besucht Ihr Sohn?|Die Eltern suchen eine gute weiterführende Schule.
hauptschule|Nach der Hauptschule hat er eine Ausbildung gemacht.|Meine Tante war Lehrerin an einer Hauptschule.
mittelschule|Die Mittelschule liegt neben dem Park.|Nach der Mittelschule möchte sie Verkäuferin werden.
realschule|Mein Sohn besucht die Realschule.|Nach der Realschule kann man auf das Gymnasium wechseln.
gesamtschule|Unsere Kinder gehen auf die Gesamtschule.|Die Gesamtschule hat über tausend Schüler.
gymnasium|Das Gymnasium dauert acht oder neun Jahre.|Sie unterrichtet Englisch an einem Gymnasium.
realschulabschluss|Er hat einen guten Realschulabschluss gemacht.|Für diese Ausbildung reicht der Realschulabschluss.
mittlere-reife|Nach der Mittleren Reife hat sie eine Ausbildung begonnen.|Mit 16 Jahren hatte er die Mittlere Reife.
berufsausbildung|Eine Berufsausbildung dauert zwei bis drei Jahre.|Haben Sie eine abgeschlossene Berufsausbildung?
bachelor|Der Bachelor dauert meistens drei Jahre.|Ich habe einen Bachelor in Informatik.
master|Für diese Stelle braucht man einen Master.|Meine Schwester macht gerade ihren Master.
zertifikat|Ich habe das Zertifikat gestern per Post bekommen.|Mit einem Zertifikat habe ich bessere Chancen.
lernpartner|Ich suche einen Lernpartner für Deutsch.|Mit meinem Lernpartner übe ich jeden Abend.
ueben|Du musst mehr sprechen üben.|Gestern haben wir einen Dialog geübt.
wiederholen|Können Sie den Satz bitte wiederholen?|Vor der Prüfung wiederholen wir alles.
mehr-als|Ich lerne mehr als eine Stunde am Tag.|Das Ticket kostet mehr als fünfzig Euro.
fast-alle|Fast alle Kollegen kommen mit dem Bus.|Ich habe fast alle Wörter verstanden.
ein-viertel|Ein Viertel der Plätze ist noch frei.|Nur ein Viertel der Gruppe war gestern da.
jeder-zehnte|Jeder Zehnte hat noch keine Antwort bekommen.|Fast jeder Zehnte spricht drei Sprachen.
taetigkeit|Welche Tätigkeiten gehören zu dieser Stelle?|Meine letzte Tätigkeit war im Verkauf.
werdegang|Mein beruflicher Werdegang begann in Bangladesch.|Ihr Werdegang ist wirklich interessant.
auszubildende|Die Firma sucht drei neue Auszubildende.|Der neue Auszubildende ist sehr motiviert.
haare-schneiden|Ich lasse mir morgen die Haare schneiden.|Wer hat dir die Haare geschnitten?
faerben|Meine Schwester färbt ihre Haare rot.|Er hat sich den Bart gefärbt.
schminken|Sie schminkt sich nur am Wochenende.|Zum Fest schminken wir die Kinder.
peruecke|Der Schauspieler trägt eine graue Perücke.|Die Perücke sieht wie echtes Haar aus.
weiterbildung|Die Weiterbildung dauert sechs Monate.|Mein Chef bezahlt mir eine Weiterbildung.
kreativ|Du hast wirklich kreative Ideen!|Beim Kochen bin ich gern kreativ.
jobben|Früher habe ich in einem Café gejobbt.|Sie jobbt am Wochenende im Supermarkt.
beruf-ausueben|Welchen Beruf üben Sie im Moment aus?|Sie möchte ihren Beruf auch in Deutschland ausüben.
meisterpruefung|Mein Bruder macht im Sommer die Meisterprüfung.|Die Meisterprüfung ist ziemlich schwer.
sich-qualifizieren|Sie hat sich im Kurs für die Pflege qualifiziert.|Wer sich qualifiziert, verdient oft mehr.
sinnvoll|Es ist sinnvoll, jeden Tag ein bisschen zu lernen.|Das ist eine sinnvolle Idee.
beratungsstelle|Die Beratungsstelle ist montags geöffnet.|Ich habe einen Termin bei der Beratungsstelle.
ansprechpartner|Ihr Ansprechpartner ist Herr Brandt.|Bei Problemen habe ich immer einen Ansprechpartner.
zustaendig|Wer ist hier für die Anmeldung zuständig?|Ich bin für den Einkauf zuständig.
beraterin|Meine Beraterin heißt Frau Weber.|Die Beraterin hat mir einen Kurs empfohlen.
finanzielle-unterstuetzung|Für den Kurs bekomme ich finanzielle Unterstützung.|Ohne finanzielle Unterstützung ist die Ausbildung zu teuer.
pflicht|In dieser Firma ist ein Helm Pflicht.|Zu meinen Pflichten gehört auch das Aufräumen.
verwaltung-arbeiten|Ich möchte gern in der Verwaltung arbeiten.|Er hat zehn Jahre in der Verwaltung gearbeitet.
notwendig|Es ist notwendig, pünktlich zu sein.|Haben Sie alle notwendigen Unterlagen dabei?
erfragen|Ich habe die Öffnungszeiten telefonisch erfragt.|Den Preis müssen Sie direkt im Geschäft erfragen.
staerke|Geduld ist meine größte Stärke.|Im Gespräch fragt man oft nach den Stärken.
schwaeche|Meine Schwäche ist, dass ich ungeduldig bin.|Über Schwächen spricht man nicht gern.
lernbereit|Ich bin motiviert und lernbereit.|Wir suchen lernbereite Mitarbeiter.
zuverlaessig|Unsere Kollegin ist pünktlich und zuverlässig.|Die Firma braucht zuverlässige Fahrer.
teamfaehig|Ich bin teamfähig und arbeite gern mit anderen.|Für diese Stelle suchen wir teamfähige Leute.
belastbar|In der Pflege muss man belastbar sein.|Er ist ruhig, freundlich und belastbar.
eigeninitiativ|Eigeninitiative Mitarbeiter haben oft gute Ideen.|Sie arbeitet selbstständig und eigeninitiativ.
hilfsbereit|Meine Nachbarn sind sehr hilfsbereit.|Danke, du bist wirklich ein hilfsbereiter Mensch!
verantwortungsbewusst|Eltern müssen verantwortungsbewusst sein.|Wir suchen eine verantwortungsbewusste Person.
eigenschaft|Welche Eigenschaften sind in Ihrem Beruf wichtig?|Pünktlichkeit ist eine gute Eigenschaft.
organisiert|Gut organisierte Menschen haben weniger Stress.|Ich bin im Beruf sehr organisiert.
selbstbewusst|Unsere Tochter ist ein selbstbewusstes Kind.|Durch die Arbeit bin ich selbstbewusster geworden.
tolerant|Meine Eltern waren immer sehr tolerant.|Tolerante Menschen hören anderen zu.
kontaktfreudig|Im Verkauf braucht man kontaktfreudige Mitarbeiter.|Ich bin kontaktfreudig und rede gern mit Kunden.
schuechtern|Mein Sohn ist bei fremden Leuten schüchtern.|Sie war früher ein schüchternes Mädchen.
flexibel|Ich kann flexibel arbeiten, auch am Wochenende.|Meine Chefin ist bei den Arbeitszeiten flexibel.
geduldig|Meine Lehrerin ist sehr geduldig mit uns.|Bitte bleiben Sie geduldig, es dauert noch etwas.
praktikum|Ich mache im März ein Praktikum im Krankenhaus.|Nach dem Praktikum bekam sie eine feste Stelle.
fortbildung|Nächste Woche besuche ich eine Fortbildung.|In der Fortbildung lernen wir ein neues Programm.
umschulung|Mein Kollege macht eine Umschulung zum Elektriker.|Die Umschulung dauert zwei Jahre.
wunschberuf|Als Kind war Pilot mein Wunschberuf.|Endlich arbeite ich in meinem Wunschberuf.
zugangsvoraussetzungen|Die Zugangsvoraussetzungen stehen auf der Internetseite.|Leider erfülle ich die Zugangsvoraussetzungen noch nicht.
schichtdienst|Der Schichtdienst ist für Familien oft schwierig.|Im Schichtdienst arbeitet man auch nachts.
berufspraktikum|Alle Schüler machen in der neunten Klasse ein Berufspraktikum.|Im Berufspraktikum habe ich viel gelernt.
duale-ausbildung|Eine duale Ausbildung dauert oft drei Jahre.|Während der dualen Ausbildung verdient man Geld.
fachschule|Er besucht abends eine Fachschule.|Die Fachschule für Technik ist in Essen.
staatliche-ausbildung|Sie macht eine staatliche Ausbildung zur Erzieherin.|Für die staatliche Ausbildung braucht man einen Schulabschluss.
erlernen|Eine neue Sprache zu erlernen braucht Zeit.|Sie erlernt gerade den Beruf der Köchin.
theoretisch|Die theoretische Prüfung war leichter als die praktische.|Theoretisch weiß ich, wie es geht.
anerkennung|Ich warte seit März auf die Anerkennung.|Für die Anerkennung braucht man viele Dokumente.
berufsabschluss|Haben Sie schon einen Berufsabschluss?|Ihr Berufsabschluss gilt auch in Deutschland.
antrag|Ich muss den Antrag noch unterschreiben.|Wo kann ich den Antrag abgeben?
beantragen|Ich habe gestern Kindergeld beantragt.|Einen neuen Ausweis beantragt man im Bürgerbüro.
unterlagen|Ihre Unterlagen sind leider nicht vollständig.|Ich habe die Unterlagen in eine Mappe gelegt.
zeugnis|Mein Zeugnis ist auf Englisch.|Haben Sie Ihre Zeugnisse schon übersetzen lassen?
anerkennen-lassen|Ich muss meinen Berufsabschluss noch anerkennen lassen.|Sie hat ihren Berufsabschluss anerkennen lassen.
zulassung|Der Arzt wartet auf seine Zulassung.|Für dieses Studium braucht man eine Zulassung.
einreichen|Ich habe meine Zeugnisse schon eingereicht.|Wo kann ich die Unterlagen einreichen?
gleichwertig|Die beiden Zeugnisse sind gleichwertig.|Leider ist mein Diplom nicht gleichwertig.
offiziell|Die offizielle Antwort kommt nächste Woche.|Ist das eine offizielle Übersetzung?
pruefen|Bitte prüfen Sie Ihre Adresse.|Wir haben Ihren Antrag geprüft.
abschliessen|Er hat seine Ausbildung letztes Jahr abgeschlossen.|Ich möchte den Kurs vor dem Sommer abschließen.
wechseln|Sie hat im Januar die Abteilung gewechselt.|Mein Sohn wechselt nach den Ferien die Schule.
verbringen|Wir verbringen das Wochenende bei meinen Eltern.|Wie viel Zeit verbringst du am Computer?
erfolgreich|Sein Geschäft ist sehr erfolgreich.|Das war ein erfolgreicher Tag für uns.
zunaechst|Zunächst möchte ich mich kurz vorstellen.|Ich wohnte zunächst bei einem Freund.
entscheidung|Diese Entscheidung ist nicht leicht.|Haben Sie schon eine Entscheidung getroffen?
sich-erholen|Am Wochenende erhole ich mich beim Spazierengehen.|Nach der Krankheit hat er sich schnell erholt.
fachkraft|Als Fachkraft findet man leicht eine Stelle.|Das Krankenhaus sucht Fachkräfte aus dem Ausland.
berufsfeld|Welches Berufsfeld interessiert Sie?|Im Berufsfeld Gesundheit gibt es viele Stellen.
gefragt|Gute Pflegekräfte sind überall gefragt.|Koch ist heute ein gefragter Beruf.
vollzeit|Meine Frau arbeitet wieder in Vollzeit.|Vollzeit bedeutet meistens 40 Stunden pro Woche.
teilzeit|Ich möchte gern in Teilzeit arbeiten.|Teilzeit passt besser zu meiner Familie.
verantwortung|Wer übernimmt die Verantwortung für das Projekt?|Ein Busfahrer hat eine große Verantwortung.
umgang|Sie hat viel Erfahrung im Umgang mit Kunden.|Ein freundlicher Umgang mit Kunden ist wichtig.
handwerker|Gute Handwerker sind schwer zu finden.|Wir haben den Handwerker schon zweimal angerufen.
mint-beruf|Viele Firmen suchen Leute für MINT-Berufe.|Ein MINT-Beruf hat gute Chancen für die Zukunft.
fachleute|Fragen Sie lieber die Fachleute.|Auf der Messe treffen sich Fachleute aus ganz Europa.
abwechslungsreich|Ich suche eine abwechslungsreiche Tätigkeit.|Der Kurs war lustig und abwechslungsreich.
anspruchsvoll|Sie hat einen anspruchsvollen Beruf.|Die Prüfung war ziemlich anspruchsvoll.
stellengesuch|In meinem Stellengesuch nenne ich meine Stärken.|Auf ihr Stellengesuch haben drei Firmen geantwortet.
spezialisierung|Welche Spezialisierung haben Sie im Studium gewählt?|Mit einer Spezialisierung verdient man oft mehr.
arbeitsablauf|Der neue Arbeitsablauf spart viel Zeit.|Am ersten Tag erklärt man mir den Arbeitsablauf.
fachwortschatz|Für die Prüfung lerne ich den Fachwortschatz.|Der Fachwortschatz in der Medizin ist schwer.
qualifikation|Seine Qualifikation passt genau zu der Stelle.|Mit dieser Qualifikation finden Sie sicher Arbeit.
fachdeutsch|Fachdeutsch ist schwerer als Alltagsdeutsch.|Die Firma bietet einen Kurs für Fachdeutsch an.
ueberzeugen|Ihre Bewerbung hat uns überzeugt.|Ich muss meinen Chef noch von der Idee überzeugen.
einhalten|Bitte halten Sie die Regeln ein.|Die Firma hat den Termin leider nicht eingehalten.
motivation|Ohne Motivation lernt man nicht gut.|Woher nimmst du so viel Motivation?
besitzen|Mein Onkel besitzt ein kleines Restaurant.|Wir besitzen kein Auto.
dringend|Ich brauche dringend einen Termin beim Arzt.|Das ist ein dringender Brief.
lehrgang|Ich nehme an einem Lehrgang für Erste Hilfe teil.|Nach dem Lehrgang bekommt man ein Zertifikat.
vorkenntnisse|Der Kurs ist auch ohne Vorkenntnisse möglich.|Welche Vorkenntnisse haben Sie am Computer?
foerderung|Haben Sie schon eine Förderung beantragt?|Ohne Förderung kann ich den Kurs nicht bezahlen.
bewerbungstraining|Das Bewerbungstraining hat mir sehr geholfen.|Morgen beginnt mein Bewerbungstraining.
neu-orientieren|Nach zehn Jahren möchte sie sich neu orientieren.|Viele Menschen orientieren sich mit 40 neu.
sich-erkundigen|Hast du dich nach dem Preis erkundigt?|Sie erkundigt sich bei der Schule nach einem Platz.
sich-anmelden|Hast du dich schon angemeldet?|Man kann sich online für die Prüfung anmelden.
vermittler|Mein Vermittler ruft mich morgen an.|Ich habe mit dem Vermittler über meine Wünsche gesprochen.
anbieter|Dieser Anbieter ist günstiger als die anderen.|Welcher Anbieter hat noch freie Plätze?
sich-lohnen|Der Weg hat sich wirklich gelohnt.|Lohnt sich die lange Fahrt?
ausprobieren|Ich habe gestern ein neues Rezept ausprobiert.|Probieren Sie das Programm einfach aus!
seminar|Das Seminar findet online statt.|Im Seminar haben wir viel diskutiert.
nachweis|Als Nachweis reicht eine Kopie.|Für die Anmeldung brauche ich einen Nachweis.
berechtigung|Ohne Berechtigung dürfen Sie hier nicht hinein.|Das Amt hat mir eine Berechtigung geschickt.
vorbeikommen|Können Sie morgen persönlich vorbeikommen?|Er ist gestern persönlich vorbeigekommen.
behoerde|Bei welcher Behörde muss ich mich melden?|Viele Behörden haben am Freitag geschlossen.
bestaetigen|Die Firma hat meine Anmeldung bestätigt.|Bitte bestätigen Sie den Empfang der E-Mail.
spaetestens|Wir müssen spätestens um acht Uhr losfahren.|Bitte antworten Sie bis spätestens Freitag.
anfrage|Wir haben Ihre Anfrage erhalten.|Ich schicke heute eine Anfrage an die Schule.
inklusive|Das Zimmer kostet 80 Euro inklusive Frühstück.|Der Preis ist inklusive Steuer.
schriftlich|Ich brauche eine schriftliche Antwort.|Die schriftliche Prüfung ist am Dienstag.
beglaubigung|Die Beglaubigung kostet zehn Euro.|Wo bekomme ich eine Beglaubigung?
beglaubigte-kopie|Das Amt möchte eine beglaubigte Kopie sehen.|Bitte schicken Sie zwei beglaubigte Kopien.
uebersetzungsbuero|Ich suche ein gutes Übersetzungsbüro in Dortmund.|Im Übersetzungsbüro arbeiten vier Personen.
berufliche-anerkennung|Die berufliche Anerkennung dauert oft mehrere Monate.|Ohne berufliche Anerkennung darf er nicht als Arzt arbeiten.
uebersetzung|Die Übersetzung ist morgen fertig.|In der Übersetzung ist ein kleiner Fehler.
original|Ist das eine Kopie oder das Original?|Behalten Sie das Original bitte zu Hause.
abhaengig|Kinder sind von ihren Eltern abhängig.|Die Arbeitszeit ist abhängig vom Wetter.
gesetzlich|Der erste Mai ist ein gesetzlicher Feiertag.|Das ist gesetzlich verboten.
reglementiert|In reglementierten Berufen braucht man eine Zulassung.|Der Beruf der Lehrerin ist reglementiert.
gruenden|Mein Freund hat eine Firma gegründet.|Wir gründen im Herbst einen Verein.
selbststaendig|Sie hat sich letztes Jahr selbstständig gemacht.|Ich möchte mich als Friseur selbstständig machen.
einzelunternehmer|Ein Einzelunternehmer trägt das ganze Risiko.|Mein Nachbar ist Einzelunternehmer und repariert Fahrräder.
geschaeftspartner|Mein Geschäftspartner kümmert sich um die Finanzen.|Wir treffen heute einen Geschäftspartner aus Wien.
freiberuflich|Als Übersetzerin arbeitet sie freiberuflich.|Freiberufliche Journalisten schreiben für viele Zeitungen.
unternehmen-gruenden|Er träumt davon, ein Unternehmen zu gründen.|In Berlin gründen viele junge Leute ein Unternehmen.
gut-anlaufen|Der Verkauf läuft bisher sehr gut an.|Das Projekt ist leider nicht gut angelaufen.
freiberufliche-taetigkeit|Eine freiberufliche Tätigkeit muss man beim Finanzamt melden.|Er lebt von seiner freiberuflichen Tätigkeit.
eroeffnung|Die Eröffnung ist am ersten März.|Wir laden Sie herzlich zur Eröffnung ein.
steuern|In Deutschland zahlt man viele Steuern.|Mit unseren Steuern bezahlt der Staat die Schulen.
selbststaendigkeit|Die Selbstständigkeit bringt viel Arbeit und Freiheit.|Vor der Selbstständigkeit war sie Angestellte.
auftrag|Dieser Auftrag muss bis Freitag fertig sein.|Im Moment haben wir genug Aufträge.
honorar|Das Honorar kommt am Ende des Monats.|Über das Honorar sprechen wir morgen.
stellenanzeige|Die Stellenanzeige steht in der Zeitung.|In der Stellenanzeige steht nichts über das Gehalt.
anforderung|Die Anforderungen an den Beruf sind hoch.|Welche Anforderungen stehen in der Anzeige?
sich-bewerben|Ich habe mich um einen Ausbildungsplatz beworben.|Sie bewirbt sich bei einer großen Firma.
sich-wenden|Mit Fragen können Sie sich an mich wenden.|Er hat sich an die Beratungsstelle gewandt.
sich-beziehen|Meine Frage bezieht sich auf den Vertrag.|Der Brief bezieht sich auf unser Gespräch.
arbeitssuchende|Die Beratung für Arbeitssuchende ist kostenlos.|Arbeitssuchende müssen sich beim Amt melden.
mittelstaendisches-unternehmen|Er arbeitet bei einem mittelständischen Unternehmen.|Viele mittelständische Unternehmen suchen Auszubildende.
nach-stand-fragen|Ich möchte nach dem aktuellen Stand meiner Bewerbung fragen.|Sie hat gestern nach dem aktuellen Stand gefragt.
ausgeschriebene-stelle|Ist die ausgeschriebene Stelle noch frei?|Er bewirbt sich um die ausgeschriebene Stelle.
befristet|Ich habe nur einen befristeten Vertrag.|Die Stelle ist leider befristet.
vorhanden|In der Wohnung ist eine Küche vorhanden.|Computerkenntnisse sollten vorhanden sein.
lebenslauf|Bitte schicken Sie uns Ihren Lebenslauf.|Im Lebenslauf darf kein Fehler sein.
anschreiben|Im Anschreiben erkläre ich meine Motivation.|Jedes Anschreiben muss zur Firma passen.
ehrenamt|Mein Ehrenamt im Verein macht mir Freude.|Viele Menschen haben ein Ehrenamt.
schulbildung|Eine gute Schulbildung ist wichtig.|Meine Schulbildung habe ich in Bangladesch abgeschlossen.
besondere-kenntnisse|Für diese Arbeit braucht man keine besonderen Kenntnisse.|Ihre besonderen Kenntnisse stehen im Lebenslauf.
berufliche-station|Erzählen Sie von Ihren beruflichen Stationen.|Jede berufliche Station war für mich wichtig.
persoenliche-daten|Die persönlichen Daten stehen ganz oben im Lebenslauf.|Geben Sie Ihre persönlichen Daten nicht weiter.
verhandlungssicher|Für diese Stelle braucht man verhandlungssicheres Deutsch.|Mein Kollege kann verhandlungssicher Spanisch.
bewerbungsschreiben-verfassen|Im Kurs lernen wir, ein Bewerbungsschreiben zu verfassen.|Sie hat ein gutes Bewerbungsschreiben verfasst.
zur-verfuegung-stehen|Der Trainer steht nach dem Kurs für Fragen zur Verfügung.|Bis 18 Uhr stehen wir für Fragen zur Verfügung.
entsprechen|Das Gehalt entspricht meinen Erwartungen.|Die Wohnung entsprach nicht den Fotos.
anrede|Nach der Anrede schreibt man ein Komma.|Die Anrede „Hallo“ passt nicht zu einer Bewerbung.
vorstellungsgespraech|Das Vorstellungsgespräch dauerte eine Stunde.|Vor dem Vorstellungsgespräch informiere ich mich über die Firma.
gehaltsvorstellung|Im Anschreiben nenne ich meine Gehaltsvorstellung.|Ihre Gehaltsvorstellung ist leider zu hoch.
herausforderung|Ich suche eine neue berufliche Herausforderung.|Die deutsche Grammatik ist eine Herausforderung.
eine-stelle-antreten|Wann können Sie die Stelle antreten?|Sie hat im Mai eine neue Stelle angetreten.
eindruck-machen|Ich möchte bei der Chefin einen guten Eindruck machen.|Der Bewerber hat einen sehr guten Eindruck gemacht.
situation-meistern|Wie haben Sie eine schwierige Situation gemeistert?|Mit Geduld kann man jede schwierige Situation meistern.
stand-der-dinge|Ich möchte mich nach dem Stand der Dinge erkundigen.|Er ruft an und erkundigt sich nach dem Stand der Dinge.
sich-entscheiden|Wir müssen uns bald für einen Bewerber entscheiden.|Warum haben Sie sich für diesen Bewerber entschieden?
aufgeregt|Die Kinder sind vor dem Fest ganz aufgeregt.|Mit aufgeregter Stimme erzählte sie von der Zusage.
einbringen|Alle können ihre Ideen einbringen.|Sie bringt viel Erfahrung in das Projekt ein.
zusage|Über die Zusage habe ich mich sehr gefreut.|Die Firma hat mir eine Zusage geschickt.
absage|Nach der Absage habe ich weiter gesucht.|Eine Absage ist kein Grund aufzugeben.
klappen|Der Termin am Montag klappt leider nicht.|Beim zweiten Mal hat alles geklappt.
auswaehlen|Bitte wählen Sie eine Antwort aus.|Ich habe ein Geschenk für sie ausgewählt.
daumen-druecken|Wir drücken euch allen die Daumen!|Meine Familie hat mir die Daumen gedrückt.
enttaeuscht|Ich bin von dem Ergebnis enttäuscht.|Die enttäuschten Kunden wollten ihr Geld zurück.
beileid|Herzliches Beileid zum Tod Ihrer Mutter.|Die Kollegen haben ihm ihr Beileid ausgesprochen.
besserung|Gute Besserung und bis bald!|Der Arzt hofft auf eine schnelle Besserung.
arbeitsvertrag|Im Arbeitsvertrag steht die Arbeitszeit.|Lesen Sie den Arbeitsvertrag genau.
probezeit|Nach der Probezeit bekam ich einen festen Vertrag.|In der Probezeit kann man schneller kündigen.
kuendigungsfrist|Bitte beachten Sie die Kündigungsfrist.|Wie lang ist die Kündigungsfrist in Ihrem Vertrag?
ueberstunde|Diese Woche habe ich fünf Überstunden gemacht.|Ich möchte nicht jeden Tag Überstunden machen.
krankschreibung|Der Arzt hat mir eine Krankschreibung gegeben.|Die Krankschreibung gilt bis Freitag.
gehalt|Mit meinem Gehalt bin ich zufrieden.|Sie möchte über ihr Gehalt sprechen.
verschwiegenheitspflicht|Ärzte haben eine Verschwiegenheitspflicht.|Die Verschwiegenheitspflicht steht auch in meinem Vertrag.
arbeitsverhaeltnis|Das Arbeitsverhältnis endet im Dezember.|Wir wünschen uns ein langes Arbeitsverhältnis.
betriebsgeheimnis|Über Betriebsgeheimnisse darf man nicht sprechen.|Er hat ein Betriebsgeheimnis verraten.
lohnfortzahlung|Wie lange bekommt man Lohnfortzahlung?|Die Lohnfortzahlung ist gesetzlich geregelt.
verdienst|Der Verdienst ist in dieser Branche gut.|Von ihrem Verdienst lebt die ganze Familie.
verguetung|Wie hoch ist die Vergütung pro Stunde?|Die Vergütung steht im Arbeitsvertrag.
anspruch|Habe ich Anspruch auf Kindergeld?|Sie hat keinen Anspruch auf eine Förderung.
kuendigen|Ich möchte meinen Handyvertrag kündigen.|Wenn Sie kündigen wollen, schreiben Sie einen Brief.
attest|Der Arzt schreibt mir ein Attest.|Bitte geben Sie das Attest im Büro ab.
erkrankung|Die Erkrankung dauerte zwei Wochen.|Bei einer Erkrankung müssen Sie sofort anrufen.
vertretung|Wer übernimmt morgen Ihre Vertretung?|Wir suchen eine Vertretung für den Sommer.
sorgfaeltig|Sie arbeitet immer sehr sorgfältig.|Diese Aufgabe braucht sorgfältige Mitarbeiter.
sich-einarbeiten|Der neue Kollege hat sich schnell eingearbeitet.|Ich muss mich noch in das Programm einarbeiten.
vereinbaren|Können wir einen neuen Termin vereinbaren?|Wir vereinbaren das Gehalt im Gespräch.
duzen|Wollen wir uns duzen?|Meinen Chef duze ich nicht.
mitarbeiter|Unsere Mitarbeiter bekommen 30 Tage Urlaub.|Ein Mitarbeiter hilft Ihnen gern weiter.
`;

export const b2Sentences = new Map(
  rows
    .trim()
    .split('\n')
    .map((row) => {
      const [id, ...sentences] = row.split('|');
      return [id, sentences] as const;
    }),
);
