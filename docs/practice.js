import {randomFrom} from './engine.js'
const fmt=x=>String(x).replaceAll('-','−').replace(/(\d)\.(?=\d)/g,'$1,')
const answers=(q,yes,no,other,why)=>({q,choices:[yes,no,other].map(fmt),why})
export function exercise(lesson,date,n=0){
  const rng=randomFrom([lesson.id,date,n].join(':'))
  const int=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1))
  const choose=a=>a[int(0,a.length-1)]
  const x=int(2,8),y=int(1,7)
  const l=lesson.id
  switch(l){
    case 'betrag':return answers('Bestimme die linke Grenze von ∣x − '+x+'∣ < '+y+'.',x-y,x+y,x-y-1,'Vom Mittelpunkt '+x+' gehst du '+y+' Schritte nach links. Die Grenze selbst ist ausgeschlossen.')
    case 'projektion':return answers('Komponente von ('+x+', '+y+') in Richtung (−3, 0)?',-x,x,-3*x,'Zuerst auf Länge eins normieren. Das Skalarprodukt mit (−1, 0) ist −'+x+'.')
    case 'ebene':return answers('Abstand von ('+x+', 2, '+(x+y)+') zur Ebene z = '+x+'?',y,x+y,2*x+y,'Bewege dich senkrecht zur Ebene, also in z-Richtung. Die Differenz ist '+(x+y)+' − '+x+' = '+y+'.')
    case 'zaun':return answers('Ein Rechteck hat '+(x*4)+' m Umfang. Wie groß ist seine maximale Fläche?',x*x+' m²',x*x*2+' m²',x*x*4+' m²','Das Quadrat hat Seitenlänge '+x+' m. Multipliziere diese Länge mit sich selbst.')
    case 'drehung':return answers('Was ergibt ('+x+' + '+y+'i) · i?', '-'+y+' + '+x+'i',y+' + '+x+'i',x+' - '+y+'i','Der Realteil wird zum Imaginärteil. Das alte '+y+'i liefert nach der Multiplikation den Realteil −'+y+'.')
    case 'gauss':return answers('x + y = '+(x+y)+' und 2x + y = '+(2*x+y)+'. Wie groß ist x?',x,x+1,x+y+2,'Ziehe die erste Zeile von der zweiten ab. Rechts bleibt '+(2*x+y)+' − '+(x+y)+' = '+x+'.')
    case 'amplitude':{
      const [a,b,c]=choose([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]])
      return answers('Bestimme die Amplitude von '+a+' sin('+x+'t) + '+b+' cos('+x+'t).',c,a+b,b-a,'Die Kreisfrequenz ist gleich. Die Wurzel aus '+(a*a)+' + '+(b*b)+' ist '+c+'.')
    }
    case 'tangente':return answers('Welche Steigung hat f(x) = '+x+'x² an der Stelle '+y+'?',2*x*y,x*y,2*x*y+2,'f′(x) = '+(2*x)+'x. Einsetzen von '+y+' ergibt '+(2*x*y)+'.')
    case 'gleichheit':return answers('Welche Regel liefert Solve['+x+' x + 1 == '+(x*y+1)+', x]?', 'x → '+y,'x → '+(y+1),'x → '+(y*x+1),'Ziehe zuerst eins ab und teile durch '+x+'.')
    case 'polstelle':return answers('Welche Lücke hat (x² − '+(x*x)+') / (x − '+x+')?', 'Loch bei ('+x+', '+(2*x)+')','Pol bei '+x,'Loch bei ('+x+', 0)','Nach dem Kürzen bleibt x + '+x+'. An der verbotenen Stelle wäre der Wert '+(2*x)+'.')
    case 'wurzeln':{
      const k=choose([3,4,5,6,8,9,10,12,15])
      return answers('Wie groß ist der Winkel zwischen zwei benachbarten Lösungen von z^'+k+' = 1?',360/k+'°',180/k+'°',720/k+'°','Teile die volle Drehung von 360° in '+k+' gleich große Schritte.')
    }
    case 'determinante':return answers('Wann hat die Matrix mit Zeilen ('+x+', '+x*y+') und (1, a) keine Inverse?',y,y+1,-y,'Die Determinante '+x+'a − '+x*y+' verschwindet für a = '+y+'.')
    case 'pistelle':{
      const d='3141592653589793238462643383279',pos=int(1,d.length-1)
      return answers('Welche Listenposition brauchst du in RealDigits[Pi, 10, 31][[1]] für Nachkommastelle '+pos+'?',pos+1,pos,pos+2,'Die Ziffer 3 steht auf Position eins. Die gesuchte Ziffer auf Position '+(pos+1)+' ist '+d[pos]+'.')
    }
    case 'ungleichung':return answers('Welche Zahl erfüllt (x − '+x+') / x > 0?',-y,0,x,'Bei einem negativen x sind Zähler und Nenner negativ. Die Stellen 0 und '+x+' sind ausgeschlossen.')
    case 'hebel':return answers('Wie groß ist der Momentbetrag bei '+10*x+' N und '+10*y+' cm senkrechtem Abstand?',x*y+' Nm',10*x*y+' Nm',100*x*y+' Nm','Rechne zuerst in Meter um. '+fmt(y/10)+' m mal '+10*x+' N ergibt '+x*y+' Nm.')
    case 'ion':{
      const [name,p,delta]=choose([['Natrium',11,1],['Calcium',20,2],['Kalium',19,1],['Chlor',17,-1],['Sauerstoff',8,-2],['Fluor',9,-1],['Aluminium',13,3],['Magnesium',12,2]])
      return answers('Ein Ion von '+name+' hat '+p+' Protonen und '+(p-delta)+' Elektronen. Wie lautet die Ladungszahl?',delta,-delta,0,'Protonen minus Elektronen ergibt '+p+' − '+(p-delta)+' = '+fmt(delta)+'.')
    }
    case 'gitter':return answers('Wie viele Atome entfallen rechnerisch auf '+x+' konventionelle, vollständig besetzte kfz-Zellen eines reinen Metalls?',4*x,14*x,2*x,'Jede Zelle trägt rechnerisch vier Atome bei. Geteilte Randpositionen sind anteilig gezählt.')
    case 'swot':{
      const [q,a,b,c,why]=choose([['Eine eigene hochwertige Maschine','Stärke','Chance','Risiko','intern und günstig'],['Zu wenige eigene Lieferfahrzeuge','Schwäche','Risiko','Stärke','intern und ungünstig'],['Wachsende Nachfrage im Markt','Chance','Stärke','Schwäche','extern und günstig'],['Ein neuer Preiskampf unter Mitbewerbern','Risiko','Schwäche','Chance','extern und ungünstig'],['Ein eigenes, erfahrenes Verkaufsteam','Stärke','Schwäche','Chance','intern und günstig']])
      return answers(q+'. In welches SWOT-Feld passt das?',a,b,c,'Die Beobachtung ist '+why+'.')
    }
    case 'binaer':{
      const k=int(1,7)
      return answers('Wie groß ist die Binärzahl (0,'+k.toString(2).padStart(3,'0')+')₂ dezimal?',k/8,k/4,k/16,'Die drei Nachkommastellen stehen für 4, 2 und 1 Achtel. Zusammen sind es '+k+' Achtel.')
    }
    case 'sinus':{
      const deg=5*int(1,17)
      return answers('Welcher zweite Winkel im ersten Umlauf hat denselben Sinus wie '+deg+'°?',(180-deg)+'°',(180+deg)+'°',(360-deg)+'°','Gleiche Höhe auf dem Einheitskreis. Ziehe '+deg+'° von 180° ab.')
    }
    case 'logarithmus':return answers('Was ist die strengste Bedingung für ln(x − '+x+') + ln(x + '+y+') über den reellen Zahlen?','x > '+x,'x ≥ '+x,'x > −'+y,'Beide Argumente müssen positiv sein. Die größere Untergrenze ist '+x+'.')
    case 'taylor':return answers('Für f″(0) = '+(x*2)+' gilt beim Taylorpolynom um null welcher Faktor vor x²?',x,x*2,4*x,'Teile '+(x*2)+' durch die Fakultät von zwei. Das ergibt '+x+'.')
    case 'spat':return answers('Spat mit rechteckiger Grundfläche '+x+' × '+y+' und senkrechter Höhe 3. Welches Volumen?',3*x*y,x*y,6*x*y,'Grundfläche mal senkrechte Höhe ergibt '+x*y+' · 3 = '+3*x*y+'.')
    case 'rolle':{
      const k=choose([2,3,4,6])
      return answers('Wie weit ziehst du im idealen Modell für '+x*10+' cm Hub bei '+k+' tragenden Seilstücken?',k*x*10+' cm',x*10+' cm',k*x*20+' cm','Alle '+k+' tragenden Abschnitte werden um je '+x*10+' cm kürzer.')
    }
    case 'druck':return answers('Wie groß ist der Überdruck in Wasser bei '+x+' m Tiefe mit ρ = 1 000 kg/m³ und g ≈ 10 m/s²?',10*x+' kPa',x+' kPa',x*100+' kPa','Ein Meter Wassertiefe entspricht hier 10 kPa. Multipliziere mit '+x+'.')
    case 'zahnrad':{
      const k=int(2,5)
      return answers('Das Rad mit 20 Zähnen dreht sich '+k*x*100+' Mal pro Minute. Wie oft dreht sich das angetriebene Rad mit '+k*20+' Zähnen in dieser Zeit?',x*100,k*x*100,k*k*x*100,'Das große Rad hat '+k+'-mal so viele Zähne. Teile die Eingangsdrehzahl durch '+k+'.')
    }
    case 'viertakt':return answers('Wie viele Arbeitstakte pro Minute hat ein einzelner Viertaktzylinder bei '+x*600+' Kurbelwellenumdrehungen pro Minute?',x*300,x*600,x*150,'In jedem Zyklus mit zwei Umdrehungen gibt es einen Arbeitstakt. Teile durch zwei.')
    case 'rang':{
      const k=choose([0,1])
      return answers('Wie viele Lösungen hat x + y = '+x+' zusammen mit 2x + 2y = '+(2*x+k)+'?',k?'Keine':'Unendlich viele',k?'Unendlich viele':'Keine','Genau eine','Subtrahiere die doppelte erste Zeile. Es bleibt 0 = '+k+'. '+(k?'Das ist ein Widerspruch.':'Beide beschreiben dieselbe Gerade.'))
    }
    case 'gerade':return answers('Für welche Schrittzahl t schneidet z(t) = '+x+' + '+y+'t die Ebene z = '+(x+2*y)+'?',2,3,4,'Nach Abziehen von '+x+' bleibt '+(2*y)+'. Teile durch '+y+'.')
    case 'grenzwert':return answers('Welchen Grenzwert hat (x² − '+x*x+') / (x − '+x+') für x → '+x+'?',2*x,x,0,'Kürze x − '+x+' und setze in x + '+x+' ein.')
    case 'kette':return answers('Was ist die Steigung von sin('+x+'x) im Ursprung?',x,1,0,'Die Ableitung lautet '+x+' cos('+x+'x). Bei null ist der Kosinus eins.')
    case 'summe':{
      const n=x*(x+1)/2
      return answers('Was ist Sum[k^2, {k, 1, '+x+'}]?',n*(2*x+1)/3,n,n*n,'Berechne die ersten '+x+' Quadrate einzeln und addiere sie. Die Summe ist '+n*(2*x+1)/3+'.')
    }
    case 'parameter':return answers('Für welches a ist (a − '+x+')y = '+y+' unlösbar?',x,-x,x+1,'Bei a = '+x+' wird die linke Seite für jedes y zu null.')
    case 'inverse':return answers('Die Scherung addiert das Doppelte der Höhe zur x-Koordinate. Welcher x-Wert gehört vor der Scherung zu ('+(x+2*y)+', '+y+')?',x,x+2*y,x+4*y,'Subtrahiere von '+(x+2*y)+' zweimal '+y+'. Die Höhe bleibt gleich.')
    case 'produkt':return answers('Welches Skalarprodukt ergibt die Zeile ('+x+', '+y+') mit der Spalte (1, 3)ᵀ?',x+3*y,x+y,x+2*y,'Rechne '+x+' · 1 + '+y+' · 3.')
    case 'konjugiert':return answers('Welches Produkt erhältst du aus '+x+' + '+y+'i und der konjugierten Zahl?',x*x+y*y,x*x-y*y,2*x*x+y*y,'Die gemischten Terme heben sich auf. Übrig bleiben '+x*x+' + '+y*y+'.')
    case 'periode':return answers('Kleinste positive Periode in Sekunden von sin('+(2*x)+'t), wenn t in Sekunden läuft?','π/'+x,'π/'+(2*x),'π/'+(x+1),'Teile 2π durch '+(2*x)+' und kürze mit zwei.')
    case 'sitzplan':{
      const k=int(4,8),n=Array.from({length:k-1},(_,i)=>i+1).reduce((a,b)=>a*b,1)
      return answers(k+' Personen in einer Reihe, ein bestimmtes Paar sitzt zusammen. Wie viele Anordnungen?',2*n,n,k*n,'Behandle das Paar als einen Block. Es gibt '+n+' Anordnungen der '+(k-1)+' Einheiten und jeweils zwei Reihenfolgen innerhalb des Paars.')
    }
    case 'demorgan':{
      const a=int(0,1),b=int(0,1),v=choose([true,false]),c=Number(!(v?a&&b:a||b))
      return answers('A = '+a+', B = '+b+'. Welchen Wert hat ¬(A '+(v?'∧':'∨')+' B)?',c,1-c,'Unbestimmt','Die Klammer liefert '+(1-c)+'. Die Negation kehrt das Ergebnis um.')
    }
    case 'kreuz':return answers('Zwei Kanten sind ('+2*x+', 0, 0) und (1, '+y+', 0). Wie groß ist das zugehörige Dreieck?',x*y,2*x*y,4*x*y,'Das Kreuzprodukt hat die Länge '+(2*x*y)+'. Halbiere diese Zahl.')
    case 'spiegel':return answers('Ein Punkt bei y = '+(x+2*y)+' wird an der Geraden y = '+x+' gespiegelt. Neue Höhe?',x-2*y,x+2*y,x-y,'Vom Ausgangspunkt geht es zweimal '+2*y+' Schritte nach unten.')
    case 'pascal':{
      const k=int(4,10),n=k*(k-1)/2
      return answers('Welcher Wert steht in Zeile '+k+' des Pascalschen Dreiecks an dritter Stelle, wenn die Spitze Zeile null ist?',n,k,2*n,'Der Binomialkoeffizient für zwei aus '+k+' ist '+k+' · '+(k-1)+' / 2 = '+n+'.')
    }
    case 'schachtel':{
      const k=2*(x+y),s=2*x,v=s*s*y
      return answers('Quadrat mit Seite '+k+' cm. Du schneidest an jeder Ecke ein Quadrat mit Seite '+y+' cm weg und faltest hoch. Volumen in cm³?',v,(k-y)**2*y,v*2,'Bodenkante '+k+' − 2 · '+y+' = '+s+' cm. Multipliziere ihr Quadrat mit der Höhe '+y+' cm.')
    }
    case 'erloes':{
      const p=2*(x+y)
      return answers('Preis p(t) = '+p+' − t in Euro. Welcher Absatz t maximiert den Erlös bei 0 ≤ t ≤ '+p+'?',x+y,p,x+y+1,'Die Ableitung ist '+p+' − 2t. Sie wechselt bei '+(x+y)+' von Plus zu Minus.')
    }
    case 'extrem':{
      const s=choose([true,false]),n=2*x+(s?1:0)
      return answers('Welche Art von Punkt hat f(t) = (t − '+y+')^'+n+' bei t = '+y+'?',s?'Terrassenpunkt':'Tiefpunkt','Hochpunkt',s?'Tiefpunkt':'Terrassenpunkt',s?'Die Potenz ist ungerade und größer als eins. Die Kurve steigt auf beiden Seiten mit waagrechter Tangente in der Mitte.':'Die gerade Potenz ist nie negativ und erreicht dort null.')
    }
    case 'newton':return answers('Newton für t² − '+(x*x-2*x+2*x*y)+' = 0 vom Startwert '+x+'. Was ist der nächste Wert?',x-1+y,x+y+1,x+y,'Setze in (t + c/t) / 2 mit c = '+(x*x-2*x+2*x*y)+' ein. Der neue Wert ist '+(x-1+y)+'.')
    case 'ableitung':return answers('Was ergibt D[t^2 + '+x+' t, t] /. t -> '+y+'?',2*y+x,2*y,2*y+x+1,'Die Ableitung ist 2t + '+x+'. Setze anschließend '+y+' ein.')
    case 'moment':return answers('r = ('+x+', 0, 0) m, F = (1, −'+y+', 0) N. Bestimme das Moment um die z-Achse in Nm.',-x*y,x*y,0,'Die positive x-Komponente von r mal der negativen y-Komponente der Kraft ergibt −'+(x*y)+'.')
    case 'winkel':{
      const k=choose([-1,0,1]),angle=[135,90,45][k+1]
      return answers('Wie groß ist der Winkel zwischen ('+x+', 0) und ('+fmt(k*y)+', '+y+')?',angle+'°',(angle===90?45:90)+'°',(angle===135?45:135)+'°','Der erste Vektor zeigt nach rechts. Der zweite zeigt '+(k===0?'senkrecht nach oben.':k<0?'nach links oben, um 45° über der negativen x-Achse.':'unter 45° nach rechts oben.'))
    }
    case 'parallel':return answers('Wie groß ist der Abstand zwischen 3x + 4y = '+y+' und 6x + 8y = '+2*(y+5*x)+'?',x,5*x,2*x,'Halbiere die zweite Gleichung. Die Differenz der rechten Seiten wird '+(5*x)+'. Die gemeinsame Norm ist 5.')
    case 'punktlinie':return answers('Welcher Wert t liefert auf (t, t) den nächsten Punkt zu ('+(2*x+y)+', '+y+')?',x+y,y,2*x+y,'Für die Diagonale gilt t = ('+(2*x+y)+' + '+y+') / 2 = '+(x+y)+'.')
    case 'schnitt':return answers('Gegeben sind x + y = '+(x+y)+', y + z = '+(y+1)+', x + z = '+(x+1)+'. Wie groß ist x?',x,x+1,x+y+1,'Addiere Gleichung eins und drei und ziehe die zweite ab. Dann bleibt 2x = '+2*x+'.')
    case 'sinlimit':return answers('Welchen Grenzwert hat sin²('+x+'t) / t² für t → 0 im Bogenmaß?',x*x,x,1,'Schreibe den Quotienten als ['+x+' · sin('+x+'t)/('+x+'t)]². Die innere Sinusfraktion geht gegen 1.')
    case 'asymptote':return answers('Welche schräge Asymptote hat f(t) = '+x+'t + '+y+' + 5/(t + 1)?','y = '+x+'t + '+y,'y = '+x+'t','y = '+x+'t − '+y,'Der Bruch verschwindet im Grenzwert. Auch das konstante Glied '+y+' gehört zur Asymptote.')
    case 'exponent':return answers('Du substituierst u = 2ˣ und findest u = '+2**x+'. Welches x gehört dazu?',x,x-1,2**x,'Es gilt 2 hoch '+x+' = '+2**x+'. Die Hilfsvariable ist der Funktionswert, x der Exponent.')
    case 'phase':return answers('Welche der drei Strecken verschiebt sin('+x+'t) nach rechts zu sin('+x+'t − π)?','π/'+x,'π/'+(2*x),'π/'+(x+1),'Klammere '+x+' aus. Das Argument ist dann '+x+'(t − π/'+x+').')
    case 'transpose':{
      const k=x+y
      return answers('a ist eine '+x+'×'+k+'-Matrix. Welche Form hat Transpose[a] . a?',k+'×'+k,x+'×'+x,x+'×'+k,'Die inneren Abmessungen stimmen mit '+x+' überein. Außen bleibt zweimal die '+k+'.')
    }
    case 'dose':return answers('Eine ideale geschlossene Dose mit festem Inhalt hat die kleinstmögliche Oberfläche. Ihr Radius ist '+x+' cm. Wie hoch ist sie?',2*x+' cm',x+' cm',4*x+' cm','Im Optimum ist die Höhe gleich dem Durchmesser, also zweimal der Radius.')
    case 'tempo':{
      const k=x*x+y*y
      return answers('Der Geschwindigkeitsvektor ist ('+x+', '+y+') m/s. Wie groß ist das Tempo?','√'+k+' m/s',(x+y)+' m/s',k+' m/s','Quadriere die Komponenten, addiere sie und ziehe aus '+k+' die Wurzel.')
    }
    case 'polar':return answers('Welchen Betrag haben die komplexen Lösungen von z³ = '+x**3+'i?',x,x*x,x**3,'Ziehe die dritte Wurzel aus dem Betrag '+x**3+'. Das ergibt '+x+'.')
    case 'hopital':return answers('Grenzwert von (e^t − 1) / ('+x+'t) für t → 0?','1/'+x,x,0,'Die getrennten Ableitungen liefern e^t / '+x+'. Bei t = 0 steht im Zähler 1.')
    case 'interpolation':return answers('Verbinde (0, '+x+') und (2, '+(x+2*y)+') durch eine Gerade. Wie hoch liegt sie bei t = 1?',x+y,x,x+2*y,'In der horizontalen Mitte genügt der Durchschnitt der beiden Höhen. Er beträgt '+(x+y)+'.')
    case 'freischnitt':return answers('Ein leichter Balken wird an beiden Enden im Abstand von 4 m gelagert. Eine Last von '+4*x+' N greift 1 m rechts vom linken Lager an. Was trägt das rechte Lager?',x+' N',3*x+' N',4*x+' N','Bilde die Momente um das linke Lager. Rechts bleiben '+4*x+' / 4 = '+x+' N.')
    case 'feder':return answers('Zwei parallele Federn mit je '+x+' N/cm werden zusammen mit '+2*x*y+' N belastet. Wie weit bewegen sich die Platten aufeinander zu?',y+' cm',2*y+' cm',4*y+' cm','Die Steifigkeiten addieren sich zu '+2*x+' N/cm. Teile '+2*x*y+' durch '+2*x+'.')
    case 'schwerpunkt':return answers('Zwei gleich schwere Punktmassen liegen bei x = '+x+' cm und x = '+(x+2*y)+' cm. Wo liegt ihr Schwerpunkt?',(x+y)+' cm',x+' cm',(x+2*y)+' cm','Bei gleicher Masse liegt der Schwerpunkt in der Mitte. Addiere die beiden Positionen und halbiere.')
    case 'defekt':{
      const k=int(3,12),s=choose([-1,1])
      return answers('Platz '+k+' ist leer. Ein Atom springt von Platz '+(k+s)+' in diese Lücke. Welcher Platz ist jetzt leer?',k+s,k-s,k,'Die Lücke ist jetzt da, wo das Atom ursprünglich saß.')
    }
    case 'toleranz':return answers('Die Abmaße sind +'+x+' und −'+y+' µm. Wie breit ist das Intervall?',(x+y)+' µm',x+' µm',(x+y+1)+' µm','Bilde die Differenz der Abmaße. Die Subtraktion der negativen Zahl ergibt '+x+' + '+y+' µm.')
    case 'mengen':{
      const k=x+y
      return answers('Welche Schnittmenge haben [0, '+k+'] und ('+x+', '+(k+1)+']?','('+x+', '+k+']','['+x+', '+k+']','('+x+', '+k+')','Die linke Grenze '+x+' gehört zur zweiten Menge nicht dazu. Die rechte Grenze '+k+' ist in beiden enthalten.')
    }
    case 'dnf':{
      const a=int(0,1),b=int(0,1),term=(a,b)=>(a?'':'¬')+'A ∧ '+(b?'':'¬')+'B'
      return answers('Welcher Term trifft genau auf die Zeile A = '+a+', B = '+b+' zu?',term(a,b),term(1-a,b),term(a,1-b),'Bei einer Null wird die Variable negiert. Bei einer Eins bleibt sie unverändert.')
    }
    case 'umkehrung':return answers('f(t) = t² + '+y+' mit t ≥ 0. Welches t liefert '+(x*x+y)+'?',x,-x,x*x,'Ziehe '+y+' ab und nimm die nichtnegative Wurzel aus '+(x*x)+'.')
    case 'verkettung':return answers('f(t) = 2t und g(t) = t + '+y+'. Was ergibt g(f('+x+'))?',2*x+y,2*(x+y),x+y,'Wende zuerst die innere Funktion an. Verdopple '+x+' und addiere erst danach '+y+'.')
    case 'fallform':return answers('Piecewise[{{-t, t < '+x+'}}, t + '+y+'] an der Stelle t = '+x+'?',x+y,-x,0,'Die strenge Ungleichung gilt am Rand nicht. Der Standardfall ergibt '+x+' + '+y+'.')
    case 'produktregel':return answers('u(t) = '+x+'t und v(t) = t². Wie groß ist (uv)′ bei t = 1?',3*x,2*x,x,'Die Regel ergibt '+x+'t² + '+2*x+'t². Bei t = 1 bleiben '+3*x+'.')
    case 'quotient':return answers('Wie groß ist die Ableitung von t / (t + '+x+') bei t = 0?','1/'+x,'−1/'+x,'1/'+x*x,'Der Zähler wird '+x+', der Nenner '+x*x+'. Kürze durch '+x+'.')
    case 'wende':return answers('Die zweite Ableitung lautet '+x+'(t − '+y+'). Wo wechselt die Krümmung?',y,-y,x+y,'Der lineare Faktor wechselt bei '+y+' von negativ zu positiv.')
    case 'spline':return answers('p(t) = '+x+'(3t² − 2t³) + '+y+'. Welche Höhe hat das rechte Ende bei t = 1?',x+y,y,x+y+1,'Für t = 1 ergibt die Klammer eins. Zur Anfangshöhe '+y+' kommt '+x+' hinzu.')
    case 'tanh':return answers('Welchem Wert nähert sich '+x+' Tanh[t] + '+y+' für t → ∞?',x+y,y-x,y,'Tanh[t] nähert sich eins. Übrig bleiben '+x+' · 1 + '+y+'.')
    case 'paare':return answers('Wie viele geordnete Paare bilden '+x+' Größen und '+(y+1)+' Farben?',x*(y+1),x*(y+2),(x+1)*(y+1)+x,'Zu jeder Größe gehören alle '+(y+1)+' Farben. Multipliziere beide Anzahlen.')
    case 'windschief':return answers('Das Skalarprodukt beträgt −'+(x*(y+1))+', die Normale hat Länge '+(y+1)+'. Wie groß ist der Abstand?',x,-x,x*(y+1),'Bilde den Betrag und teile '+(x*(y+1))+' durch '+(y+1)+'.')
    case 'frei':return answers('Für x + 2y = '+(x+2*y)+' setzt du y = '+y+'. Welches x gehört dazu?',x,x+y,x+4*y,'Subtrahiere das Doppelte von '+y+' auf beiden Seiten. Der verbleibende Wert ist '+x+'.')
    case 'folge':return answers('Ab welchem natürlichen n ≥ 1 gilt 1/n < 1/'+(x*y)+'?',x*y+1,x*y,x*y-1,'Der Index muss echt größer als '+(x*y)+' sein. Der nächste ganzzahlige Wert ist '+(x*y+1)+'.')
    case 'vielfach':return answers('p(t) = (t − '+x+')^'+(y+1)+' · (t + 1). Wie oft zählt die Nullstelle '+x+'?',y+1,y,y+2,'Bei t = '+x+' ist der letzte Faktor '+(x+1)+'. Nur der erste Faktor liefert Nullstellen, seine Hochzahl ist '+(y+1)+'.')
    case 'symmetrie':return answers('Wie verhält sich f(t) = '+x+'t³ − '+y+'t beim Ersetzen von t durch −t?','f(−t) = −f(t)','f(−t) = f(t)','f(−t) = 0 für alle t','In beiden Termen steht eine ungerade Potenz. Die Funktion ist punktsymmetrisch zum Ursprung.')
    case 'arcsin':{
      const k=choose([10,15,20,30,40,45,50,60,65,75,80])
      return answers('Der Hauptwert ist '+k+'°. Welcher andere Winkel in [0°, 360°) hat denselben Sinus?',(180-k)+'°',(180+k)+'°',(360-k)+'°','Spiegle an der senkrechten Achse. 180° − '+k+'° ergibt '+(180-k)+'°.')
    }
    case 'halbwert':return answers('Die Halbwertszeit beträgt '+x+' Minuten. Wann sinkt der Wert von '+2**(y+1)+' auf 2?',(x*y)+' min',(x*(y+1))+' min',(x*(y+2))+' min','Bis zum Ziel braucht es '+y+' Halbierung'+(y===1?'':'en')+'. Pro Halbierung vergehen '+x+' Minuten.')
    case 'potenz':return answers('Ein komplexer Zeiger mit Betrag '+x+' wird quadriert. Welchen Betrag hat das Ergebnis?',x*x,x,2*x*x,'Beim Quadrieren wird auch der Betrag quadriert. '+x+' · '+x+' = '+x*x+'.')
    case 'reihe':return answers('Welche Ordnung hat der höchste enthaltene Term von Normal[Series[Exp[t], {t, 0, '+x+'}]]?',x,x+1,x-1,'Bei der Exponentialfunktion sind alle Koeffizienten ungleich null. Die Ordnung '+x+' ist noch enthalten.')
    case 'balkenopt':return answers('Im Kreismodell gilt T = b · h². Wie groß ist das optimale b² bei Durchmesser '+(3*x)+'?',3*x*x,9*x*x,6*x*x,'Aus T′ = d² − 3b² = 0 folgt b² = d²/3. Teile '+9*x*x+' durch drei.')
    case 'silo':return answers('Zylinderhöhe '+(x+y)+', Kuppelradius '+x+'. Welche Gesamthöhe hat das Modell?',2*x+y,3*x+y,x+y,'Zur Zylinderhöhe addierst du einen Radius. Die Halbkugel ist '+x+' Einheiten hoch.')
    case 'kruemmung':return answers('Die Tangente ist waagrecht und f″(0) = −'+x+'. Welchen Radius hat der Krümmungskreis?','1/'+x,'−1/'+x,x,'Bei waagrechter Tangente ist der Zähler eins. Der Betrag der zweiten Ableitung ist '+x+'.')
    case 'beschleunigung':return answers('Wie groß ist das Tempo für v = ('+(3*x)+', '+(4*x)+')?',5*x,7*x,25*x*x,'Das Dreieck mit Seiten 3, 4 und 5 wurde um den Faktor '+x+' vergrößert. Die Hypotenuse ist '+5*x+' lang.')
    case 'zeitpunkt':return answers('Wie löst du '+(x+y)+' Tanh[t] == '+y+' nach der Zeit auf?','ArcTanh['+y+'/'+(x+y)+']','ArcTanh['+(x+y)+'/'+y+']','ArcTan['+y+'/'+(x+y)+']','Teile durch '+(x+y)+'. Wende dann die Umkehrfunktion des Tangens hyperbolicus an.')
    case 'reibung':return answers('N = '+(10*x)+' N und μ₀ = 0,3. Wie groß ist die maximale Haftreibung?',(3*x)+' N',x+' N',(10*x)+' N','Die Obergrenze ist das Produkt aus 0,3 und '+(10*x)+' N.')
    case 'spannung':return answers('F = '+(x*y*10)+' N und A = '+(10*y)+' mm². Wie groß ist die mittlere Normalspannung?',x+' MPa',(10*x)+' MPa',(x+1)+' MPa','Teile die Zugkraft durch die Fläche. '+x+' N/mm² entspricht '+x+' MPa.')
    case 'balken':return answers('Ein einfach gelagerter Balken ist '+(2*x)+' m lang. In der Mitte wirken '+(20*y)+' N. Wie groß ist das maximale Moment?',(10*x*y)+' Nm',(20*x*y)+' Nm',(40*x*y)+' Nm','Jede Lagerkraft beträgt '+(10*y)+' N. Der Abstand zur Mitte ist '+x+' m. Multipliziere beide Werte.')
    case 'fachwerk':return answers('Zwei Stäbe liegen auf einer Waagrechten. Ein dritter steht senkrecht. Eine Last zieht den Knoten mit '+(10*x)+' N nach unten. Wie groß ist die Kraft im senkrechten Stab?',(10*x)+' N','0 N',(5*x)+' N','Im Gleichgewicht muss der senkrechte Stab die gesamte vertikale Kraft ausgleichen.')
    case 'kraefte':return answers('Zwei Kräfte sind ('+x+', '+y+') N und (−'+x+', '+x+') N. Wie groß ist der Betrag ihrer Summe?',(x+y)+' N',y+' N',(3*x+y)+' N','Die waagrechten Komponenten heben sich auf. Die verbleibende Kraft zeigt mit '+(x+y)+' N nach oben.')
    case 'hebelregel':{
      const k=choose([1,2,3,5,6,7]),c=10+10*k
      return answers('Die Randwerte liegen bei 10 und 90 Massenprozent, der Gesamtwert bei '+c+'. Wie groß ist der Anteil der linken Phase?',(100-12.5*k)+' %',(12.5*k)+' %','50 %','Bilde (90 − '+c+') / (90 − 10). Für die linke Phase zählt die Strecke auf der rechten Seite.')
    }
    case 'dehnung':return answers('Die Messlänge wächst von '+(100*y)+' mm auf '+((100+x)*y)+' mm. Wie groß ist ε?',x+' %',(100+x)+' %',x/10+' %','Die Verlängerung ist '+x*y+' mm. Dividiert durch '+100*y+' mm ergibt das '+x+' Prozent.')
    case 'elastisch':return answers('Wie groß ist E bei '+(10*x)+' MPa und ε = 0,001 im linear elastischen Bereich?',10*x+' GPa',x+' GPa',100*x+' GPa','Teile durch 0,001 und wandle Megapascal in Gigapascal um. Das ergibt '+(10*x)+' GPa.')
    case 'massstab':return answers('Auf einem maßhaltigen Ausdruck ist ein Teil '+(10*y)+' mm lang. Wie lang ist es tatsächlich bei Maßstab 1 zu '+x+'?',10*x*y+' mm',10*y+' mm',10*y/x%1===0?10*y/x+' mm':20*x*y+' mm','Multipliziere die Papierlänge mit '+x+'. Die Zeichnung ist verkleinert.')
    case 'welle':return answers('Die Welle dreht sich '+60*x+' Mal pro Minute. Wie groß ist ω?',(2*x)+'π rad/s',x+'π rad/s',(120*x)+'π rad/s','Bei '+x+' Umdrehungen pro Sekunde ist ω = 2π · '+x+' rad/s.')
    case 'funktion':return answers('Mit g[z_] := '+x+' z + '+y+' gilt g[2] = …',2*x+y,x+y,2*(x+y),'Ersetze z durch 2. Die Eingabe ergibt '+x+' · 2 + '+y+' = '+(2*x+y)+'.')
    case 'genau':return answers('Wie lässt sich 1/'+(x+2)+' exakt als rationaler Wert eingeben?', '1/'+(x+2),'1./'+(x+2),'N[1/'+(x+2)+']','Verwende einen Quotienten aus zwei ganzen Zahlen. Die anderen Ausdrücke liefern Näherungen.')
    case 'lichtmix':return answers('Nach zwei Halbierungen liefert ein Signal noch '+x+' Einheiten. Wie hell war es am Anfang?',4*x,2*x,8*x,'Um die Halbierungen rückgängig zu machen, verdopple den Wert zweimal.')
    case 'tangentenschnitt':return answers('Wo schneiden sich die Tangenten an f(t) = t² bei t = '+x+' und t = '+(x+2*y)+'? Gesucht ist nur t.',x+y,x,x+2*y,'Die Tangenten an die Normalparabel schneiden sich bei der mittleren Abszisse der beiden Berührpunkte. Das ergibt '+(x+y)+'.')
    case 'intervall':return answers('Wie viele Nullstellen hat sin(' + x + 't) im abgeschlossenen Intervall [0, π]?',x+1,x,x-1,'Die Nullstellen sind kπ/'+x+' für k = 0 bis '+x+' einschließlich. Zähle die Null mit.')
    case 'integral':return answers('Eine Figur läuft '+(x+y)+' m nach rechts und '+y+' m zurück. Welche Ortsänderung bleibt?',x+' m',x+2*y+' m',x+y+' m','Ziehe die Bewegung nach links von der Bewegung nach rechts ab. Die gesamte Strecke wäre dagegen '+(x+2*y)+' m.')
    case 'stamm':return answers('F(t) = t² + C und F('+x+') = '+(x*x+y)+'. Bestimme C.',y,x*x+y,2*x*x+y,'Setze '+x+' ein und ziehe das Quadrat '+x*x+' vom vorgegebenen Wert ab.')
    case 'substitution':return answers('Substitution u = t² + '+y+'. Was wird aus der oberen Grenze t = '+x+'?',x*x+y,x*x,x*x-y,'Setze '+x+' in den gesamten Ausdruck für u ein. Die neue Grenze lautet '+(x*x+y)+'.')
    case 'dgl':return answers('y′ = '+x+'y und y(0) = '+y+'. Welche Steigung hat die Lösung an der Stelle 0?',x*y,y,x*y+x,'Setze den Funktionswert in die rechte Seite ein. Die Anfangssteigung beträgt '+x+' · '+y+'.')
    case 'gradient':return answers('f(x, y) = x² + 2y². Bestimme ∂f/∂y an ('+x+', '+y+').',4*y,2*y,4*y+x,'Bei festem x ist die partielle Ableitung nach y gleich 4y. Setze '+y+' ein.')
    case 'mittelwert':return answers('Wie groß ist der Median von '+[x-1,x,x+2,x+7,x+12].join(', ')+'?',x+2,x,x+7,'Bei fünf sortierten Werten ist die dritte Zahl der Median.')
    case 'binomial':return answers('Bei '+x+' unabhängigen fairen Münzwürfen gibt es wie viele mögliche Reihenfolgen?',2**x,2**(x-1),2**(x+1),'Jeder Wurf verdoppelt die Zahl der Folgen. Zwei hoch '+x+' ergibt '+2**x+'.')
    case 'bedingt':return answers('Auf '+(x+y)+' grünen Karten sind '+x+' Sterne, höchstens einer pro Karte. Wie groß ist P(Stern ∣ grün) bei einer zufälligen Ziehung?',x+'/'+(x+y),x+'/'+(x+y+1),(x+y)+'/'+x,'Teile die '+x+' Treffer durch die Anzahl aller '+(x+y)+' grünen Karten.')
    case 'streuung':return answers('Alle Abweichungen einer Gruppe mit positiver Varianz werden mit '+x+' multipliziert. Welchen Faktor erhält die Varianz?',x*x,x,1,'Abweichungen werden quadriert. Der Faktor ist deshalb '+x+'² = '+x*x+'.')
    case 'ecke':return answers('Die Zielfunktion ist 3u + 2v. Welchen Wert hat sie bei ('+x+', '+y+')?',3*x+2*y,3*x+y,2*x+y,'Setze beide Koordinaten ein und addiere '+3*x+' und '+2*y+'.')
    case 'waerme':return answers('Ein Körper mit '+x+' kg und c = 500 J/(kg · K) wird um '+2*y+' K wärmer. Wie groß ist Q bei konstantem c ohne Phasenwechsel?',x*y+' kJ',2*x*y+' kJ',1000*x*y+' kJ','Multipliziere '+x+' · 500 · '+2*y+' und teile die Joule durch 1000. Das ergibt '+(x*y)+' Kilojoule.')
    case 'gegenstrom':{
      const k=x+10*y
      return answers('Am selben Ende eines Wärmetauschers sind es '+(60+k)+' °C und 60 °C. Welche Temperaturdifferenz liegt dort vor?',k+' K',(120+k)+' K',(60+k)+' K','Ziehe 60 vom größeren Wert ab. Die Differenz ist '+k+' Kelvin.')
    }
    case 'uebersetzung':return answers('Ein Getriebe halbiert die Drehzahl, dann drittelt es sie. Am Eingang zählst du '+6*x*y+' Runden. Wie viele sind es am Ausgang?',x*y,2*x*y,3*x*y,'Teile zuerst durch zwei und danach durch drei. Bei Gesamtübersetzung 6 bleiben '+x*y+' Runden.')
    case 'fraesen':return answers('Im Modell gibt es vier wirksame Zähne und 0,0'+x+' mm Vorschub pro Zahn. Wie viel ist das pro Runde?',x/25+' mm',x/100+' mm',x/10+' mm','Vier mal '+x+' Hundertstel sind '+4*x+' Hundertstel Millimeter pro Umdrehung.')
    case 'band':{
      const t=choose([2,3,4,5,6,10,12,15,20,30])
      return answers('Im laufenden Betrieb passiert alle '+t+' Sekunden ein Paket die Markierung. Wie viele sind es pro Minute?',60/t,60*t,120/t,'Teile 60 Sekunden durch die Zeit pro Paket. Es sind '+60/t+' Pakete pro Minute.')
    }
    case 'partiell':return answers('Für die partielle Integration wählst du u = '+x+'t. Wie lautet u′?',x,x+'t',2*x,'Die Ableitung eines linearen Terms ist sein Steigungsfaktor. Hier bleibt '+x+' übrig.')
    case 'trapez':return answers('Randhöhen '+x+' und '+(x+2*y)+', Breite 2. Wie groß ist die Trapezfläche?',2*(x+y),x+y,4*(x+y),'Die mittlere Höhe beträgt '+(x+y)+'. Multipliziere sie mit der Breite zwei.')
    case 'feld':return answers('Bestimme div F für F(x, y) = ('+x+'x, −'+y+'y).',x-y,x+y,x,'Die Ableitung der ersten Komponente nach x ist '+x+'. Die Ableitung der zweiten nach y ist −'+y+'. Addiere beide.')
    case 'doppelintegral':return answers('Die obere Kante eines Dreiecks liegt auf u + v = '+(x+y)+'. Wo endet der vertikale Streifen bei u = '+x+'?',y,x+y,2*x+y,'Stelle nach v um. An der eingesetzten Stelle bleibt '+(x+y)+' − '+x+' = '+y+'.')
    case 'plan':return answers('Drei Wege führen zum Ziel. Ein direkter Weg dauert '+(x+y+2)+' Minuten, die beiden anderen dauern '+x+' + '+y+' und '+(x+2)+' + '+(y+1)+' Minuten. Wie kurz ist der schnellste Weg?',(x+y)+' min',(x+y+2)+' min',(x+y+3)+' min','Addiere zuerst die Wegezeiten getrennt. Das Minimum ist '+(x+y)+' Minuten.')
    case 'linearkombi':return answers('Der Vektor b ist ('+x+', '+y+'). Wie lautet −2b?', '('+(-2*x)+', '+(-2*y)+')','('+2*x+', '+2*y+')','('+(-2*x)+', '+2*y+')','Multipliziere beide Komponenten mit minus zwei. Die Richtung kehrt sich um.')
    case 'quotientpolar':return answers('In der Polarform hat der Zähler den Winkel '+10*(x+y)+'° und der Nenner '+10*y+'°. Wohin zeigt der Quotient?',10*x+'°',(-10*x)+'°',10*(x+2*y)+'°','Subtrahiere die Winkel. Das ergibt '+10*x+' Grad.')
    case 'sinspitze':return answers('Was ist der kleinste Wert von '+x+' sin(2t) − '+y+'?',-x-y,x-y,-y,'Die Mittellinie liegt bei −'+y+'. Ziehe davon die Amplitude '+x+' ab.')
    case 'linsolve':return answers('Eine erweiterte Matrix hat die Zeilen (1, 1, '+x+') und (0, 0, '+y+'). Wie viele Lösungen gibt es?','Keine','Genau eine','Unendlich viele','Die zweite Zeile fordert 0 = '+y+'. Keine Wahl der Unbekannten erfüllt das.')
    case 'regel':return answers('Was ergibt (x + '+x+') /. {x -> '+y+'}?',x+y,y,x+y+1,'Ersetze x zuerst durch '+y+' und zähle dann '+x+' dazu.')
    case 'dichte':return answers('Ein Körper mit Dichte '+x+' g/cm³ hat ein Volumen von '+10*y+' cm³. Welche Masse hat er?',10*x*y+' g',10*y+' g',10*x*y+10+' g','Multipliziere '+x+' mit '+10*y+'. Die Volumeneinheiten kürzen sich heraus.')
    case 'koerner':return answers('Durch einen Schnitt verlaufen '+x+' parallele Korngrenzen von Rand zu Rand. Sie teilen das Rechteck in wie viele Streifen?',x+1,x,x+2,'Beginnend mit einem Bereich erzeugt jede neue, vollständig durchgehende Linie einen weiteren.')
    case 'bleibend':return answers('Eine 100 mm lange Probe hat unter Last '+(100+x+y)+' mm und danach '+(100+y)+' mm. Welche bleibende Dehnung hat sie?',y+' %',x+y+' %',100+y+' %','Nach Entlastung bleiben '+y+' mm zusätzlich. Teile durch 100 mm und rechne in Prozent um.')
    case 'verbund':return answers('Fasern und Matrix haben im Modell gleiche Volumenanteile. Ihre Module sind '+20*x+' und '+2*y+' GPa. Wie groß ist der Längsmodul?',10*x+y+' GPa',20*x+2*y+' GPa',10*x-y+' GPa','Nimm die Hälfte von beiden Werten und addiere die Beiträge. Du erhältst '+(10*x+y)+' GPa.')
    case 'stab':return answers('Ein Stab verlängert sich unter einer Kraft von '+x*y+' N um '+y+' mm. Wie groß ist k?',x+' N/mm',(x+1)+' N/mm',(x*2)+' N/mm','Teile die Zugkraft durch die Verlängerung. Du erhältst '+x+' Newton pro Millimeter.')
    case 'fallzeit':return answers('h(t) = '+(x*y)+' − '+x+' ln(cosh t). Welcher Wert von cosh t ergibt Höhe null?','exp('+y+')','exp('+(y+1)+')','exp(−'+y+')','Teile die Starthöhe durch '+x+'. Aus ln(cosh t) = '+y+' folgt cosh t = exp('+y+').')
    case 'tempowechsel':return answers('v(t) = '+(4*x)+' tanh t. Wie groß ist v′ bei Tempo '+(2*x)+'?',3*x,2*x,4*x,'Das Tempo liegt bei der Hälfte des Grenzwerts. Daher ist v′ = '+(4*x)+' · (1 − 1/4) = '+(3*x)+'.')
    case 'randtest':return answers('Welche Stelle liefert das größte f(t) = (t − '+x+')² im Intervall [0, '+(2*x+y)+']?',2*x+y,x,0,'Die Parabel öffnet sich nach oben. Der rechte Rand liegt '+(x+y)+' Einheiten vom Scheitel entfernt, links sind es nur '+x+'.')
    case 'sarrus':return answers('Welche Determinante hat die Matrix mit Zeilen (1, '+x+', 0), (0, 1, '+y+'), (1, 0, 1)?',1+x*y,1-x*y,x*y,'Abwärts erhältst du 1 + '+x+' · '+y+'. Alle drei aufsteigenden Produkte enthalten mindestens eine Null.')
    case 'vorzeichen':return answers('Wo ist (x + '+x+')/(x − '+y+') streng negativ?','−'+x+' < x < '+y,'x > '+y,'x < −'+x,'Zwischen der Nullstelle −'+x+' und der Polstelle '+y+' ist nur der Nenner negativ. Die Grenzen sind ausgeschlossen.')
    case 'rampe':return answers('Wie groß ist die Hangabtriebskraft bei '+(20*x)+' N Gewicht und 30° Neigung?',(10*x)+' N',(20*x)+' N',(5*x)+' N','Der Sinus von 30° ist ein Halb. Multipliziere diese Zahl mit der Gewichtskraft.')
    case 'federreihe':return answers('Zwei lineare Federn mit je '+(2*x)+' N/cm in Reihe. Wie groß ist die Ersatzsteifigkeit?',x+' N/cm',(4*x)+' N/cm',(2*x)+' N/cm','Bei gleicher Kraft verdoppelt sich die Verlängerung. Die Ersatzsteifigkeit ist halb so groß wie die einer einzelnen Feder.')
    case 'streckenlast':return answers('Eine gleichmäßige Streckenlast von '+x+' kN/m wirkt von x = '+y+' m bis x = '+(y+3)+' m. Wie groß ist die Ersatzkraft?',(3*x)+' kN',(x*(y+3))+' kN',(2*x)+' kN','Die belastete Länge beträgt '+(y+3)+' m − '+y+' m = 3 m. Multipliziere die Länge mit der Streckenlast.')
    case 'hydraulik':return answers('Ein idealer Ausgangskolben hat die '+x+'-fache Eingangsfläche. Welche Kraft entsteht bei '+(y*10)+' N Eingangskraft?',(10*x*y)+' N',(10*y)+' N',(20*x*y)+' N','Beide Kolben erfahren dieselbe Druckänderung. Das Flächenverhältnis entspricht dem Kraftverhältnis.')
    case 'gas':return answers('Ein ideales Gas hat '+(2*x)+' bar Absolutdruck bei '+y+' l. Welcher Druck entsteht bei '+(2*y)+' l und konstantem n und T?',x+' bar',(2*x)+' bar',(4*x)+' bar','Das Volumen verdoppelt sich. Für konstantes p · V muss sich der Absolutdruck halbieren.')
    case 'skalar':return answers('Was ergibt {'+x+', 2, 0} . {3, '+y+', 1} in Mathematica?',3*x+2*y,3*x,3*x+2*y+1,'Der Punkt bildet das Skalarprodukt. Addiere '+(3*x)+' und '+(2*y)+'. Der dritte Beitrag ist null.')
    case 'jordan':return answers('A hat die Zeilen (1, '+x+') und (0, 1). Was steht in A⁻¹ rechts oben?',-x,x,0,'Ziehe das '+x+'-Fache der zweiten Zeile von der ersten ab. Auf der rechten Seite entsteht dabei der Eintrag −'+x+'.')
    case 'zielmenge':return answers('Welche Bildmenge hat '+x+' + exp(−t) für reelles t?','('+x+', ∞)','['+x+', ∞)','(0, ∞)','Der positive Exponentialterm kann jeden Wert größer als null annehmen. Die Verschiebung um '+x+' hebt auch die untere Grenze um '+x+' an. Sie bleibt offen.')
    case 'wellenbild':return answers('Das Maximum einer Schwingung liegt bei '+(x+y)+', das Minimum bei '+(y-x)+'. Wie groß ist die Amplitude?',x,2*x,3*x,'Die Spannweite beträgt '+(2*x)+'. Die Amplitude ist halb so groß.')
    case 'fixpunkt':return answers('Die stetige Funktion g mit g(0) = '+x+' und g(1) = −'+y+' fällt streng. Wie viele Nullstellen hat sie in [0, 1]?',1,0,2,'Der Vorzeichenwechsel sichert mindestens eine Nullstelle. Eine streng fallende Funktion kann denselben Wert nicht zweimal treffen.')
    case 'produktzeichen':return answers('Was liefert Product[(k + 1)/k, {k, 1, '+x+'}]?',x+1,x,2*x,'Zwischen erstem Nenner und letztem Zähler fällt jeder Wert durch Kürzen weg. Es bleibt '+(x+1)+'/1.')
    case 'umstellen':return answers('Welches x liefert y = '+x+' in y = '+(x+1)+'x/(1 + x)?',x,x+1,-x,'Multipliziere mit 1 + x und fasse zusammen. Rechts bleibt genau ein x stehen.')
    case 'kompass':return answers('Du gehst '+(x*3)+' km nach Westen und '+(x*4)+' km nach Norden. Wie weit ist der Start entfernt?',(x*5)+' km',(x*7)+' km',x+' km','Bilde die Wurzel aus der Summe der beiden Quadrate. Die Strecken bilden ein skaliertes 3-4-5-Dreieck.')
    case 'schatten':return answers('Ein Strahl trifft den Boden bei z = 0. Es gilt z(t) = '+(x*y)+' − '+x+'t. Wie groß ist t?',y,y+1,-y,'Setze die Höhe null und teile '+(x*y)+' durch '+x+'. Die positive Zeit liegt auf dem Strahl.')
    case 'kofaktor':return answers('Erste Zeile (0, '+x+', 0). Die Unterdeterminante zum mittleren Eintrag ist '+y+'. Was ergibt det A?',-x*y,x*y,0,'Die mittlere Position in Zeile eins hat den Vorzeichenfaktor −1. Daher ergibt sich −'+x+' · '+y+'.')
    case 'faktor':return answers('p(−'+x+') = 0. Welcher Ausdruck teilt das Polynom p garantiert ohne Rest?','x + '+x,'x − '+x,'x + '+(x+1),'Zum Wert −'+x+' gehört der Linearfaktor x − (−'+x+'). Das doppelte Minus wird zu Plus.')
    case 'diskriminante':return answers('Für welches positive b hat x² + bx + '+x*x+' genau eine reelle Nullstelle?',2*x,x,3*x,'Die Diskriminante b² − '+4*x*x+' muss null sein. Wähle die positive Wurzel.')
    case 'cosnull':{
      const k=15*x
      return answers('Welcher andere Winkel in [0°, 360°) hat denselben Kosinus wie '+k+'°?',(360-k)+'°',(180-k)+'°',(k+15)+'°','Spiegle den Punkt an der waagrechten Achse. Ziehe dazu '+k+'° von 360° ab.')
    }
    case 'cosh':return answers('Was ergibt cosh²('+x+') − sinh²('+x+')?',1,0,x,'Die Differenz der Quadrate ergibt cosh('+x+' − '+x+'). Der Hyperbelkosinus von null ist eins.')
    case 'saettigung':return answers('g′ = g · (1 − g/'+(4*x)+'). Bei welchem g wird die Steigung maximal?',2*x,x,4*x,'Die Steigung ist eine nach unten geöffnete Parabel in g. Ihr Scheitel liegt genau zwischen 0 und '+4*x+'.')
    case 'wegzeit':return answers('Der Ort sinkt in '+x+' s von '+(x*y+y)+' m auf '+y+' m. Bestimme die mittlere Geschwindigkeit.',-y+' m/s',y+' m/s',-(x*y)+' m/s','Endwert minus Startwert ergibt −'+(x*y)+' m. Teile die Ortsänderung durch '+x+' Sekunden.')
    case 'ast':return answers('Ein Stamm ist '+x+' m lang, zwei Äste je '+y+' m. Der Stamm kostet 6 je Meter, jeder Ast 5 je Meter. Wie hoch sind die Gesamtkosten?',6*x+10*y,6*x+5*y,12*x+10*y,'Für den Stamm rechnest du 6 · '+x+'. Die zwei Äste kosten zusammen 2 · 5 · '+y+'.')
    case 'spiegelweg':return answers('Der Weg von (0, '+x+') nach ('+(3*y)+', '+(2*x)+') soll die x-Achse berühren. Welche x-Koordinate minimiert seine Länge?',y,2*y,3*y,'Spiegle den ersten Punkt nach unten. Der Höhenanteil bis zur Achse ist ein Drittel. Nimm deshalb ein Drittel von '+(3*y)+'.')
    case 'kanal':return answers('Vier Streifen sind je '+x+' Einheiten breit. Zwei sind senkrecht, zwei bilden einen flachen Boden. Wie groß ist die Querschnittsfläche?',2*x*x,x*x,4*x*x,'Das Rechteck ist '+(2*x)+' Einheiten breit und '+x+' Einheiten hoch.')
    case 'randwelle':return answers('Das Polynom p ist gerade und p('+x+') = '+y+'. Was ergibt p(−'+x+')?',y,-y,0,'Die Spiegelung an der senkrechten Achse verändert den Funktionswert nicht. Es gilt p(−x) = p(x).')
    case 'disziplin':return answers('Ein Wagen mit '+x+' kg beschleunigt geradlinig mit '+(y+1)+' m/s². Betrag der resultierenden Kraft?',x*(y+1)+' N',x*(y+2)+' N',2*x*(y+1)+' N','Multipliziere Masse und Beschleunigung. Ein Kilogramm mal Meter pro Sekunde zum Quadrat entspricht einem Newton.')
    case 'umlenken':return answers('Zwei Seilkräfte von je '+x+' N stehen im rechten Winkel. Wie groß ist ihre Vektorsumme?',x+'√2 N',2*x+' N',x+' N','Die beiden gleich langen Pfeile bilden die Seiten eines Quadrats. Multipliziere die Seitenlänge mit √2.')
    case 'paar':return answers('Kräftepaar mit je '+(10*x)+' N bei '+(10*y)+' cm Abstand der Wirkungslinien. Betrag des Moments?',x*y+' N·m',2*x*y+' N·m',100*x*y+' N·m','Rechne die Zentimeter in Meter um und multipliziere den Abstand mit dem Betrag einer Einzelkraft.')
    case 'lager':return answers('Ein ebener Balken hat ein Festlager und '+x+' ideale Loslager. Wie viele unbekannte Reaktionsgrößen gibt es?',x+2,x+1,x+3,'Das Festlager liefert zwei Kraftkomponenten. Jedes Loslager steuert eine weitere bei. Die Anzahl allein beweist keine Stabilität.')
    case 'gelenk':return answers('Ein Gelenk übt auf A die Kraft ('+x+', −'+y+') N aus. Wie wirkt es auf B?','(−'+x+', '+y+') N','('+x+', '+y+') N','(−'+x+', −'+y+') N','Am anderen Teil wirken beide Komponenten in Gegenrichtung.')
    case 'profil':return answers('Zwei gleich große Teilflächen haben Schwerpunkthöhen '+x+' und '+(x+2*y)+' cm. Gesamthöhe des Schwerpunkts?',(x+y)+' cm',x+' cm',(x+2*y)+' cm','Bei gleichen Flächen nimmst du den Mittelwert beider Höhen.')
    case 'steiner':return answers('Ein Rechteck hat die Fläche '+(2*y)+' cm². Neuer Abstand zur parallelen Schwerpunktachse '+x+' cm. Bestimme nur den Zusatz A · d².',(2*y*x*x)+' cm⁴',(2*y*x)+' cm⁴',(4*y*x*x)+' cm⁴','Quadriere zuerst den senkrechten Abstand '+x+' cm. Multipliziere dann mit der Querschnittsfläche.')
    case 'biegung':return answers('Bei reiner elastischer Biegung ist der Spannungsbetrag oben '+(3*x)+' MPa. Wie groß ist er bei einem Drittel des Abstands zur neutralen Achse auf derselben Seite?',x+' MPa',3*x+' MPa',2*x+' MPa','Der Spannungsbetrag ist proportional zum Abstand. Bei einem Drittel des Abstands bleibt ein Drittel des Werts.')
    case 'torsion':return answers('Elastische Torsion eines runden Vollstabs. Bei R tritt τ = '+(4*x)+' MPa auf. Wie groß ist τ bei R/2?',2*x+' MPa',4*x+' MPa',x+' MPa','Vom Mittelpunkt zum Rand wächst der Betrag linear. Bei halbem Radius hat er die halbe Größe.')
    case 'spaltfeder':return answers('Spalt '+y+' mm, Gesamtweg '+(x+y)+' mm. Welchen Kraftbeitrag liefert die zweite Feder mit 3 N/mm?',3*x+' N',3*(x+y)+' N',x+' N','Ziehe zuerst den Spalt ab. Die verbleibenden '+x+' mm werden mit 3 N/mm multipliziert.')
    case 'innen':return answers('Wie viele Atome zählen anteilig zu '+x+' konventionellen krz-Zellen mit je einem Atom pro Gitterpunkt?',2*x,4*x,9*x,'Pro Zelle zählen ein Beitrag aus den Ecken und einer aus der Mitte. Multipliziere die Zahl der Zellen mit zwei.')
    case 'packung':return answers('Die Flächendiagonale einer kfz-Zelle misst '+(100*x)+' pm. Wie groß ist der Radius im Kugelmodell?',25*x+' pm',50*x+' pm',100*x+' pm','Vier Radien passen auf die Flächendiagonale. Teile durch vier.')
    case 'versetzung':{
      const names=['Leerstelle','Stufenversetzung','Korngrenze']
      const n=int(0,2)
      return answers('Welche Art von Gitterfehler ist '+['eine Leerstelle','eine Stufenversetzung','eine Korngrenze'][n]+'?',n+'D',(n+1)%3+'D',(n+2)%3+'D',names[n]+' steht hier für einen '+['Punktfehler','Linienfehler','Flächenfehler'][n]+'.')
    }
    case 'quer':return answers('Die einachsige Längsdehnung beträgt '+x+' ‰. Bei ν = 0,25 ist die Querdehnung im elastischen Modell wie groß?',-x/4+' ‰',x/4+' ‰',-x+' ‰','Multipliziere die Längsdehnung mit −0,25. Das Minuszeichen steht für die Abnahme der Breite.')
    case 'zugmaximum':return answers('Die Höchstkraft beträgt '+(x*y)+' kN. Anfangsquerschnitt '+(y*10)+' mm². Zugfestigkeit?',100*x+' MPa',10*x+' MPa',1000*x+' MPa','Wandle zuerst in Newton um. Dann ergibt die Division durch den Anfangsquerschnitt die Zugfestigkeit in Megapascal.')
    case 'reellimag':return answers('Imaginärteil von ('+x+' − '+y+'i)²?',-2*x*y,2*x*y,-x*y,'Der gemischte Term ist zweimal '+x+' mal (−'+y+') mal i. In die Antwort kommt nur der reelle Faktor.')
    case 'normalweg':return answers('Die Lücke zur Wand ist '+x*y+' m. Sie schrumpft um '+x+' m je Sekunde. Dauer?',y+' s',(y+1)+' s',(x*y+y)+' s','Der senkrechte Abstand geteilt durch seine Abnahme je Sekunde ergibt '+y+' Sekunden.')
    case 'spiegelebene':return answers('Spiegle einen Punkt mit z = '+(x+y)+' an der Ebene z = '+x+'. Welchen z-Wert erhältst du?',x-y,x,x+y,'Gehe von der Spiegelebene noch einmal '+y+' Schritte nach unten. Die Ebene halbiert den Verbindungsweg.')
    case 'bruchrest':return answers('Rest bei Division von x² + '+y+' durch x − '+x+'?',x*x+y,x*x,x*x-y,'Setze die Nullstelle des linearen Teilers in x² + '+y+' ein. Du erhältst '+(x*x+y)+'.')
    case 'monoton':return answers('Wo hat f(t) = (t − '+x+')³ eine waagerechte Tangente?',x,-x,0,'Die Ableitung 3(t − '+x+')² ist ausschließlich bei t = '+x+' gleich null. Die Funktion bleibt streng steigend.')
    case 'logiktest':{const k=int(2,5);return answers('Wie viele Zeilen braucht die vollständige Wahrheitstabelle für '+k+' unabhängige Aussagen?',2**k,2**(k-1),2**(k+1),'Jede weitere Aussage verdoppelt die Zahl der Belegungen. Das ergibt zwei hoch '+k+'.')}
    case 'gradmass':{const k=choose([2,3,4,5,6,9,10,12,18]);return answers('Wie viele Grad entsprechen π/'+k+'?',180/k+'°',360/k+'°',90/k+'°','π im Bogenmaß entspricht 180°. Teile 180 durch '+k+'.')}
    case 'annehmen':return answers('Vereinfache √((t − '+x+')²) für t < '+x+'.',x+' − t','t − '+x,'t + '+x,'t − '+x+' ist negativ. Der Betrag kehrt sein Vorzeichen um.')
    case 'wertemenge':return answers('Welche Höhe fehlt im Bild von '+x+' + '+y+'/t für reelle t ≠ 0?',x,-x,0,'Der Bruch '+y+'/t kann nie null werden. Jede andere Höhe lässt sich durch Auflösen nach t erreichen.')
    case 'messfolge':return answers('Differences[{0, '+x+', '+(2*x+y)+'}] liefert welche Liste?', '{'+x+', '+(x+y)+'}', '{'+x+', '+(2*x+y)+'}', '{'+(x+y)+', '+x+'}', 'Ziehe jeweils den vorigen Wert ab. Die beiden Differenzen sind '+x+' und '+(x+y)+'.')
    case 'strahl':return answers('Ein Strahl trifft mit Richtung ('+x+', −'+y+') auf y = 0. Neue Richtung?', '('+x+', '+y+')', '(−'+x+', '+y+')', '(−'+x+', −'+y+')','Am waagerechten Spiegel ändert nur die Komponente senkrecht zur Fläche ihr Vorzeichen.')
    case 'impedanz':return answers('Welches Produkt erhältst du aus '+x+' + '+y+'i und der konjugierten Zahl?',x*x+y*y,x*x-y*y,x*x+y*y+1,'Das Produkt ist die Summe der beiden Quadrate. Die gemischten Terme fallen weg.')
    case 'wuerfelwinkel':{const k=int(91,179);return answers('Zwei Richtungsvektoren bilden '+k+'°. Kleinerer Geradenwinkel?',180-k+'°',k+'°',181-k+'°','Bei einem stumpfen Winkel nimmst du den Ergänzungswinkel. Ziehe '+k+'° von 180° ab.')}
    case 'dreipunkte':return answers('Wo trifft '+x+'u + v + z = '+(x*y)+' die u-Achse?', 'u = '+y,'u = '+x*y,'u = '+(-y),'Auf der u-Achse sind v und z gleich null. Teile die rechte Seite durch '+x+'.')
    case 'wurzelh':return answers('Steigung von √x an der Stelle '+x*x+'?', '1/'+(2*x),'1/'+x,'1/'+(2*x+1),'Setze in 1/(2√x) ein. Die Wurzel ist '+x+', der Nenner also '+(2*x)+'.')
    case 'rundtisch':{const k=int(4,7),f=[1,1,2,6,24,120,720,5040];return answers(k+' verschiedene Personen sitzen im Kreis. Nur Drehungen zählen als gleich. Wie viele Anordnungen?',f[k-1],f[k],f[k-1]/2,'Halte eine Person fest. Die übrigen '+(k-1)+' ordnest du in '+f[k-1]+' Reihenfolgen an.')}
    case 'teile':return answers('Was ergibt m[[2, 1]] für m = {{1, 0}, {'+x+', '+(x+y)+'}}?',x,1,x+y,'Zuerst die zweite Zeile auswählen. Ihr erster Eintrag ist '+x+'.')
    case 'scheinloesung':return answers('Welche Zahl erfüllt √(t + '+(x*x-x)+') = t?',x,1-x,0,'Die rechte Seite muss nichtnegativ sein. Nur bei '+x+' gibt es eine Übereinstimmung. Die Wurzel aus '+x*x+' ist '+x+'.')
    case 'entwicklung':return answers('Ziel x = '+(x+y)+', Entwicklung um '+x+'. Was ist h?',y,-y,x+y,'Berechne h als Differenz aus Ziel und Entwicklungsstelle. Der Schritt beträgt '+y+'.')
    case 'zeiger':return answers('Amplitude von '+3*x+' sin(t) − '+4*x+' cos(t)?',5*x,7*x,x,'Die Koeffizienten bilden ein skaliertes Dreieck mit den Seiten 3, 4 und 5. Der Betrag ist '+5*x+'.')
    case 'doppelwinkel':{const k=int(2,7);return answers('Wie groß ist cos(2t) bei sin(t) = 1/'+k+'?',(k*k-2)+'/'+(k*k),(k*k-1)+'/'+(k*k),'-1/'+k,'Aus 1 − 2 sin²(t) wird 1 − 2/'+(k*k)+'. Kürze das Ergebnis bei Bedarf.')}
    case 'einmal':{const k=int(3,8);return answers('Wie viele verschiedene Werte hat die Liste Join[Range['+k+'], {'+k+', 1}]?',k,k+2,k-1,'Die Zahlen von 1 bis '+k+' sind schon vollständig enthalten. Beide angehängten Werte wiederholen sich.')}
    case 'restzyklus':{const k=int(1,9),rest=2*k%10;return answers('Dein Dezimalrest ist 0,'+k+'. Welcher Rest folgt nach einem Schritt zum Dualbruch?',rest/10,k/10,1+rest/10,'Verdopple zuerst. Trenne dann die Vorkommastelle ab. Die neue Nachkommastelle lautet '+rest+'.')}
    case 'achsmoment':return answers('Moment (0, '+(5*x)+', 0) Nm. Welchen Wert hat es um die Richtung (0, 3, 4)?',3*x+' Nm',4*x+' Nm',5*x+' Nm','Multipliziere die zweite Komponente mit 3/5. Die Richtung hat vor dem Normieren die Länge fünf.')
    case 'hauptwinkel':{const k=x;return answers('Welcher Hauptwinkel im Bereich (−π, π] gehört zu '+(2*k-1)+'π/'+k+'?','−π/'+k,'π/'+k,'−'+(2*k-1)+'π/'+k,'Ziehe eine ganze Umdrehung von '+(2*k)+'π/'+k+' ab. So bleibt −π/'+k+'.')}
    case 'preisgrenze':return answers('Bei welchem p ist p('+3*x+' − p)² auf [0, '+3*x+'] am größten?',x,3*x,2*x,'Die Ableitung ist ('+3*x+' − p)('+3*x+' − 3p). Beide Randwerte sind null. Bei p = '+x+' liegt das innere Maximum.')
    default:return null
  }
}
