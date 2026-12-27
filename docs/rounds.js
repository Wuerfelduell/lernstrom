import {dateKey, matches, shuffle, randomFrom} from './engine.js'
import {sheetTasks} from './worksheets.js'

// Public titles and ids only. Each round is a small, free-running feed.
const groups={
  'Übungsblätter':[
    ['01 · Logik, Zahlen und Anordnungen','mengen demorgan dnf betrag binaer sitzplan pascal summe produktzeichen umstellen ungleichung vorzeichen drehung konjugiert potenz'],
    ['02 · Komplexe Zahlen und Vektoren','konjugiert quotientpolar drehung linearkombi skalar winkel projektion kreuz kraefte kompass paare mengen demorgan dnf tempo ebene schatten'],
    ['03 · Geometrie und Gleichungssysteme','gerade ebene punktlinie spiegel kreuz gauss determinante sarrus inverse jordan linsolve regel schatten kofaktor windschief projektion produkt transpose parameter rang frei'],
    ['04 · Funktionen und Grenzwerte','umkehrung zielmenge verkettung fallform grenzwert vorzeichen polstelle asymptote interpolation'],
    ['05 · Schwingungen und Polarform','sinus amplitude periode wellenbild wurzeln polar phase sinspitze halbwert lichtmix intervall'],
    ['06 · Ableitungen und Kurven','tangente tangentenschnitt kette ableitung produktregel quotient extrem randtest fixpunkt hopital wende'],
    ['07 · Optima und Näherungen','silo balkenopt tanh zeitpunkt fallzeit tempowechsel beschleunigung spline zaun schachtel erloes dose taylor reihe newton']
  ],
  'Mathe I':[
    ['01 · Mengen und Intervalle','mengen betrag umstellen'],
    ['02 · Aussagen und Paare','paare demorgan logiktest mengen'],
    ['03 · Wahrheitstabellen und Zahlen','dnf demorgan logiktest binaer restzyklus'],
    ['04 · Zählen und vergleichen','betrag ungleichung pascal sitzplan rundtisch binaer pistelle produktzeichen summe'],
    ['05 · Komplexe Zahlenebene','konjugiert reellimag impedanz quotientpolar drehung polar'],
    ['06 · Vektoren zusammensetzen','kompass linearkombi winkel projektion kreuz'],
    ['07 · Projektion per Skalarprodukt','winkel gradmass wuerfelwinkel projektion skalar normalweg'],
    ['08 · Kreuzprodukt und Drehmoment','kreuz moment achsmoment spat'],
    ['09 · Geraden im Raum','gerade punktlinie windschief'],
    ['10 · Ebenen schneiden und spiegeln','dreipunkte ebene spiegel spiegelebene strahl parallel schnitt schatten normalweg'],
    ['11 · Matrizen und ihre Inversen','produkt transpose teile inverse jordan'],
    ['12 · Lösbarkeit mit Gauß','gauss rang parameter frei schnitt linsolve regel'],
    ['13 · Determinanten als Volumen','determinante sarrus kofaktor spat kreuz'],
    ['14 · Funktionen verketten und umkehren','verkettung umkehrung zielmenge wertemenge annehmen scheinloesung monoton symmetrie extrem'],
    ['15 · Folgen und Grenzwerte','folge grenzwert sinlimit'],
    ['16 · Polynome aus Bedingungen','faktor diskriminante vielfach einmal interpolation randwelle spline'],
    ['17 · Pole, Lücken und Asymptoten','polstelle vorzeichen bruchrest asymptote grenzwert'],
    ['18 · Sinus und Arkussinus','sinus arcsin gradmass cosnull doppelwinkel periode'],
    ['19 · Logarithmen und Exponenten','logarithmus exponent halbwert'],
    ['20 · Stetigkeit und Hyperbelfunktionen','tanh cosh fallzeit tempowechsel fallform grenzwert spline'],
    ['21 · Komplexe Potenzen und Wurzeln','polar potenz wurzeln hauptwinkel drehung quotientpolar'],
    ['22 · Phase und Amplitude','amplitude phase zeiger periode sinspitze wellenbild'],
    ['23 · Ableitungsregeln anwenden','tangente wurzelh produktregel quotient kette ableitung'],
    ['24 · Ableiten und Nullstellen annähern','wende saettigung ableitung newton fixpunkt'],
    ['25 · Grenzwerte und Krümmung','hopital extrem wende kruemmung'],
    ['26 · Kurven und Extremstellen','extrem randtest wende erloes preisgrenze zaun balkenopt ast kanal spiegelweg'],
    ['27 · Volumen und Oberfläche optimieren','dose schachtel silo taylor'],
    ['28 · Taylor und Tangente','taylor entwicklung reihe tangente wurzelh'],
    ['29 · Kinematik von Bahnkurven','wegzeit messfolge tempo tanh zeitpunkt fallzeit tempowechsel beschleunigung kruemmung'],
    ['30 · Beide Prüfungen im Wechsel','parameter wurzeln parallel quotient dose funktion genau gleichheit pistelle ungleichung schnitt ableitung']
  ],
  'Mathematica':[
    ['Eingabe und Genauigkeit','funktion genau gleichheit pistelle summe produktzeichen reellimag logiktest annehmen gradmass'],
    ['Gleichungen und Lösungsregeln','regel einmal scheinloesung gleichheit ungleichung lichtmix intervall fixpunkt'],
    ['Rechnen mit Matrizen','skalar teile produkt transpose spat linsolve schnitt inverse jordan'],
    ['Funktionen und Ableitungen','wertemenge messfolge cosh bruchrest ableitung tangentenschnitt interpolation randwelle reihe asymptote fallform zeitpunkt fallzeit randtest preisgrenze']
  ],
  'Mechanik':[
    ["01 · Statik oder Bewegung","disziplin wegzeit freischnitt beschleunigung"],
    ["02 · Kräfte einzeichnen","freischnitt gelenk lager rolle"],
    ["03 · Vektoren und Momente","kraefte paar moment achsmoment winkel kreuz"],
    ["04 · Gleichgewicht und Seilkräfte","umlenken rampe hebel freischnitt kraefte"],
    ["05 · Schwerpunkt bestimmen","profil schwerpunkt moment"],
    ["06 · Reibung und Grenzfall","reibung rampe freischnitt"],
    ["07 · Lager und Beweglichkeit","lager freischnitt gelenk"],
    ["08 · Teilsysteme abtrennen","gelenk hebel paar fachwerk"],
    ["09 · Kräfte und Momente im Balken","streckenlast balken moment lager"],
    ["10 · Spannungen und Verformung","spaltfeder feder federreihe spannung dehnung stab elastisch profil steiner biegung torsion"]
  ],
  'Werkstoffkunde':[
    ["01 · Kristallgitter","gitter innen packung dichte"],
    ["02 · Fehlstellen und Versetzungen","defekt versetzung koerner"],
    ["03 · Gefüge und Phasen","koerner hebelregel defekt"],
    ["04 · Zugversuch auswerten","spannung dehnung elastisch quer bleibend zugmaximum"],
    ["05 · Werkstoff und Bauteil","dichte verbund stab dehnung biegung torsion"]
  ],
  'Technik':[
    ['Kräfte und Gleichgewicht','disziplin hebel moment paar kraefte umlenken freischnitt gelenk schwerpunkt reibung rampe'],
    ['Balken, Stäbe und Federn','lager balken streckenlast fachwerk feder federreihe spaltfeder stab spannung dehnung elastisch'],
    ['Schwerpunkt und Biegung','schwerpunkt profil steiner biegung balken torsion'],
    ['Konstruktion und Fertigung','massstab toleranz fraesen'],
    ['Antrieb und Förderung','welle zahnrad uebersetzung band rolle'],
    ['Energie und Druck','viertakt waerme gegenstrom gas druck hydraulik']
  ],
  'Mathe plus':[
    ['Integrale und Anfangswerte','integral stamm substitution partiell trapez dgl'],
    ['Rechnen in mehreren Dimensionen','gradient feld doppelintegral'],
    ['Daten und Zufall','mittelwert streuung binomial bedingt'],
    ['Wege und lineare Optimierung','plan ecke']
  ]
}
export const sections=Object.keys(groups)
export const worksheets=sheetTasks.map((sheet,i)=>sheet.map(([title,ids],j)=>({
  key:'task-'+i+'-'+j,number:j+1,sheet:i+1,title,ids:ids.split(' ')
})))
export const sets=sections.flatMap((section,j)=>groups[section].map(([title,list],i)=>({
  key:j+'-'+i,section,title,
  ids:[...new Set(list.split(' ').concat(j===0?worksheets[i].flatMap(t=>t.ids):[]))],
  tasks:j===0?worksheets[i]:[]
})))
// A dot separates sheet and exercise numbers. Keep fractions and other
// mathematical input, including a decimal such as 0.25, searchable as usual.
export function sheetQuery(raw){
  const s=raw.trim().toLowerCase().replace(/^ü/,'u').replace(/^ue/,'u')
  const m=/^(?:(?:ubungs)?blatt|ub|b)\s*(\d{1,2})(?:\s*(?:[.·,:/-]\s*)?(?:aufgabe|aufg\.?|a|nr\.?)?\s*(\d{1,2}))?$/.exec(s)
  const n=m||/^0?([1-7])\s*\.\s*(0?[1-9]|1[01])$/.exec(s)
  return n?{sheet:Number(n[1]),number:n[2]===undefined?null:Number(n[2])}:null
}
export function sheetMatch(raw){
  const ref=sheetQuery(raw)
  if(!ref)return null
  const {sheet,number}=ref
  const group=sets.find(s=>s.key==='0-'+(sheet-1))
  const item=number===null?group:group?.tasks[number-1]
  return {...ref,label:'Blatt '+sheet+(number===null?'':' · Aufgabe '+number),
    title:item?.title.replace(/^\d+ · /,''),ids:item?.ids||[]}
}
export function availableSets(section,pool){
  const valid=new Set(pool.map(l=>l.id))
  const narrow=s=>({...s,ids:s.ids.filter(id=>valid.has(id))})
  const present=s=>s.ids.length
  return sets.filter(s=>s.section===section).map(s=>({
    ...narrow(s),tasks:s.tasks.map(narrow).filter(present)
  })).filter(present)
}
export function todaySet(pool,day=dateKey()){
  const rng=randomFrom('daily-exam/'+day)
  const list=shuffle(pool.filter(l=>matches(l,'pruefung')),rng)
  const manual=list.filter(l=>matches(l,'mathe')),cas=list.filter(l=>l.unit==='cas')
  const ids=new Set([...manual.slice(0,3),...cas.slice(0,2)].map(l=>l.id))
  for(const l of list){
    if(ids.size>=5)break
    ids.add(l.id)
  }
  return {key:'today',section:'Beide Prüfungen',title:'Heute üben',ids:[...ids]}
}
