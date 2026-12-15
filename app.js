// Name, repository, category, Portuguese and English summaries
const projects = [
  ["Mercy", "mercy", "Astronomia", "Explore a órbita de Mercúrio, seu relógio planetário e seus extremos térmicos.", "Explore Mercury’s orbit, planetary clock and extreme temperatures."],
  ["Morvat 4", "morvat-4", "Ferramentas", "Analise código Python legado em um painel local de auditoria estática.", "Inspect legacy Python code in a local static analysis dashboard."],
  ["Constellation", "ara1001", "Agentes", "Reúna conversas de várias plataformas em uma única caixa de entrada.", "Bring conversations from multiple platforms into a single inbox."],
  ["Optima", "ara304", "Agentes", "Visualize restrições e encontre a solução ótima de problemas lineares em duas variáveis.", "Plot constraints and find the best solution to two-variable linear programs."],
  ["Pulse", "ara426", "Agentes", "Acompanhe a disponibilidade e a latência de sites e APIs ao longo do tempo.", "Track website and API uptime and latency over time."],
  ["ARA 300", "ara300", "Agentes", "Resolva equações de primeiro e segundo grau passo a passo.", "Solve linear and quadratic equations step by step."],
  ["ARA 301", "ara301", "Agentes", "Investigue conjuntos de dados com estatística descritiva e probabilidade.", "Explore datasets using descriptive statistics and probability."],
  ["ARA 424", "ara424", "Agentes", "Compare fontes e argumentos a favor e contra uma alegação.", "Compare sources and weigh the evidence for and against a claim."],
  ["Cloud Publisher", "ara421", "Agentes", "Valide a estrutura de um ZIP e publique o projeto no GitHub.", "Check a ZIP archive’s structure and publish the project to GitHub."],
  ["ARA 34", "ara34", "Agentes", "Organize estudos de programação e hábitos enquanto acompanha F1 e futebol.", "Organize coding practice and habits alongside F1 and football."],
  ["Nexo", "ara225", "Agentes", "Organize pendências por prazo e identifique o que vence hoje.", "Sort tasks by deadline and see what’s due today."],
  ["ARA 427", "ara427", "Agentes", "Transforme uma lista longa de tarefas em um plano para o dia.", "Turn a long task list into a plan for the day."],
  ["Mary", "mary", "Astronomia", "Descubra quanto tempo um sinal leva para chegar a Marte.", "Find out how long it takes a signal to reach Mars."],
  ["Tarja", "tarja", "Ferramentas", "Remova informações sensíveis de PDFs e confira o resultado exportado.", "Remove sensitive information from PDFs and review the exported file."],
  ["TrendLab", "ara309", "Agentes", "Explore tendências em séries temporais com o ARA 309, desenvolvido em Go.", "Explore time series trends with ARA 309, built in Go."],
  ["Earthy", "earthy", "Ferramentas", "Registre encontros com a natureza em um diário de campo pessoal.", "Record encounters with nature in a personal field journal."],
  ["Jupy", "jupy", "Astronomia", "Simule as órbitas das quatro grandes luas de Júpiter.", "Simulate the orbits of Jupiter’s four largest moons."],
  ["Lápida", "lapida", "Ferramentas", "Limpe e padronize dados de arquivos CSV localmente.", "Clean and standardize CSV data locally."],
  ["Veny", "veny", "Astronomia", "Compare a força da gravidade em Vênus e em outros mundos.", "Compare the pull of gravity on Venus and other worlds."],
  ["CountLab", "ara306", "Agentes", "Resolva problemas de combinatória e probabilidade discreta com o ARA 306.", "Work through combinatorics and discrete probability with ARA 306."],
  ["Torna", "torna", "Ferramentas", "Teste a restauração de backups ZIP e verifique a integridade de cada arquivo.", "Test ZIP backup recovery and check the integrity of each file."],
  ["Nepty", "nepty", "Astronomia", "Investigue a órbita retrógrada de Tritão ao redor de Netuno.", "Investigate Triton’s retrograde orbit around Neptune."],
  ["Molde", "molde", "Ferramentas", "Defina regras para gerar tabelas com dados fictícios reproduzíveis.", "Define rules to generate reproducible tables of synthetic data."],
  ["Ury", "ury", "Astronomia", "Percorra o ano de Urano e observe como a inclinação do planeta afeta as estações.", "Travel through a year on Uranus and see how its tilt shapes the seasons."],
  ["Saty", "saty", "Astronomia", "Explore os anéis de Saturno e veja como as estações mudam a perspectiva.", "Explore Saturn’s rings and watch the viewing angle shift with the seasons."],
  ["Cadência", "cadencia", "Ferramentas", "Visualize as pausas da sua gravação e ouça os cortes antes de exportar.", "See the pauses in a recording and listen to your edits before exporting."],
  ["Regressa", "ara432", "Agentes", "O ARA 432 transforma alterações no Git em cenários de teste priorizados.", "ARA 432 turns Git changes into prioritized test scenarios."],
  ["Moony", "moony", "Astronomia", "Acompanhe as fases da Lua e registre observações do céu.", "Follow the phases of the Moon and log your observations."],
  ["Faro", "faro", "Ferramentas", "Encontre arquivos duplicados e fotos parecidas no computador.", "Find duplicate files and visually similar photos on your computer."],
  ["Pulso", "pulso", "Ferramentas", "Organize assinaturas e acompanhe cobranças mensais e anuais.", "Organize subscriptions and track monthly and annual bills."],
  ["Sentinel HUD", "sentinelhud", "Ferramentas", "Monitore Git, dependências e alertas de credenciais em um painel.", "Monitor Git activity, dependencies and exposed credentials in one dashboard."],
  ["Clipboard Ninja", "clipboard-ninja", "Ferramentas", "Busque textos e imagens no histórico da área de transferência do Linux.", "Search text and images in your Linux clipboard history."],
  ["RepoDNA", "ara429", "Agentes", "Mapeia a arquitetura e as dependências de um repositório.", "Map the architecture and dependencies of a repository."],
  ["Sunny", "sunny", "Ferramentas", "Um explorador de arquivos inspirado no Sol.", "Browse files in a Sun-inspired file explorer."],
  ["Joyce", "joyce", "Jogos", "Uma aventura escolar em pixel art com missões e minijogos.", "Explore a pixel art school filled with quests, characters and minigames."],
  ["LeakGuard", "leakguard", "Ferramentas", "Identifica segredos que podem ter escapado para o código.", "Spot secrets accidentally left in source code."],
  ["ARA 303", "ara303", "Agentes", "Um agente de matemática dedicado ao cálculo.", "Explore calculus with a dedicated math agent."],
  ["ARA 27", "ara27", "Agentes", "Bot para pesquisar e criar figurinhas pelo WhatsApp.", "Search for information and make stickers on WhatsApp."],
]
const list = document.querySelector('#list')
const filters = document.querySelector('#filters')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const search = document.querySelector('input')
const layout = document.querySelector('#layout')
const count = document.querySelector('output')
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
let category = 'Todos'
const labels={Todos:'All',Astronomia:'Astronomy',Ferramentas:'Tools',Agentes:'Agents',Jogos:'Games'}
const toggle=document.querySelector('#lang')
const url=new URL(location.href)
let language=url.searchParams.get('lang')
if(!['pt','en'].includes(language)){
  try { language=localStorage.getItem('language') } catch {}
}
let english=language==='en'
const label=type=>english?labels[type]:type
const copy={
  'nav a:first-child':'Projects','nav a:nth-child(2)':'About',
  '.intro small':'<i></i> Software developer',
  '.intro p':'I build tools for developers, AI agents and games for curious explorers.',
  'figcaption':'Fig. 01 / Torus knot',
  '#projetos small':'01 / Selected work','#projetos h2':'Projects<span>.</span>',
  '#layout':'Compact list','#sobre small':'02 / About',
  '#sobre h2':'Behind the code<span>.</span>',
  '#sobre p':'I’m allyxzs. I like turning repetitive tasks into simple tools. In the ARA series, I explore how agents can help us understand code and solve math problems.',
  '#sobre p+p':'I also code for fun. In Joyce, I traded the terminal for a school filled with characters, quests and minigames.',
  'footer a':'Back to top ↑'
}
const translations=Object.entries(copy).map(([selector,en])=>{
  const el=document.querySelector(selector)
  return [el,el.innerHTML,en]
})
function applyLanguage(){
  document.documentElement.lang=english?'en':'pt-BR'
  document.title=english?'allyxzs — Software portfolio':'allyxzs — Portfólio de software'
  for(const [el,pt,en] of translations) el.innerHTML=english?en:pt
  document.querySelector('.intro .cta').textContent=(english?'View ':'Ver ')+projects.length+(english?' projects ↓':' projetos ↓')
  document.querySelector('#sobre .cta').firstChild.nodeValue=english?'All repositories ':'Todos os repositórios '
  document.querySelector('.mark').setAttribute('aria-label',english?'Home':'Início')
  canvas.setAttribute('aria-label',english?'Abstract black line sculpture':'Escultura abstrata em linhas pretas')
  search.placeholder=english?'Search projects…':'Buscar projetos…'
  search.setAttribute('aria-label',search.placeholder)
  toggle.textContent=english?'PT':'EN'
  toggle.lang=english?'pt-BR':'en'
  toggle.setAttribute('aria-label',english?'Mudar para português':'Switch to English')
  for(const btn of filters.children) btn.textContent=label(btn.dataset.type)
  render()
}
toggle.onclick=()=>{
  english=!english
  const lang=english?'en':'pt'
  try {localStorage.setItem('language',lang)} catch {}
  const current=new URL(location.href)
  current.searchParams.set('lang',lang)
  try {history.replaceState(null,'',current)} catch {}
  applyLanguage()
  control.setAttribute('aria-label',running?(english?'Pause animation':'Pausar animação'):(english?'Play animation':'Iniciar animação'))
}


