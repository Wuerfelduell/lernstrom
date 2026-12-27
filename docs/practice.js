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
    default:return null
  }
}
