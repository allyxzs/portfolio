const projects = [
  ["Mary", "mary", "Astronomia", "Descubra quanto tempo um sinal leva para chegar a Marte."],
  ["Tarja", "tarja", "Ferramentas", "Remova informações sensíveis de PDFs e confira o resultado exportado."],
  ["TrendLab", "ara309", "Agentes", "Explore tendências em séries temporais com o ARA 309, desenvolvido em Go."],
  ["Earthy", "earthy", "Ferramentas", "Registre encontros com a natureza em um diário de campo pessoal."],
  ["Jupy", "jupy", "Astronomia", "Simule as órbitas das quatro grandes luas de Júpiter."],
  ["Lápida", "lapida", "Ferramentas", "Limpe e padronize dados de arquivos CSV localmente."],
  ["Veny", "veny", "Astronomia", "Compare a força da gravidade em Vênus e em outros mundos."],
  ["CountLab", "ara306", "Agentes", "Resolva problemas de combinatória e probabilidade discreta com o ARA 306."],
  ["Torna", "torna", "Ferramentas", "Teste a restauração de backups ZIP e verifique a integridade de cada arquivo."],
  ["Nepty", "nepty", "Astronomia", "Investigue a órbita retrógrada de Tritão ao redor de Netuno."],
  ["Molde", "molde", "Ferramentas", "Defina regras para gerar tabelas com dados fictícios reproduzíveis."],
  ["Ury", "ury", "Astronomia", "Percorra o ano de Urano e observe como a inclinação do planeta afeta as estações."],

  ['Saty','saty','Astronomia','Explore os anéis de Saturno e veja como as estações mudam a perspectiva.'],
  ['Cadência','cadencia','Ferramentas','Visualize as pausas da sua gravação e ouça os cortes antes de exportar.'],
  ['Regressa','ara432','Agentes','O ARA 432 transforma alterações no Git em cenários de teste priorizados.'],
  ['Moony','moony','Astronomia','Acompanhe as fases da Lua e registre observações do céu.'],
  ['Faro','faro','Ferramentas','Encontre arquivos duplicados e fotos parecidas no computador.'],
  ['Pulso','pulso','Ferramentas','Organize assinaturas e acompanhe cobranças mensais e anuais.'],
  ['Sentinel HUD','sentinelhud','Ferramentas','Monitore Git, dependências e alertas de credenciais em um painel.'],
  ['Clipboard Ninja','clipboard-ninja','Ferramentas','Busque textos e imagens no histórico da área de transferência do Linux.'],
  ['RepoDNA','ara429','Agentes','Mapeia a arquitetura e as dependências de um repositório.'],
  ['Sunny','sunny','Ferramentas','Um explorador de arquivos inspirado no Sol.'],
  ['Joyce','joyce','Jogos','Uma aventura escolar em pixel art com missões e minijogos.'],
  ['LeakGuard','leakguard','Ferramentas','Identifica segredos que podem ter escapado para o código.'],
  ['ARA 303','ara303','Agentes','Um agente de matemática dedicado ao cálculo.'],
  ['ARA 27','ara27','Agentes','Bot para pesquisar e criar figurinhas pelo WhatsApp.']
]
const list = document.querySelector('#list')
const filters = document.querySelector('#filters')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const search = document.querySelector('input')
const layout = document.querySelector('#layout')
const count = document.querySelector('output')
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
let category = 'Todos'
document.querySelector('#total').textContent = projects.length

// Each poster uses the same ink and a different geometric motif.
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const covers = {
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
  const visible=projects.filter(p=>(category==='Todos'||p[2]===category)&&normalize(p.join(' ')).includes(query))
  count.textContent=visible.length+' de '+projects.length
  list.innerHTML=visible.map(p=>{
    const [name,slug,type,description]=p
    const number=String(projects.indexOf(p)+1).padStart(2,'0')
    return `<a class="card" href="https://github.com/allyxzs/${slug}">
      <div class="poster"><svg viewBox="-160 -80 320 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">${covers[slug]||covers.sunny}</svg></div>
      <small>${number} / ${type}</small>
      <h3>${name}<svg width="22" height="22" aria-hidden="true" viewBox="0 0 20 20"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 18L17 3M3 3H17V17"/></svg></h3>
      <div>${description}</div></a>`
  }).join('') || '<div>Nenhum projeto encontrado. <button id="reset">Limpar filtros</button></div>'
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
  button.textContent=type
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
filters.firstChild.click()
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
  control.setAttribute('aria-label',running?'Pausar animação':'Iniciar animação')
  if(running)requestAnimationFrame(frame)
}
control.onclick=()=>{running=!running;update()}
draw()
update()
if(!reduced && window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger)
  gsap.from('.intro > *',{y:35,opacity:0,duration:.7,stagger:.09,ease:'power3.out'})
  gsap.to(canvas,{rotation:65,scrollTrigger:{trigger:'figure',start:'top 30%',end:'bottom top',scrub:true}})
  for(const title of document.querySelectorAll('h2')){
    gsap.from(title,{x:36,opacity:0,duration:.65,scrollTrigger:{trigger:title,start:'top 93%'}})
  }
}
