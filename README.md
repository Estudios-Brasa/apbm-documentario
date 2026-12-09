# Site do documentário: protótipo

Protótipo navegável de **apbmsjc.org/documentario**, o hub do projeto
*Do Complexo Tecelagem Parahyba ao Parque Roberto Burle Marx* (documentário + 10 videocasts).

## Como abrir
- Clique duas vezes em `index.html`, ou
- rode um servidor local na pasta do projeto: `python -m http.server 5173 --directory site-documentario`

## Estrutura
| Arquivo | O que é |
|---|---|
| `index.html` | Página única: projeto, documentário (3 atos), 10 videocasts, personagens, acervo, referências, lançamento, arquivo de pesquisa, notícias |
| `episodio.html?ep=N` | Modelo de página de cada videocast (player, pergunta, capítulos, transcrição, convidado) |
| `js/dados.js` | **Todo o conteúdo editável**: personagens, episódios, acervo e referências |
| `css/estilo.css` | Identidade visual APBM (cores, tipografia, componentes) |
| `assets/` | Logo, pictogramas e ícones extraídos do manual da marca (vetor) e fotos provisórias |

## Fontes do conteúdo
- Tratamento Editorial v6 (premissa, 3 atos, 10 personagens, acervo e referências internacionais)
- Anexo I do Edital 006/P/2024 (objetivos, ficha técnica, evento de lançamento e arquivo digital)
- Apresentação da identidade visual da APBM (DSIGN/SA)

## Pendências antes de publicar
- **Fonte Paralucent**: o protótipo usa *Urbanist* no lugar dela. Carregar a Paralucent licenciada (Adobe Fonts) e manter o nome em `--f-titulo`.
- **Vídeos**: trocar os players de exemplo por embeds do YouTube/Vimeo e preencher os links das plataformas.
- **Fotos**: substituir as imagens provisórias (baixa resolução, tiradas do PDF da marca) por fotos do acervo e frames do filme.
- **Videocasts**: a pauta "um episódio por personagem" é uma proposta e precisa ser validada.
- **Formulário de aviso**: conectar a uma ferramenta de e-mail (Mailchimp, RD Station, Brevo etc.). Hoje ele não envia nada.
- **Logos de apoio**: preencher conforme o edital e os patrocinadores.
- **SEO**: no site final, gerar o HTML das listas no servidor ou no build (hoje elas são montadas por JavaScript a partir de `dados.js`).

## Publicação em /documentario
A pasta é estática. Há três caminhos possíveis, conforme a plataforma do apbmsjc.org:
1. Copiar a pasta para `public_html/documentario/` via FTP ou gerenciador de arquivos da hospedagem;
2. Se o site for WordPress, criar um template de página ou usar um plugin de páginas estáticas;
3. Hospedar separadamente (Netlify/Vercel) e apontar `/documentario` via proxy reverso.
A configuração de DNS no Registro.br só é necessária se o site for usar um **subdomínio** (ex.: documentario.apbmsjc.org). Para um caminho `/documentario`, basta acesso à hospedagem.
