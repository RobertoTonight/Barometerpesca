# 🎣 Barômetro do Pescador

Web app de pressão atmosférica pra pescaria: digitalzão que muda de cor conforme a
queda da pressão, peixinho de língua de fora na hora do peixe, gráfico das últimas
12h + previsão, melhor janela de pesca, temperatura, vento e chuva.
Sem propaganda, sem rastreamento. Dados do [Open-Meteo](https://open-meteo.com)
(grátis, sem chave), buscados direto do navegador.

Novidades (pedido do grupo de pesca):

- **🌊 Tábua de marés** — maré enchendo/vazando agora, horários e alturas da maré
  alta e baixa de hoje e amanhã, amplitude do dia e curva do dia com marcador do
  agora. Fonte: Open-Meteo Marine (`sea_level_height_msl`, grátis, sem chave).
  É estimativa de modelo, com altura em relação ao nível médio do mar — não é o
  zero da tábua oficial da Marinha; pra navegação, confere a tábua oficial.
  Ponto longe do mar mostra aviso em vez de inventar maré.
- **🌙 Fases da lua** — fase de hoje desenhada com a sombra certa, % iluminada,
  idade da lua, próximas datas de lua cheia e nova, calculadas no próprio aparelho
  (sem API). Com a leitura do pescador: lua cheia/nova = maré de sizígia (grande),
  quarto de lua = quadratura (maré morta).

Ponto padrão: Paço do Lumiar/MA. Dá pra trocar por busca de cidade ou GPS
(fica salvo no aparelho de quem abre).

## Como subir (GitHub + Vercel)

1. No GitHub, cria um repositório novo (ex.: `barometro-do-dom`), público.
2. Envia estes arquivos pra raiz do repositório:
   `index.html`, `manifest.json`, `sw.js`, `icon.svg`, `README.md`
   (no GitHub: **Add file → Upload files**, arrasta os arquivos e confirma).
3. Na Vercel: **Add New → Project → Import** o repositório.
   Não precisa configurar nada (sem build, sem framework): é só importar e dar **Deploy**.
4. Pronto: a Vercel te dá o endereço (ex.: `barometro-do-dom.vercel.app`).
   É esse link que tu manda nos grupos de pesca. 🎣

Pra atualizar depois: edita o arquivo no GitHub (ou envia de novo) que a Vercel
publica sozinha. Se mexer no `index.html`, troca o nome do cache no `sw.js`
(ex.: `barometro-do-pescador-v2` → `v3`) pra quem instalou receber a versão nova.

## Alternativa rápida (sem GitHub)

Na Vercel dá pra arrastar a pasta direto (**Add New → Project**, área de upload),
mas aí perde o histórico e atualizar vira bagunça. O caminho GitHub → Vercel é o
mesmo do Culinark e vale mais a pena.

## Instalar no celular

Abre o link no Chrome do celular → menu (⋮) → **Instalar aplicativo** /
**Adicionar à tela inicial**. Vira ícone próprio, abre igual aplicativo.

## Arquivos

- `index.html` — o app inteiro (HTML + CSS + JS, sem dependências)
- `manifest.json` + `sw.js` + `icon.svg` — instalação na tela inicial (PWA)
- `README.md` — este arquivo
