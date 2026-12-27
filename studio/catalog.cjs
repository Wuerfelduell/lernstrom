const fs = require('node:fs')
const path = require('node:path')
const folder = path.join(__dirname, 'lessons')
const units = require('./units.json')
const records=dir=>fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort().flatMap(n=>require(path.join(dir,n)))
const bodies=records(folder)
const quizzes=records(path.join(__dirname,'quizzes'))
if(new Set(quizzes.map(q=>q.id)).size!==quizzes.length||quizzes.some(q=>!bodies.find(l=>l.id===q.id)))throw Error('Unexpected quiz')
const lessons=bodies.map(l=>{
  const q=quizzes.find(q=>q.id===l.id)
  return q?{...l,quiz:{...q,start:l.seconds},seconds:Number((l.seconds+q.duration).toFixed(2))}:l
})
const palettes = {
  mint:   ['#64f8d2','#ad99ff','#ffbf71','#0d3a38','#173355'],
  violet: ['#c5a5ff','#59f6cf','#ffc575','#332159','#112e46'],
  amber:  ['#ffd67d','#68eddb','#ff958b','#422c30','#183346'],
  coral:  ['#ff9182','#83e9ff','#fed77b','#4a2035','#1b3050'],
  blue:   ['#73d9ff','#bcadff','#ffe38c','#133758','#2b1f48']
}
module.exports = {lessons, units, palettes}
