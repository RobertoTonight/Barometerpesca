# 🎣 Barômetro do Pescador

Web app de pressão atmosférica pra pescaria: digitalzão que muda de cor conforme a
queda da pressão, peixinho de língua de fora na hora do peixe, gráfico das últimas
12h + previsão, melhor janela de pesca, temperatura, vento e chuva.
Sem propaganda, sem rastreamento. Dados do [Open-Meteo](https://open-meteo.com)
(grátis, sem chave), buscados direto do navegador.

Novidade 21/12/2026: marcar o lugar do ponto ficou de três jeitos — GPS
de onde a pessoa está, **escolher no mapa** (Leaflet + OpenStreetMap,
carregados só ao abrir o mapa; toca ou arrasta o alfinete e confirma) ou
**digitar as coordenadas** (aceita vírgula decimal). Saiu o botão "usar o
ponto atual do app", que era sobra de teste. Vale também ao editar o ponto.

Novidades 20/12/2026:

- **🎣 Pontos de pesca da galera** — lista aberta: qualquer um adiciona ponto
  (nome do lugar, bom pra quê, localização pelo GPS, pelo mapa ou por
  coordenadas digitadas),
  mas **quem colocou fica identificado** (nome obrigatório, aparece no ponto),
  pra ninguém fazer merda escondido. Cada ponto tem botão "Ver pressão e
  maré aqui" e "Como chegar (mapa)" (rota de onde a pessoa está até o
  ponto). Banco compartilhado: Supabase grátis, tabela
  `pontos_pesca` (SQL pronto em `supabase-pontos.sql`); público só lê e
  adiciona direto na tabela (RLS). **Quem colocou pode mudar/apagar o seu
  ponto** (pedido do Roberto, 20/12): sem conta nem senha — ao compartilhar,
  o app gera um segredo aleatório, guarda ele só no aparelho e manda pro
  banco só o SHA-256 (`dono_hash`); apagar/mudar passa pelas funções
  `apagar_ponto`/`editar_ponto` (`supabase-pontos-dono.sql`, rodar uma vez),
  que conferem o segredo daquela linha. Ponto dos outros segue impossível
  de mexer pela página; ponto antigo (sem segredo) ou aparelho trocado/perdido
  só apaga pelo painel do Supabase. Sem link nos campos (anti-spam), limites de
  tamanho no formulário e no banco, freio de 20s entre pontos no aparelho.
  Enquanto `SUPABASE_URL`/`SUPABASE_CHAVE_PUBLICA` no topo do `index.html`
  estiverem vazios (ou sem internet), o ponto fica salvo neste aparelho,
  rotulado "neste aparelho", e sobe sozinho quando conectar.
  **Pra conectar:** rodar `supabase-pontos.sql` no SQL Editor do projeto e
  preencher URL + chave **pública** (publishable/anon) no topo do script —
  nunca a chave secreta.
- **🌅 Nascer e pôr do sol** — horários de hoje (Open-Meteo `daily`) junto da
  fase da lua.
- Diário de capturas (foto/peso/comprimento, ideia do Fishing Points) ficou
  pra próxima versão: foto pede armazenamento de imagem e incha o app;
  pontos + sol primeiro, simples como a galera elogiou.

Novidades (pedido do grupo de pesca):

- **🌊 Tábua de marés** — maré enchendo/vazando agora, horários e alturas da maré
  alta e baixa de hoje e amanhã, amplitude do dia e curva do dia com marcador do
  agora. Fonte: Open-Meteo Marine (`sea_level_height_msl`, grátis, sem chave).
  Na Grande São Luís (São Luís, Paço do Lumiar, São José de Ribamar, Raposa e
  litorânea) o modelo é **calibrado pela tábua pública de São Luís**
  (tabuademares.com não tem API e proíbe copiar/redistribuir os dados, então
  calibramos o modelo em vez de copiar a tabela): atraso de 33 min no horário
  e altura convertida pra régua da tábua (1,176 × modelo + 2,80). Conferência
  em 35 extremos de 18–26/12/2026: erro médio de horário caiu de 34,5 pra
  4,9 min e o de altura ficou em 0,09 m. Fora da região, modelo puro com aviso.
  Pra navegação, confere a tábua oficial da Marinha.
  Se o ponto salvo cair numa célula de terra do modelo (sem maré), o app
  busca a maré num ponto costeiro próximo (na Grande São Luís, o ponto de
  referência da costa; em outro lugar, anéis de até ~40 km ao redor) e a
  calibração/nota seguem o ponto realmente usado. "Sem maré" só pra
  interior de verdade (ex.: Brasília), nomeando o ponto atual.
- **🧭 Reloginho com escala curta** — o medidor analógico vai de 1000 a 1020 hPa
  (faixa conferida em São Luís em 2026: 1005,2 a 1017,7), mostrador grande
  tipo relógio, com marquinha fina a cada 0,5 hPa, média a cada 1 e número a
  cada 5: leitura exata de 0,5 em 0,5 no olho, e uma quedinha de poucos hPa
  já mexe a agulha de verdade, em vez de sumir numa escala 980–1040.
  Fora da faixa, a agulha encosta na ponta.
- **🔄 Atualização ao abrir** — abrir o app instalado já entra na versão nova:
  a página força a checagem do service worker a cada abertura e recarrega uma
  vez quando a versão nova assume (sem fechar/abrir de novo).
- **🌙 Fases da lua** — fase de hoje desenhada com a sombra certa, % iluminada,
  idade da lua, próximas datas de lua cheia e nova, calculadas no próprio aparelho
  (sem API). Com a leitura do pescador: lua cheia/nova = maré de sizígia (grande),
  quarto de lua = quadratura (maré morta).

Ponto padrão: São Luís/MA, na costa (litorânea, -2,49/-44,24) — genérico de
propósito, com maré calibrada garantida já na primeira abertura, sem precisar
de localização. Quem quiser o ponto específico troca por busca de cidade ou
GPS (fica salvo no aparelho de quem abre e não é sobrescrito).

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
(ex.: `barometro-do-pescador-v7` → `v8`) pra quem instalou receber a versão nova
já na próxima abertura.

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
- `supabase-pontos.sql` — SQL da tabela de pontos (rodar uma vez no Supabase; não precisa subir pro GitHub, mas não faz mal)
- `supabase-pontos-dono.sql` — SQL do dono do ponto (coluna `dono_hash` + funções `apagar_ponto`/`editar_ponto`; rodar uma vez depois do anterior)
