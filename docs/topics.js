import {cleanText,randomFrom,shuffle} from './engine.js'
import {sheetMatch,worksheets} from './rounds.js'

// A clip can bridge hand calculation, the same method in Mathematica and
// an application. Nearby entries give preference to closely related skills.
export const clusters=[
 ['Doppelwinkel Additionstheorem Sinusgleichung Kosinus Substitution trigonometrische Gleichung','doppelwinkel sinus arcsin cosnull intervall'],
 ['Union DeleteDuplicates verschiedene Lösungen Vielfachheit Solve Lösungen zählen','einmal regel vielfach scheinloesung'],
 ['periodischer Dualbruch Binärsystem Rest Verdoppeln Nachkommastellen Zweiersystem RealDigits','restzyklus binaer pistelle genau'],
 ['Drehmoment Achse Achsenmoment Hebelarm Projektion Skalarprodukt','achsmoment moment projektion kreuz skalar'],
 ['Hauptwinkel Hauptintervall Argument dritte Wurzel Einheit Einheitskreis komplex','hauptwinkel wurzeln polar quotientpolar'],
 ['Umsatz Nachfrage Preis Maximum Maximize Optimierung Randwerte Preisgrenze Mathematica','preisgrenze randtest erloes extrem'],
 ['Sitzordnung Kreis Permutation Rundtisch Anordnungen Fakultät Rotation Drehung','rundtisch sitzplan pascal'],
 ['Part Mathematica Spalten Zeilen einzelne Elemente wählen Listenzugriff Index All','teile produkt skalar transpose pistelle'],
 ['Scheinlösung Wurzelgleichung Quadrieren Probe Lösungen auswählen Select Kandidaten Vorzeichen','scheinloesung annehmen regel gleichheit'],
 ['Taylorpolynom Logarithmus Entwicklungspunkt Entwicklung Näherung um eins Linearisierung','entwicklung taylor reihe tangente'],
 ['Phasenwinkel Additionstheorem Sinus Kosinus Schwingung Amplitude Zeigerdarstellung','zeiger amplitude phase polar wellenbild'],
 ['Spiegel Reflexion Lichtstrahl Einfall Lot Normalanteil Ausfallswinkel Vektor','strahl spiegelebene projektion schatten'],
 ['Impedanz komplexer Widerstand Parallelschaltung Realteil Imaginärteil Konjugation','impedanz konjugiert reellimag quotientpolar'],
 ['Raumdiagonalen Würfel Schnittwinkel stumpf spitz Ergänzungswinkel Skalarprodukt','wuerfelwinkel winkel gradmass skalar'],
 ['Drei Punkte Ebenengleichung Koordinatenform Normale Kanten Kreuzprodukt','dreipunkte kreuz ebene schatten'],
 ['Wurzel ableiten Definition der Ableitung h Methode Differenzenquotient rationalisieren erweitern','wurzelh tangente kette grenzwert annehmen'],
 ['Wahrheitstabelle Implikation Umkehrschluss Kontraposition Equivalent TautologyQ Logik','logiktest dnf demorgan gleichheit'],
 ['Winkel VectorAngle Degree Gradmaß Bogenmaß Radiant Grad Umrechnung','gradmass winkel sinus arcsin'],
 ['Betrag Annahmen Wurzel Quadrat vereinfachen Vorzeichen FullSimplify Assumptions Abs','annehmen betrag umkehrung vorzeichen'],
 ['FunctionRange Definitionsbereich Wertemenge Wertebereich Bild Asymptote','wertemenge zielmenge umkehrung asymptote polstelle'],
 ['Messreihe Geschwindigkeit Durchschnitt Liste Differenzen Zeitabschnitt Differences','messfolge wegzeit tempo interpolation spline'],
 ['Imaginärteil Realteil ComplexExpand ReIm Kartesische Form komplexe Zahl quadrieren','reellimag konjugiert quotientpolar potenz'],
 ['Tempo senkrechter Abstand Wand Normalgeschwindigkeit Normalenvektor Treffzeit Flugbahn','normalweg projektion ebene gerade kompass'],
 ['Lotfuß Spiegelpunkt Raum Spiegelung Ebene Mittelpunkt Hessesche Normalform','spiegelebene spiegel ebene schatten'],
 ['Polynomdivision Rest ganzrationaler Anteil PolynomialQuotientRemainder Polynom Nullstelle','bruchrest faktor asymptote polstelle'],
 ['Streng monoton steigend Plateau waagerechte Tangente Ableitung Injektivität','monoton zielmenge tangente wende extrem'],
 ['Kubisch raumzentriert krz kfz Elementarzelle Zählen Packungsdichte Gitter','innen gitter packung dichte'],
 ['Atom Kugelmodell Flächendiagonale Radius Volumen Packungsfaktor Kristall','packung innen gitter dichte'],
 ['Versetzungslinie Liniendefekt Stufenversetzung Gleiten plastische Verformung Halbebene Kristall','versetzung defekt koerner bleibend'],
 ['Querkontraktion Querdehnung Längsdehnung Poisson Breitenänderung Dehnungszahl','quer dehnung elastisch stab'],
 ['Zugfestigkeit Höchstkraft Bruchkraft Spannungs-Dehnungs-Diagramm Zugversuch','zugmaximum spannung bleibend dehnung elastisch'],
 ['Flächenschwerpunkt T-Profil Rechteck Teilflächen Symmetrie','profil schwerpunkt steiner streckenlast'],
 ['Parallelachsen Flächenträgheitsmoment Schwerpunktachse Satz von Steiner','steiner profil biegung schwerpunkt'],
 ['Biegespannung Biegung Neutrale Faser Biegemoment Druck Zug Querschnitt','biegung spannung balken steiner balkenopt'],
 ['Torsion elastisch Vollwelle Schubspannung polares Flächenträgheitsmoment Drehmoment','torsion welle moment spannung'],
 ['Federkraft Anfangsspalt Kraft-Weg-Diagramm Druckfeder zwei Federn','spaltfeder feder federreihe fallform'],
 ['Technische Mechanik Grundlagen Kinematik Kinetik Statik Kraft Beschleunigung','disziplin wegzeit kraefte beschleunigung freischnitt'],
 ['Seilspannung ideal Umlenkrolle Lagerkraft Seilkraft Vektoraddition','umlenken kraefte rolle freischnitt'],
 ['Kräftepaar Hebelarm Moment Drehsinn Gleichgewicht','paar moment hebel kreuz'],
 ['Statik statische Bestimmtheit Einspannung Lager Loslager Festlager Freiheitsgrade','lager freischnitt balken streckenlast'],
 ['Gelenkkraft Gegenkraft Freikörperbild Freischneiden Systemgrenze','gelenk freischnitt fachwerk kraefte'],
 ['Weg-Zeit-Diagramm Kinematik Ort Bewegung Knick Geschwindigkeit als Steigung','wegzeit tempo beschleunigung tangente fallform'],
 ['Kosten Abzweig Leitung Stamm Verzweigung Wurzel Optimierung Minimum','ast spiegelweg extrem kette randtest'],
 ['Kanal Querschnitt Optimierung Winkel Maximum Dreieck Sinus Kosinus','kanal balkenopt extrem produktregel randtest'],
 ['Spiegeln Weg kürzeste Verbindung Geraden Optimierung','spiegelweg spiegel ast projektion extrem'],
 ['Messpunkte Interpolationspolynom InterpolatingPolynomial Expand Zwischenwerte Spline','randwelle interpolation spline symmetrie'],
 ['Nullstellen Polynomdivision Polynom Faktorisierung Linearfaktor quadratische Ergänzung Diskriminante','faktor diskriminante vielfach polstelle asymptote'],
 ['Gleichung lösen Einheitskreis Spiegelung Kosinus arccos Bogenmaß','cosnull intervall arcsin sinus wellenbild'],
 ['Additionstheorem Hyperbelkosinus Hyperbelsinus Mathematica TrigToExp FullSimplify Exponentialform','cosh tanh zeitpunkt exponent'],
 ['Sättigung begrenztes Wachstum logistische Funktion Wendepunkt maximale Steigung','saettigung wende quotient exponent extrem'],
 ['Produktzeichen Laufindex multiplizieren kürzen Teleskopprodukt Product','produktzeichen summe pascal produkt'],
 ['Formeln umformen umstellen Bruchgleichung nach einer Variable auflösen','umstellen gleichheit logarithmus exponent'],
 ['Himmelsrichtung Osten Norden Strecke Punkt Weg Betrag Vektor','kompass linearkombi tempo projektion'],
 ['Strahl Licht Gerade Ebene Schattenwurf Schattenlänge Schnittpunkt Boden','schatten gerade ebene punktlinie spiegel'],
 ['Kofaktor Kofaktoren Laplace Unterdeterminanten Minor Determinante','kofaktor sarrus determinante jordan inverse'],
 ['Vektorrechnung Dot Times Cross Stern Skalarprodukt Kreuzprodukt Vektorprodukt Mathematica','skalar kreuz projektion winkel spat'],
 ['Gauß Jordan Eliminationsverfahren Matrix Inverse Einheitsmatrix RowReduce','jordan inverse gauss determinante linsolve'],
 ['Umkehrbarkeit Injektiv Surjektiv Bijektiv Bildmenge Wertemenge Zielmenge Monotonie','zielmenge umkehrung verkettung exponent'],
 ['Schwingung Kreisfrequenz Nullphasenwinkel Kosinus Mittellinie Schaubild','wellenbild periode sinspitze sinus phase amplitude'],
 ['Schnittpunkt Nullstelle Eindeutigkeit FindRoot Startwert Zwischenwertsatz numerisch','fixpunkt newton intervall randtest gleichheit'],
 ['Schiefe Ebene Normalkraft Hangabtriebskraft Gewichtskraft Neigung','rampe kraefte reibung projektion freischnitt'],
 ['Federn Ersatzsteifigkeit Serienschaltung Reihenschaltung parallel Hooke Weg','federreihe feder stab elastisch'],
 ['Balken Gleichlast Streckenlast Linienlast Moment Lagerkraft Schwerpunkt','streckenlast balken freischnitt schwerpunkt moment'],
 ['Druckübersetzung hydraulische Presse Kolben Volumen Arbeit Kraft','hydraulik druck rolle hebel'],
 ['Thermodynamik Druck Ideales Gas Volumen Isotherme Boyle Mariotte','gas waerme druck viertakt'],
 ['Fallzeit Umkehrfunktion ArcCosh Tangens Hyperbolicus Beschleunigung Fallmodell','fallzeit tanh zeitpunkt tempowechsel beschleunigung'],
 ['Kurvendiskussion globales Maximum Minimum Randwerte Intervall Mathematica Table Solve','randtest extrem intervall ableitung wende'],
 ['Determinante Regel von Sarrus Matrix Diagonalen invertierbar','sarrus determinante spat inverse'],
 ['Bruchungleichung rationale Funktion Definitionsbereich Vorzeichentabelle Lücke Nullstelle','vorzeichen polstelle ungleichung asymptote grenzwert'],
 ['Masse und Volumen Werkstoffkunde Materialkennwerte Dichte','dichte verbund schwerpunkt'],
 ['Metall Gefüge Kristall Orientierung Korngrenze Gitterfehler','koerner gitter defekt hebelregel'],
 ['Zugversuch Entlastung elastische plastische Verformung bleibende Dehnung','bleibend dehnung elastisch spannung'],
 ['Steifigkeit Mischungsregel Fasern Werkstoff Verbund Faserverbund E-Modul','verbund elastisch stab feder dehnung'],
 ['Vektoren Linearkombination Norm Länge Richtung Betrag','linearkombi kraefte projektion winkel'],
 ['Komplexe Division Argument Betrag Polarform Drehung Exponentialform','quotientpolar konjugiert drehung polar potenz'],
 ['Sinusschwingung Amplitude Phasenverschiebung Hochpunkt Tiefpunkt Periode','sinspitze sinus periode phase amplitude'],
 ['Mathematica Solve ReplaceAll Ersetzungsregel Schrägstrich Punkt Liste','regel gleichheit ungleichung funktion linsolve'],
 ['Produktregel Stammfunktion partielle Integration Exponentialfunktion','partiell produktregel stamm substitution'],
 ['Numerische Integration Trapezregel Näherung bestimmtes Integral','trapez integral stamm taylor'],
 ['Vektorfeld Divergenz Vektoranalysis partielle Ableitung','feld gradient projektion'],
 ['Integralrechnung Fläche Dreieck Doppelintegral Integrationsgrenzen','doppelintegral integral stamm trapez'],
 ['Graphentheorie Operations Research kürzester Pfad Dijkstra Optimierung Wege','plan ecke'],
 ['Wärmelehre Thermodynamik Wärmetauscher Wärmekapazität Temperaturdifferenz Kelvin','waerme gegenstrom viertakt'],
 ['Getriebe Drehzahl Zwischenwelle Antrieb Zähnezahl Übersetzung','uebersetzung zahnrad welle'],
 ['Fördertechnik Durchsatz Geschwindigkeit Takt Kartons Transport','band rolle tempo'],
 ['Werkzeug Vorschubgeschwindigkeit Fräsen Zähnezahl Fertigung Drehzahl','fraesen toleranz welle zahnrad'],
 ['Lineare Gleichungssysteme LGS Zeilenumformung Gauß Gauss Matrix Rang Lösbarkeit','gauss rang parameter linsolve schnitt'],
 ['Matrizen Vektoren linear unabhängig singulär Determinante Invertierbarkeit','parameter determinante inverse produkt transpose spat'],
 ['Ebenengleichung Raumgeometrie Normalvektor Lotfuß parallel Schnittpunkt Abstand','gerade ebene spiegel parallel punktlinie schnitt'],
 ['Vektorrechnung Winkel Orthogonalität Fläche Orientierung Vektorprodukt','projektion winkel kreuz spat moment'],
 ['Drehmoment Kraft Hebelgesetz Statik Gleichgewicht','hebel moment freischnitt rolle schwerpunkt'],
 ['Kraft Druck Mechanik hydrostatisch Wassersäule Energie Arbeit','druck rolle hebel feder'],
 ['Zylinder Motor Antrieb Maschinenbau Mechanik Drehzahl','viertakt zahnrad rolle'],
 ['Werkstoffkunde Metall Kristallgitter Elementarzelle','gitter defekt hebelregel'],
 ['Wurzeln Drehung Polarform Betrag Argument imaginäre Zahl Gaußsche Zahlenebene','drehung wurzeln polar konjugiert'],
 ['Trigonometrie Winkel Sinus Kosinus Cosinus Schwingung Frequenz Phasenverschiebung','sinus periode amplitude phase kette'],
 ['Kombinatorik Permutation Fakultät Anordnung Binomialkoeffizient','sitzplan pascal'],
 ['Zahlensysteme Stellenwert Nachkommastelle Ziffern Zahlenbasis','binaer pistelle'],
 ['Aussagenlogik Negation Mengenlehre Vereinigung Disjunktion Konjunktion','demorgan mengen dnf'],
 ['Gleichungen Ungleichungen Lösungsmenge Definitionsmenge Betragsfunktion','betrag ungleichung gleichheit logarithmus'],
 ['Wachstum Exponentialfunktion Logarithmen Substitution','logarithmus exponent halbwert'],
 ['Definitionsbereich Bruchfunktion gebrochen rational Asymptote Lücke Definitionslücke','polstelle grenzwert asymptote ungleichung'],
 ['Grenzwert Limit unbestimmter Ausdruck Stetigkeit Differenzenquotient','grenzwert sinlimit hopital tangente'],
 ['Differentialrechnung Differenzialrechnung Ableitung Ableitungsregel Steigung','tangente ableitung kette produktregel quotient'],
 ['Näherung Linearisierung Näherungsverfahren Nullstellensuche','taylor newton tangente'],
 ['Extremwertaufgabe Optimierung Maximum Minimum Nebenbedingung Volumen','zaun schachtel dose erloes extrem'],
 ['Kurvendiskussion Extremstelle Wendestelle Sattelpunkt Hochpunkt Tiefpunkt','extrem wende erloes ableitung'],
 ['Mathematica Syntax Wolfram Language CAS Rechenbefehle','gleichheit ableitung summe pistelle ungleichung'],
 ['Mathematica Matrix Matrixrechnung Matrixmultiplikation','produkt transpose spat linsolve inverse'],
 ['Potenzreihen Polynom Summenzeichen Index','pascal summe taylor'],
 ['Geschwindigkeit Bahnkurve Tangentialvektor Beschleunigung Pythagoras','tempo tangente winkel ableitung'],
 ['Messreihe Stützstellen Polynomfunktion InterpolatingPolynomial','interpolation taylor gerade'],
 ['Streuung Mittelwert Maßtoleranz Abweichung Präzision','toleranz mittelwert massstab'],
 ['Konstruktion Wellen Zahnrad Maßstab Toleranz Technische Zeichnung','toleranz zahnrad massstab fraesen'],
 ['Wurzel Exponentialform komplexe Potenzen','polar wurzeln drehung exponent'],
 ['Umkehrfunktion bijektiv injektiv Verkettung Hintereinanderausführung','umkehrung verkettung kette logarithmus'],
 ['Stückweise definierte Funktion Piecewise Fallunterscheidung Stetigkeit','fallform betrag umkehrung grenzwert'],
 ['Übergangsfunktion Polynom Randbedingungen knickfrei Steigung','spline interpolation tangente wende'],
 ['Grenzgeschwindigkeit Tangens hyperbolicus Luftwiderstand Kettenregel','tanh tempo kette exponent'],
 ['Kartesisches Produkt Mengenlehre Mächtigkeit Tupel','paare mengen sitzplan'],
 ['Richtungsvektor Normale windschiefe Geraden Abstände','windschief kreuz punktlinie projektion'],
 ['LGS linear abhängig unendlich viele Lösungen Parameter Pivot Steigung','frei rang parameter gauss'],
 ['Folgen Konvergenz Grenzwert epsilon','folge grenzwert sinlimit'],
 ['Polynom Linearfaktor Faktorisieren Nullstellen mehrfache Berührung','vielfach wende polstelle interpolation'],
 ['Achsensymmetrie Punktsymmetrie gerade ungerade Symmetrie','symmetrie wende umkehrung'],
 ['Einheitskreis Hauptwert Arkussinus arcsin trigonometrische Gleichung Bogenmaß','arcsin sinus umkehrung periode'],
 ['Drehung komplexe Zahl Formel von Moivre Euler Potenz','potenz polar wurzeln drehung'],
 ['Wachstum Zerfall Halbwertszeit exponentiell','halbwert exponent logarithmus'],
 ['Taylorpolynom Mathematica Reihenentwicklung Series Normal Restglied','reihe taylor summe'],
 ['Optimierung Extremwertaufgabe Zylinder Halbkugel Volumen Fläche','silo dose schachtel extrem'],
 ['Optimum Extremwert Rechteck Nebenbedingung Pythagoras Baumstamm Balken','balkenopt zaun schachtel extrem'],
 ['Differentialgeometrie Krümmungsradius Krümmungskreis Normale','kruemmung wende tangente beschleunigung'],
 ['Geschwindigkeit Tempo Beschleunigung Grenzgeschwindigkeit','beschleunigung tempo tanh zeitpunkt'],
 ['Umkehrfunktion ArcTanh Tangens hyperbolicus Grenzwert Fallbewegung','zeitpunkt tanh umkehrung'],
 ['Statik Haftreibung Gleitreibung Normalkraft Reibungszahl','reibung freischnitt kraefte'],
 ['Zugkraft Druckspannung Normalspannung Festigkeit Stab','spannung fachwerk feder druck'],
 ['Biegemoment Schnittgrößen Querkraft Lagerreaktion Balken','balken hebel moment freischnitt'],
 ['Fachwerk Gleichgewicht Knoten Zweikraftstab Resultierende','fachwerk kraefte freischnitt projektion'],
 ['Vektorsumme Kräfteparallelogramm Betrag Vektoraddition','kraefte winkel projektion'],
 ['Phasenanteil Hebelregel Zustandsdiagramm Werkstoffkunde Gefüge','hebelregel gitter defekt'],
 ['Werkstoffprüfung Zugversuch Elastizitätsmodul Spannung Dehnung','elastisch dehnung spannung feder'],
 ['Drehzahl Wellenleistung Motor Getriebe Winkelgeschwindigkeit','welle zahnrad viertakt moment'],
 ['Mathematica Muster Pattern Zuweisung Gleichheitszeichen Funktionsdefinition','funktion gleichheit fallform'],
 ['Numerische Näherung Genauigkeit Brüche MachinePrecision','genau pistelle reihe newton'],
 ['Halbwertszeit Mischung von Signalen Solve Gleichungssystem','lichtmix halbwert gauss exponent'],
 ['Tangente Steigung Ableitung Schnittpunkt zweier Geraden','tangentenschnitt tangente ableitung schnitt'],
 ['Sinus Nullstellen Reduce Intervall Lösen im Bereich','intervall ungleichung arcsin sinus'],
 ['Integration Stammfunktion bestimmtes Integral Fläche Integrationsgrenzen','stamm integral substitution kette'],
 ['Anfangswert Differenzialgleichung Differentialgleichung DGL Wachstum','dgl stamm exponent halbwert'],
 ['partielle Ableitung mehrdimensionale Funktion Vektoranalysis Steigung','gradient tangente projektion winkel'],
 ['Statistik Streuung arithmetisches Mittel Median Ausreißer Standardabweichung','mittelwert streuung toleranz'],
 ['Wahrscheinlichkeit Kombinatorik Stochastik Bernoulli Zufallsversuch','binomial bedingt pascal sitzplan'],
 ['Operations Research lineares Programm grafische Optimierung zulässiger Bereich','ecke ungleichung extrem schnitt']
].map(([label,ids])=>({label,ids:ids.split(' ')}))

