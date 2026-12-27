const paths = {
  home:'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  feed:'M6 3.5h12a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5ZM10 8l6 4-6 4Z',
  topics:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  save:'M6 3.5h12a1 1 0 0 1 1 1v16l-7-4.6-7 4.6v-16a1 1 0 0 1 1-1Z',
  progress:'M3 20h18 M5 16v-5m7 5V4m7 12V8',
  next:'m6 9 6 6 6-6',prev:'m6 15 6-6 6 6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
  arrow:'M4 12h16m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',
  sound:'M11 4 5 9H2v6h3l6 5z M15 8a6 6 0 0 1 0 8 M18 5a10 10 0 0 1 0 14',
  muted:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',
  play:'M6 4v16l14-8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  redo:'M4 10a8.6 8.6 0 1 1 .8 7M4 4v6h6',
  book:'M12 6C8 3 6 3 2 4v15c4-1 6-1 10 2 4-3 6-3 10-2V4c-4-1-6-1-10 2zm0 0v15',
  quiz:'M5 3.5h14A2.5 2.5 0 0 1 21.5 6v10A2.5 2.5 0 0 1 19 18.5H9L4 22v-3.7A2.5 2.5 0 0 1 2.5 16V6A2.5 2.5 0 0 1 5 3.5Z M9.5 8.5a2.55 2.55 0 1 1 4.3 1.8c-1.3.85-1.8 1.1-1.8 2.1M12 15v.01',
  check:'m4 12 5 5L20 6',share:'M12 15V3m-5 5 5-5 5 5 M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6',
  search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 5 5.5 6',
  copy:'M9 8h11v13H9z M5 16H3V3h11v2',
  spark:'m14 2-10 12h7l-1 8 10-12h-7z',
  shuffle:'M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3',
  full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  gear:'M9 3h6l.5 2.2 2 1.2 2-.6 3 5-1.8 1.5v1.2l1.5 1.5-2.9 4.6-2.2-.8-1.9 1.1-.6 2H9.4l-.6-2-2-1.1-2.1.8L2 15l1.4-1.5v-1.7L2 10.1l2.5-4.3 2 .6 2-1.2zM15.5 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
  down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',menu:'M4 6h16M4 12h16M4 18h16',
  calc:'M5 3h14v18H5zM8 7h8m-8 5h.2M12 12h.2M16 12h.2M8 16h.2m3.8 0h.2m3.8 0h.2',
  link:'M9 15l6-6m-2-3 2-2a4.25 4.25 0 0 1 6 6l-3 3a4.25 4.25 0 0 1-5.8.2M11 18l-2 2a4.25 4.25 0 1 1-6-6l3-3a4.25 4.25 0 0 1 5.8-.2'
}
export function icon(name, size=22, solid=false){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
}
