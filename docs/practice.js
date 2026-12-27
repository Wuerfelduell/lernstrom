import {randomFrom} from './engine.js'
const fmt=x=>String(x).replaceAll('-','−').replaceAll('.',',')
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
    default:return null
  }
}