function words(l){
 return [l.heading,l.title,l.idea,l.extra,l.code,l.level,l.id,l.quiz?.prompt,
   ...l.scenes.flatMap(s=>[s.formula,s.speech]),...l.questions.map(q=>q.q)]
}
function fold(s){
 return cleanText(s).replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)))
   .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>'^'+'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))
   .replace(/[×·]/g,'*').replace(/π/g,'pi').replace(/√/g,'sqrt')
}
export function searchIndex(lessons,units){
 const index=new Map()
 for(const l of lessons){
   const tags=clusters.filter(g=>g.ids.includes(l.id)).map(g=>g.label)
   const linked=worksheets.flat().filter(t=>t.ids.includes(l.id)).map(t=>t.title)
   const terms=fold([...words(l),...units[l.unit].slice(0,2),...tags,...linked].join(' '))
   index.set(l.id,terms+' '+terms.replace(/\s/g,''))
 }
 return query=>{
   const item=sheetMatch(query)
   if(item)return l=>item.ids.includes(l.id)
   const tokens=fold(query).trim().split(/\s+/).filter(Boolean)
   return l=>tokens.every(t=>index.get(l.id)?.includes(t))
 }
}

export function related(current,pool,seen,date){
 const weights=new Map()
 for(const {ids} of clusters){
   const n=ids.indexOf(current.id)
   if(n<0)continue
   ids.forEach((id,j)=>weights.set(id,(weights.get(id)||0)+10-Math.abs(j-n)))
 }
 const score=l=>(weights.get(l.id)||0)+(l.unit===current.unit?2:0)+(seen[l.id]?0:1)
 return shuffle(pool.filter(l=>l.id!==current.id&&weights.has(l.id)),randomFrom(current.id+'/'+date))
   .sort((a,b)=>score(b)-score(a)).slice(0,3)
}
