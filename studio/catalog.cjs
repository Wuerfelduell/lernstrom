const fs = require('node:fs')
const path = require('node:path')
const folder = path.join(__dirname, 'lessons')
const units = require('./units.json')
const lessons = fs.readdirSync(folder).filter(n => n.endsWith('.json')).sort().flatMap(n => require(path.join(folder, n)))
const palettes = {
  mint:   ['#64f8d2','#ad99ff','#ffbf71','#0d3a38','#173355'],
  violet: ['#c5a5ff','#59f6cf','#ffc575','#332159','#112e46'],
  amber:  ['#ffd67d','#68eddb','#ff958b','#422c30','#183346'],
  coral:  ['#ff9182','#83e9ff','#fed77b','#4a2035','#1b3050'],
  blue:   ['#73d9ff','#bcadff','#ffe38c','#133758','#2b1f48']
}
module.exports = {lessons, units, palettes}
