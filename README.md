# allyxzs.　/　Portfólio

**[GitHub](https://github.com/allyxzs)　·　HTML + CSS + JavaScript　·　GSAP 3.13**

![Página inicial com escultura de linhas](docs/home.jpg)

Um passeio por 38 projetos meus, de um agente de cálculo a uma aventura escolar em pixel art. A abertura traz uma escultura que muda de perspectiva com o movimento do ponteiro.

**English** · Choose EN in the header or open the site with `?lang=en`. Search all 38 projects in either language. Your filters and layout stay in place when switching languages.

**Português** · Use PT ou EN no cabeçalho. A preferência fica salva neste navegador. Para compartilhar um idioma, use `?lang=pt` ou `?lang=en`.

## Em movimento

| Rolagem com ScrollTrigger | Filtros de projetos |
| --- | --- |
| ![Transição da capa para projetos](docs/scroll.gif) | ![Alternância entre categorias](docs/filters.gif) |

A escultura nasce de 238 círculos distribuídos ao longo de uma curva tridimensional. A cada quadro, o JavaScript recalcula a profundidade e desenha os círculos de trás para a frente no Canvas. O ScrollTrigger sincroniza a rotação da composição com a rolagem.

Use o botão ao lado da legenda para pausar ou retomar a escultura. Se o sistema solicitar movimento reduzido, a página abre sem animações automáticas.

## Projetos

![Seleção de projetos no computador](docs/gallery.jpg)

| Categoria | Repositórios |
| --- | --- |
| Agentes | [RepoDNA](https://github.com/allyxzs/ara429) · [ARA 303](https://github.com/allyxzs/ara303) · [ARA 27](https://github.com/allyxzs/ara27) |
| Ferramentas | [Sunny](https://github.com/allyxzs/sunny) · [LeakGuard](https://github.com/allyxzs/leakguard) |
| Astronomia | [Mary](https://github.com/allyxzs/mary) · [Jupy](https://github.com/allyxzs/jupy) · [Veny](https://github.com/allyxzs/veny) · [Nepty](https://github.com/allyxzs/nepty) · [Ury](https://github.com/allyxzs/ury) |
| Ferramentas | [Tarja](https://github.com/allyxzs/tarja) · [Earthy](https://github.com/allyxzs/earthy) · [Lápida](https://github.com/allyxzs/lapida) · [Torna](https://github.com/allyxzs/torna) · [Molde](https://github.com/allyxzs/molde) |
| Agentes | [TrendLab](https://github.com/allyxzs/ara309) · [CountLab](https://github.com/allyxzs/ara306) |
| Novidades | [Mercy](https://github.com/allyxzs/mercy) · [Morvat 4](https://github.com/allyxzs/morvat-4) · [Constellation](https://github.com/allyxzs/ara1001) · [Optima](https://github.com/allyxzs/ara304) |
| Novidades | [Pulse](https://github.com/allyxzs/ara426) · [ARA 300](https://github.com/allyxzs/ara300) · [ARA 301](https://github.com/allyxzs/ara301) · [ARA 424](https://github.com/allyxzs/ara424) |
| Novidades | [Cloud Publisher](https://github.com/allyxzs/ara421) · [ARA 34](https://github.com/allyxzs/ara34) · [Nexo](https://github.com/allyxzs/ara225) · [ARA 427](https://github.com/allyxzs/ara427) |
| Jogos | [Joyce](https://github.com/allyxzs/joyce) |
| Astronomia | [Saty](https://github.com/allyxzs/saty) · [Moony](https://github.com/allyxzs/moony) |
| Áudio e organização | [Cadência](https://github.com/allyxzs/cadencia) · [Faro](https://github.com/allyxzs/faro) · [Pulso](https://github.com/allyxzs/pulso) · [Clipboard Ninja](https://github.com/allyxzs/clipboard-ninja) |
| Revisão de código | [Regressa](https://github.com/allyxzs/ara432) · [Sentinel HUD](https://github.com/allyxzs/sentinelhud) |

Alterne entre capas ilustradas e **Lista compacta**. Combine categoria e busca por nome, descrição ou repositório. A pesquisa aceita `cadencia` sem acento. Cada projeto é um link para o código. Use Tab para navegar, Enter para abrir um projeto e o filtro **Todos** para restaurar a lista.

## No celular

<img src="docs/mobile.jpg" alt="Galeria em tela de 390 pixels" width="290">

Até 760 px, a escultura passa para baixo da apresentação e a descrição de cada projeto ocupa uma nova linha.

## Executar localmente

Abra `index.html` no navegador ou rode o comando abaixo na raiz do projeto e acesse [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000
```

O site funciona sem build. GSAP e ScrollTrigger estão em `vendor/` com os avisos de licença originais da [GreenSock](https://gsap.com/). Os links externos precisam de conexão.

## Personalizar

- **index.html** reúne a apresentação, a navegação e a seção Sobre.
- **style.css** define as cores em `:root`, a tipografia e o layout responsivo.
- **app.js** contém o catálogo, o desenho e as animações. Adicione uma entrada no array `projects` seguindo a ordem `[nome, repositório, categoria, descrição]`. O filtro surge automaticamente para uma nova categoria.
- **docs/** guarda as capturas e gravações usadas neste README.
