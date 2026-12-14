const projects = [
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
for (const category of ['Todos', ...new Set(projects.map(p=>p[2]))]) {
  const button = document.createElement('button')
  button.textContent = category
  filters.append(button)
  button.onclick = () => {
    for (const el of filters.children) el.setAttribute('aria-pressed',el===button)
    list.innerHTML = projects.map(([name,slug,type,description],i) =>
      category==='Todos'||category===type ?
      `<a class="row" href="https://github.com/allyxzs/${slug}"><div class="num">0${i+1}</div><b>${name}</b><em>${description}</em><strong><svg aria-hidden="true" width=".85em" height=".85em" viewBox="0 0 20 20"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 18L17 3M3 3H17V17"/></svg></strong></a>` : '').join('')
    if (!reduced && window.gsap) gsap.from('.row',{y:16,opacity:0,stagger:.04,duration:.35})
    window.ScrollTrigger?.refresh()
  }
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