// Each poster uses the same ink and a different geometric motif.
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const covers = {
  mercy: '<circle r="29" fill="currentColor"/>'+repeat(8,i=>`<ellipse transform="rotate(-18)" rx="${55+9*i}" ry="${35+2*i}"/>`)+'<circle cx="111" cy="-41" r="9" fill="currentColor"/>',
  'morvat-4': repeat(15,i=>`<path transform="translate(${i*9-63} 0)" d="M-42 50V-50L0 12L42 -50V50"/>`),
  ara1001: repeat(12,i=>`<g transform="rotate(${30*i})"><circle cy="-60" r="6" fill="currentColor"/><path d="M0 -60L52 30H-52Z"/></g>`),
  ara304: repeat(14,i=>`<path d="M-98 ${60-i*9}L${90-i*9} 60L95 -60Z"/>`),
  ara426: repeat(8,i=>`<path transform="translate(0 ${i*4-14})" d="M-126 0H-52L-28 -50L0 50L24 -32L42 0H126"/>`),
  ara300: repeat(17,i=>`<path d="M${-112+i*4} -61Q0 178 ${112-i*4} -61"/>`),
  ara301: repeat(29,i=>`<rect x="${i*8-115}" y="${54-110*Math.exp(-((i-14)**2)/65)}" width="5" height="${110*Math.exp(-((i-14)**2)/65)}" fill="currentColor"/>`),
  ara424: repeat(10,i=>`<g transform="scale(${1-i*.09})"><circle cx="-47" r="62"/><circle cx="47" r="62"/></g>`),
  ara421: repeat(11,i=>`<path d="M-80 ${i*8-19}l80 -45 80 45"/>`),
  ara34: repeat(14,i=>`<rect x="-100" y="-58" width="200" height="116" rx="45" transform="scale(${1-i*.052})"/>`),
  ara225: repeat(19,i=>`<ellipse rx="105" ry="29" transform="rotate(${i*3-27})"/>`),
  ara427: repeat(12,i=>`<path d="M${i*9-112} 0l42 48 83 -96"/>`),
  mary: '<circle cx="-94" r="15" fill="currentColor"/><circle cx="88" r="44"/>'+repeat(7,i=>`<path d="M${i*15-71} -34q30 34 0 68"/>`),
  tarja: repeat(7,i=>`<rect x="-102" y="${i*17-56}" width="${[155,204,178,135,190,204,112][i]}" height="10" fill="${i%3?'currentColor':'none'}"/>`),
  ara309: repeat(12,i=>`<path transform="translate(0 ${i*4-22})" d="M-120 42l45-42 32 24 54-53 34 30 69-48"/>`),
  earthy: repeat(16,i=>`<ellipse rx="${i*2+1}" ry="63" transform="rotate(45)"/>`),
  jupy: '<circle r="30" fill="currentColor"/>'+repeat(4,i=>`<ellipse rx="${48+i*25}" ry="${34+i*10}"/><circle cx="${(48+i*25)*(i%2?1:-1)}" r="6" fill="currentColor"/>`),
  lapida: repeat(6,i=>`<rect width="82" height="82" transform="rotate(45)" x="${-41+i*7}" y="${-41-i*7}" fill="var(--bg)"/>`),
  veny: repeat(14,i=>`<path d="M-124 ${i*5-52}q124 ${170-i*9} 248 0"/>`)+'<circle cy="-30" r="21" fill="currentColor"/>',
  ara306: repeat(7,i=>repeat(i+1,j=>`<circle cx="${(j-i/2)*32}" cy="${i*19-57}" r="7" fill="${j%2?'none':'currentColor'}"/>`)),
  torna: repeat(10,i=>`<circle r="${18+i*5}" stroke-dasharray="75 25" pathLength="100" transform="rotate(${i*12})"/>`),
  nepty: '<circle r="39" fill="currentColor"/><circle cx="98" cy="-49" r="10"/>'+repeat(7,i=>`<ellipse rx="${70+i*7}" ry="48" transform="rotate(-25)"/>`),
  molde: repeat(40,i=>`<rect x="${i%8*24-94}" y="${Math.floor(i/8)*24-58}" width="20" height="20" fill="${i%5?'none':'currentColor'}"/>`),
  ury: repeat(15,i=>`<ellipse rx="${i*4+2}" ry="60" transform="rotate(12)"/>`)+ '<path d="M-105 -22L105 22" stroke-width="4"/>',
  saty: '<circle r="54" fill="currentColor"/>'+repeat(9,i=>`<ellipse rx="${76+i*5}" ry="${13+i*1.4}" transform="rotate(-21)" stroke="var(--bg)" stroke-width="4"/><ellipse rx="${76+i*5}" ry="${13+i*1.4}" transform="rotate(-21)"/>`),
  cadencia: repeat(65,i=>{const h=4+Math.abs(Math.cos(i*.125)*Math.sin(i*.37))*60;return `<path stroke-width="3" d="M${i*4-128} -${h}v${2*h}"/>`}),
  ara432: repeat(10,i=>`<path stroke-width="4" d="M${i*13-87} -50l45 50-45 50"/>`),
  moony: repeat(7,i=>`<circle cx="${i*21-63}" r="50" fill="var(--bg)"/>`),
  faro: repeat(14,i=>`<circle cx="${i*7-46}" r="55"/>`),
  pulso: repeat(12,i=>`<path d="M-130 ${i*4-22}h78l18 -35 32 74 29 -64 15 25h88"/>`),
  sentinelhud: repeat(13,i=>`<ellipse rx="105" ry="${i*5}"/>`),
  'clipboard-ninja': repeat(12,i=>`<rect x="${i*9-90}" y="${i*3-60}" width="80" height="90" fill="var(--bg)"/>`),
  ara429: repeat(28,i=>`<ellipse cx="${i*8-108}" cy="${28*Math.sin(i*.27)}" rx="14" ry="34"/>`),
  sunny: repeat(48,i=>`<path stroke-width="3" transform="rotate(${i*7.5})" d="M0 30v36"/>`),
  joyce: '<path fill="currentColor" d="M0 55l-70-70v-26h16v-14h35v15h38v-15h35v14h16v26Z"/>',
  leakguard: repeat(11,i=>`<path transform="scale(${1-i*.075})" d="M0 -60L60 -40Q60 35 0 65Q-60 35 -60 -40Z"/>`),
  ara303: repeat(18,i=>`<ellipse rx="66" ry="32" transform="rotate(${i*10})"/>`),
  ara27: repeat(9,i=>`<rect x="-90" y="-48" width="180" height="96" rx="48" transform="scale(${1-i*.09})"/>`)
}
function render(){
  const query=normalize(search.value.trim())
  const visible=projects.filter(p=>(category==='Todos'||p[2]===category)&&normalize(p.join(' ')+' '+labels[p[2]]).includes(query))
  count.textContent=visible.length+(english?' of ':' de ')+projects.length
  list.innerHTML=visible.map(p=>{
    const [name,slug,type,description]=p
    const number=String(projects.indexOf(p)+1).padStart(2,'0')
    return `<a class="card" href="https://github.com/allyxzs/${slug}">
      <div class="poster"><svg viewBox="-160 -80 320 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">${covers[slug]||covers.sunny}</svg></div>
      <small>${number} / ${label(type)}</small>
      <h3>${name}<svg width="22" height="22" aria-hidden="true" viewBox="0 0 20 20"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 18L17 3M3 3H17V17"/></svg></h3>
      <div>${english?p[4]:description}</div></a>`
  }).join('') || (english ? '<div>No matching projects. <button id="reset">Clear filters</button></div>' : '<div>Nenhum projeto encontrado. <button id="reset">Limpar filtros</button></div>')
  if(!visible.length) document.querySelector('#reset').onclick=()=>{
    search.value=''
    filters.firstChild.click()
    search.focus()
  }
  if(!reduced && window.gsap) gsap.from('.card',{y:12,opacity:0,stagger:.018,duration:.25})
  window.ScrollTrigger?.refresh()
}
for(const type of ['Todos', ...new Set(projects.map(p=>p[2]))]){
  const button=document.createElement('button')
  button.dataset.type=type
  filters.append(button)
  button.onclick=()=>{
    category=type
    for(const el of filters.children) el.setAttribute('aria-pressed',el===button)
    render()
  }
}
search.oninput=render
layout.onclick=()=>{
  layout.setAttribute('aria-pressed',list.classList.toggle('compact'))
  window.ScrollTrigger?.refresh()
}
filters.firstChild.setAttribute("aria-pressed","true")
// Project a trefoil onto the canvas. Paint the nearest rings last.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const control = document.querySelector('#pause')
let angle=0, tilt=0, target=0, running=!reduced, last=0
const {sin,cos,PI}=Math
function draw(){
  const rings=[]
  for(let i=0;i<238;i++){
    const t=i*2*PI/238
    const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t)
    const a=x*cos(angle)-z*sin(angle), b=x*sin(angle)+z*cos(angle)
    const c=y*cos(tilt)-b*sin(tilt), depth=y*sin(tilt)+b*cos(tilt)
    rings.push([450+103*a-34*c,442+34*a+103*c,depth])
  }
  ctx.clearRect(0,0,900,900)
  ctx.strokeStyle='#171713'
  ctx.lineWidth=3
  ctx.fillStyle='#f6f4eb'
  for(const [x,y,z] of rings.sort((a,b)=>a[2]-b[2])){
    ctx.beginPath()
    ctx.arc(x,y,99+z*6,0,2*PI)
    ctx.fill()
    ctx.stroke()
  }
}
function frame(time){
  if(!running)return
  angle+=Math.min(50,time-last)*.00032
  last=time
  tilt+=(target-tilt)*.06
  draw()
  requestAnimationFrame(frame)
}
canvas.onpointermove=e=>target=(e.offsetY/canvas.clientHeight-.5)*1.6
canvas.onpointerleave=()=>target=0
function update(){
  control.textContent=running?'II':'>'
  control.setAttribute('aria-label',running?(english?'Pause animation':'Pausar animação'):(english?'Play animation':'Iniciar animação'))
  if(running)requestAnimationFrame(frame)
}
control.onclick=()=>{running=!running;update()}
draw()
applyLanguage()
update()
if(!reduced && window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger)
  gsap.from('.intro > *',{y:35,opacity:0,duration:.7,stagger:.09,ease:'power3.out'})
  gsap.to(canvas,{rotation:65,scrollTrigger:{trigger:'figure',start:'top 30%',end:'bottom top',scrub:true}})
  for(const title of document.querySelectorAll('h2')){
    gsap.from(title,{x:36,opacity:0,duration:.65,scrollTrigger:{trigger:title,start:'top 93%'}})
  }
}
