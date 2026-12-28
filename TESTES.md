# V4.8.0 · Além da Órbita — revisão de integração

- Integração do glow up do Codex (arquivos do ZIP comparativo, base bb7e81d) com dez conquistas comuns novas para visitantes. A edição conectada mantém o catálogo anterior.
- Verificações executadas nesta revisão: hash dos quatro arquivos de origem, aplicação do patch integrado sem conflitos, sintaxe de game.js (Node.js), teste isolado do catálogo real (54 públicas, 41 privadas, 12 secretas públicas), IDs únicos, limite de 64 IDs, desbloqueio abaixo/no/acima do requisito, separação de recordes assistidos e seleção da próxima meta.
- Reproduzir: `node --check game.js` e `node tests/achievements.cjs`.
- Limitações: o executável do Chromium neste ambiente não está instalado por completo; não foi possível iniciar o navegador. Os recursos visuais e scripts auxiliares foram recuperados e conferidos, mas a reprodução de áudio/vídeo, testes completos de save, controles, FPS real, celular físico e integração privada não foram executados. Os testes abaixo da revisão visual são os relatados pelo Codex, não repetidos nesta revisão.
- Não publicar antes de testar esses pontos. Sem alteração de preços, física ou formato do save nesta integração.

# Revisão visual sobre a V4.7.2

No Chromium, o menu inicial solicitou os mesmos 26 caminhos de recursos da base `bb7e81d`. Em 390 × 844, o botão Jogar passou de 453 para 395 px a partir do topo.

- Com mouse e teclado em 1366 × 768 e toque emulado em 390 × 844, foram verificados o tutorial, o voo, a pausa, a retomada, as seis abas da coleção e as configurações. A skin e o tema escolhidos continuaram selecionados após recarregar.
- O menu, a coleção, a loja e a pausa também foram verificados em larguras de 320 a 1440 px, incluindo 844 × 390 em paisagem. A seta do menu respeitou a preferência de movimento reduzido, e as marcas circulares ficaram ocultas no perfil Batata e no Jazz Night.
- Para repetir o teste de retorno por toque, inicie um voo em 390 × 844, pause e toque em Menu no cartão de pausa. Levante o dedo. O menu principal deve continuar aberto até o próximo toque.

# V4.7.2 · Controles de voo

Testes locais sobre a V4.7.1 em Chromium sem GPU, com mouse, teclado e toque emulado. O navegador rodou no ambiente de testes. As barras do navegador foram simuladas reduzindo a área útil. O teste não mede FPS nem latência em celulares físicos.

- Computador em 1366 × 768. Foram 47 verificações, incluindo clique, arrasto, soltura fora do cenário, setas e teclas simultâneas, pausa durante o clique, recuperação, configurações, tela cheia e as cinco etapas do tutorial.
- Celular. 112 verificações de toques e interface, com Clássico, Turbo, quatro poderes, cancelamento de gestos, direção, Voar e recuperação. Mais 32 verificações com um dedo segurando a direção enquanto o outro acessa pausa, configurações, tutorial ou retomada.
- Layout. Foram 31 dimensões em três estados, totalizando 93 casos. O botão Voar ficou visível e os botões medidos ficaram dentro da tela e com centro acessível. A rotação e a tela cheia também foram verificadas em cinco tamanhos.
- Simulação em Node com o motor do jogo, DOM simulado e eventos de ponteiro e teclado. Houve 72 voos de 32 portais cada, iniciados nos 12 mapas de Clássico, Turbo e Treino. Em cada par foram usados a mesma semente, comandos equivalentes de mouse com Espaço e de arrasto com Voar, e a mesma sequência de pausas. Os 36 pares terminaram com pontuação, estrelas, vidas, altura e posição lateral iguais. Total de 2.304 portais, 384 pausas e dez recuperações. O tempo foi acelerado.
- Regressão. 28 grupos em Node e 12 do Cofre em Python. Os 74 exemplos de voo deram resultados iguais em JS e Python. O teste de clique na recuperação agora verifica que o botão do mouse precisa ser solto antes da batida de asa.

### Como conferir no seu aparelho

1. Arraste no cenário, volte ao ponto de partida e solte. O bicho deve se mover para os lados sem subir. Um clique curto deve fazê-lo subir.
2. Segure D e a seta direita. Solte apenas D. O bicho deve continuar indo para a direita.
3. No celular, segure uma seta e toque em Voar, em Pausa e em Continuar. Solte a seta e confirme que a direção parou.
4. Teste em pé e deitado, com e sem o direcional. Confira se o resumo permite rolar as metas e se os botões de nova partida e menu continuam acessíveis.

# V4.7.0 · Plantão no Ninho

A base foi a V4.6.1. Testes locais em Chromium sem GPU, com teclado, mouse e toque emulado. Não houve publicação nem teste em aparelho físico.

- Abertura, foco, fechamento e tamanho das cenas em 1366 × 738, 390 × 844, 320 × 580 e 844 × 390. Nenhum clipe, imagem da vigia ou vinheta foi requisitado antes da interação correspondente.
- Carinho, comandos pela esfera, boné, giro, cochilo, Jazz Night, óculos, animações desativadas e perfil Batata. Verificação do enquadramento em seis tamanhos.
- Rádio fixa, música local e Jazz Night pausam durante a vigia. Testes com rádio desligada, aba oculta simulada, fim natural da vinheta, repetição pelo sinal e 12 aberturas e fechamentos rápidos. Nenhuma sobreposição de faixas. A conquista apareceu na saída e foi mantida uma única vez após recarregar.
- O cinema abriu por toque e teclado. Todos os clipes reproduziram com a música anterior. A pausa manual continuou após a troca de aba simulada. A saída removeu a fonte do vídeo.
- O Salsicha Split ficou bloqueado com 47 portais e disponível com 48. Seleção persistente, som, voo em Batata e Alto Plus, compatibilidade com o ID antigo da Galinha Banana, coleção histórica e versão autenticada simulada.
- 28 grupos de regressão em Node com DOM simulado, incluindo trajetória das 31 skins. Conferência de migração de saldo, cristais e inventário. Os 12 grupos do Cofre passaram com dados simulados e os 74 exemplos de voo deram resultados iguais em JS e Python. Os 12 mapas foram exercitados nos cinco perfis gráficos. Nenhuma interação com o Discord real.

# V4.6.0 · Natal no Ninho

Verificações locais sobre a base V4.5.1. Chromium sem GPU, com janelas de desktop e emulação de toque. Os testes de lógica usam Node com DOM simulado e o motor Python do Cofre com armazenamento, relógio e configuração simulados. Nenhum crédito foi enviado ao Discord. Não houve medição de FPS em aparelho físico.

- 28 grupos de regressão passaram, incluindo física, vidas, pausa, baús, recarga, skins, controles e Cofre. O DOM de teste ganhou suporte a fragmentos e nós de texto.
- 12 grupos do motor do Cofre passaram. Os 74 exemplos de voo das versões 1, 2 e 3 deram os mesmos resultados em JS e Python. Foram verificados limite diário, concorrência, reuso, expiração, saldo antigo de 2.400, falha de gravação e bloqueio de depósito acima do teto.
- Na interface do Cofre, testamos larguras de 320, 390, 560, 821 e 1275 px. Com 190 guardados e 20 pendentes o mínimo para resgate foi 18. Campo vazio, zero, negativos, frações e excesso de saldo foram rejeitados. Cópia, Enter, retirada total, parcial e depósito passaram.
- Os 12 mapas abriram nos 5 perfis gráficos. Conferimos o palco do Jazz Night em cinco tamanhos e os controles por toque em 320 × 580, 390 × 844 e 844 × 390. Testamos rádio local, troca de aba, interrupção, faixa indisponível e fila de conquistas. As 43 artes são distintas e os 11 segredos mantêm o cadeado enquanto bloqueados.
- Natal foi testado nos instantes antes e depois das duas viradas de data, ao alternar o tema, recarregar, abrir o show e restaurar o tema anterior. Menu e loja foram conferidos de 320 a 1366 px.
- Compramos os quatro rastros por 640 Tokens no total. Testamos duplicata, saldo insuficiente, segunda aba, falha da cópia de segurança, compra de um poder na mesma sessão, recarga da página, prévias, impulso com Cometa e Batata. O cenário de migração preservou 774 estrelas, 287 Cristais, 30 skins e o estoque anterior.

Para conferir depois da publicação, abra o jogo na mesma origem e confira o progresso. Faça um voo no Clássico e abra a Lojinha. Para testar o Discord de ponta a ponta, use um link novo de uma conta de teste e confira a confirmação do bot. Mantenha os códigos fora de capturas públicas.

# V4.5.1 · Jazz Night

Testes automatizados no Chromium e em Node. O navegador foi executado sem interface e sem aceleração de GPU. A posição de reprodução e o estado dos players foram verificados por software. A qualidade sonora em alto-falantes e o desempenho em aparelhos físicos não foram avaliados.

- Show de aproximadamente 94 segundos até o evento natural de fim. Rádio parada em 1,01 s e retomada em 1,31 s na leitura 300 ms depois. Conquista registrada e preservada após recarregar.
- 24 alternâncias rápidas, rádio inicialmente na mesma faixa, playlist local, troca de seleção, volume zero e restauração, rádio desligada, mudança simulada de visibilidade, saída para o jogo, Esc e erro de rede induzido. Sem reprodução simultânea detectada.
- Duas conquistas na mesma atualização de teste, com aviso comum seguido pelo secreto. Recarga sem repetição, preferência de som preservada e Mestre da Órbita obtido com os oito requisitos antigos. Testes usaram perfis descartáveis.
- Toques simulados em 320 × 580, 390 × 844 e 844 × 390. Esfera, início, reação do saxofonista, encerramento, movimento reduzido e preferência de som. Conferência visual no desktop e em retrato.
- Regressão de 28 grupos de lógica e das 60 combinações de perfil e mapa. Sem publicação, teste do login real ou resgate externo.

Para repetir manualmente, inicie uma faixa, pressione J e aguarde o final. Confirme o retorno à faixa anterior, recarregue e confira a aba de conquistas. Repita saindo com J antes do fim em um perfil novo. O show interrompido não deve contar como completo.

---

# V4.5.0 · Revisão integrada

## Desempenho do Expresso Urbano

Chromium sem interface e sem aceleração de GPU, canvas de 1280 × 720. Cada combinação de versão e perfil teve três rodadas de 160 amostras válidas, alternando a ordem e descartando 12 quadros iniciais de cada rodada. Medimos o desenho do cenário com portais e personagem, avanço visual da pista e leitura de um pixel. A cena foi montada em memória com a mesma semente para todos os perfis. Os números são milissegundos, menores são melhores.

| Perfil | Mediana V4.4.4 | Mediana V4.5.0 | Percentil 95 V4.5.0 |
| --- | ---: | ---: | ---: |
| Batata | — | 0,4 | 0,7 |
| Baixo (antigo Econômico) | 3,9 | 0,6 | 1,0 |
| Médio | 4,1 | 0,7 | 1,0 |
| Alto | 4,4 | 1,2 | 1,6 |
| Alto Plus | — | 1,4 | 1,8 |

O tempo exclui a apresentação na tela, a simulação e a espera do monitor. Esses valores variam com navegador e hardware. Não é possível converter a tabela em uma previsão de FPS para outro aparelho.

## Cobertura

- Chromium com Playwright. Os 12 mapas renderizaram nos cinco perfis, totalizando 60 combinações com 20 amostras após aquecimento em cada uma. Sem erros de página ou respostas HTTP de falha no teste integrado.
- Voos automáticos por teclado de 65 segundos por modo durante a integração. Clássico em Batata passou por 30 portais e Turbo em Alto Plus por 36. Ambos começaram no Expresso Urbano. As duas partidas terminaram o teste com três vidas. A revisão final de interface, reflexos e renderização foi repetida após os retoques.
- Desktop 1280 × 720 e toque simulado 390 × 844. Seis abas sem transbordamento horizontal. Troca de perfil durante a pausa preservou tempo, vidas, posição, velocidade vertical, pontos, modo, limite de quadros e largura personalizada de 1536 px. Testados os limites de 30, 60 e 120 FPS como configurações.
- Verificados os extremos de 0 e 100% dos reflexos e as preferências independentes de Alto e Alto Plus após recarregar. Movimento reduzido, retorno à partida, menu, estrelas, 30 cartões de skins e quatro poderes também passaram.
- 28 grupos de testes de lógica em Node com DOM simulado. Incluem colisões, recuperação, baús, poderes, progresso e replays. Testes adicionais confirmaram migração de save simulado antigo, preços, estoque, ganhos e deslizamento na banana.
- Sem validação de GPU física, celular real, login Discord, resgate em produção ou publicação no GitHub Pages.

## Conferência local

1. Sirva a pasta com `python3 -m http.server 8000 --bind 127.0.0.1` e abra http://127.0.0.1:8000.
2. Escolha Expresso Urbano em Mapas. Selecione uma resolução fixa e ligue Mostrar FPS. Compare Batata, Médio e Alto Plus com o mesmo limite de quadros.
3. Abra as configurações durante o voo. Teste os reflexos em 0% e 100% no Alto, depois troque para Alto Plus. Recarregue fora da partida e confira os dois valores.
4. Com animações reduzidas no sistema, confirme que os controles incompatíveis ficam desativados. Volte à configuração anterior e confira as preferências.
5. Abra a coleção, a loja e o menu. Verifique as duas estrelas do mascote e a saída do menu durante uma reação.

---

# V4.4.4 · Hangar & Banana Spin

- 28 grupos de regressão Node/VM aprovados (expectativas de preço e estrela ajustadas); 60/60 vetores antigos do Ninho idênticos; 24 e 25 voos de cofre v2/v3; testes de teto, FPS, segredos, baús e migração passaram.
- Migração de save simulado V4.4.3: 5773 Tokens, 774 estrelas, 287 Cristais, 30/30 skins, skin 20 equipada, quatro poderes antigos guardados, um usado e contador de garantia preservados. Backup do save anterior confirmado. Compras novas e antigas coexistem e permanecem válidas após recarregar.
- Loja: preços ascendentes 24, 34, 48 e 58; compra desconta o valor correto. Portais com estrela pagam 3 Tokens antes de nível, tanto Clássico quanto Turbo; Treino não paga. Checkpoint evita desconto retroativo e sobreposição de bônus de nível.
- Casca: deslizamento continua em 0,7 s, força lateral limitada, sem impulso vertical adicional; giro puramente visual, com animação desligada ou preferência de movimento reduzido sem giro. Teste comparativo do deslocamento antes/depois e visual com Chromium.
- Chromium 158 automatizado, local: 1366×768 e 390×844, loja, cofre, coleção, arrasto rápido do mascote (símbolo bravo sem sobrepor as aves), casca e giro, game over com lápide. Nenhum erro de execução ou requisição HTTP com erro, sem overflow horizontal no teste mobile. Não realizado teste em celular físico, medição de desempenho no notebook do usuário ou implantação do GitHub Pages/Discloud.
- O visual usa os quatro ícones fornecidos pelo responsável. Licenças de terceiros não foram verificadas.

# V4.4.3 · Cristais Orbitais

- Nome, ícone e cores da coleção local atualizados; não há mudança nas regras do jogo nem no formato do save.
- Node VM com DOM simulado: 28 grupos de regressão aprovados, mais os testes de teto do cofre, retirada parcial, FPS e preservação de saves.
- Save simulado V4.4.2 com 287 unidades de coleção, 30 skins e contador de garantia igual a 1: preservado na V4.4.3. Reabrir na V4.4.2 também preservou saldo e skins. Nome mostrado: 287 Cristais Orbitais.
- Limites do Discord permanecem 48 por dia e 192 guardados, sem conversão de Cristais e sem mudança no bot.
- Sintaxe JavaScript conferida. Sem validação visual em navegador nesta revisão exclusivamente de apresentação.

# V4.4.2 · Hard Test

## Resultados
- 28 grupos de regressão JS: migração, saves, Ninho anterior, cofre v1/v2/v3, colisão, recuperação, tutorial, poderes, loja, skins, configurações, interface. 8 grupos de rádio e 6 grupos de segredos aprovados. Testes adicionais hard.cjs: cap e migração, código inválido/edição, taxa limitada em 75/90/120/144/240 Hz, contador após pausa. Save V4.4.1 com 30 skins, seis secretas e 154 Ovinhos reabriu sem perder campos, com ordenação das listas normalizada pelo catálogo.
- 12 grupos do Cofre Python com 74 vetores JS/Python, incluindo 48 novos créditos, fila concorrente, cargo/identidade, limite de 192, legado de 2400, tempo mínimo/expiração, rejeição de replay repetido, falha de gravação e renovação sem mudar os prêmios. Usou economia.executar/normalizar reais com disco/relógio simulado.
- discord.py 2.7.1 real: 24 subcomandos /ovo, orbitalcofre com código opcional; instalador preserva código anterior, backup e idempotência. Sem login do Discord, sem sync remoto.
- 90 s de voo real automatizado em Chromium por modo, inputs de teclado, 44 portais Clássico, 52 Turbo, nenhuma derrota e uma recuperação no Turbo. Mediana de 60 FPS nos mapas visitados na máquina de teste, qualidade média; não corresponde ao hardware do usuário. Mais 300 s simulados por modo: 175 portais Clássico, 196 Turbo; todos os 12 mapas, nenhuma derrota, uma recuperação Turbo. 
- Medições sintéticas de 100 quadros por mapa/qualidade antes e depois, 10 descartados para aquecimento. Expresso Urbano em qualidade média: mediana 4,2 → 3,6 ms, p95 11,1 → 5,4 ms. Em baixa: p95 3,0 → 2,3 ms. Em alta: p95 7,9 → 7,9 ms. Outros cenários têm variação; não demonstram ganho universal. A revisão visual final removeu a grade genérica redundante no metrô e o último teste de bancada e interface usou a versão final.
- Chromium: 390×844, 320×568, 740×360, 1280×720; toque padrão, Rage sem pulo, toque opcional, playlist local com áudio real/troca/limpeza, um segredo e persistência, cofre legado/final, duas abas concorrentes e recuperação do save. Sem erros inesperados de página/console ou requisições durante os voos.
- Testes feitos localmente, sem alterar o site publicado, a Discloud, os dados do bot ou o navegador do usuário. Celular físico e GPU Intel HD 520 ainda precisam de verificação pelo usuário. Códigos de resgate são simulados; não há prova de jogo humano.

# V4.4.1 · Cofre

Limite diário aumentado de 24 para 48, um voo por dia. Seis baús de 1 a 8. Saldo máximo guardado de 2400, retirada de até 2448 com os ganhos do voo. Teste de máximo, uso único e bloqueio de um segundo crédito diário.

# Validação V4.4.0

- 28 grupos gerais, 8 da rádio e 6 específicos da V4.4 em Node. Migração da V4.3.1 e testes com versões antigas. Os 60 vetores do Ninho original coincidiram.
- Em 300 coletas simuladas, 153 deram Ovinhos, incluindo a garantia do terceiro. É uma amostra com semente fixa.
- Piloto automático por 300 s simulados no Clássico (175 portais) e 300 s no Turbo (196 portais), passando pelos 12 mapas. Não mede FPS no hardware do jogador.
- Chromium 158 automatizado em 390×844, 320×568, 740×360 e 1280×720. Testados toque, pausa, Rage, configuração de voo, persistência de segredo e reprodução de dois arquivos locais no navegador, sem avaliação auditiva humana.
- 10 grupos com a economia do bot em ambiente simulado, incluindo 73 comparações JS/Python nas três versões do Cofre. O teste de falha de disco provoca erro de propósito e verifica que o saldo não muda.
- Não houve push nem deploy, testes em celular físico, navegador interno de rede social, login Discord, Discloud ou banco de produção. O servidor privado de sincronização não faz parte desta edição. Progresso local pode ser editado por quem controla o navegador. O replay limita créditos falsos, mas não elimina automação.

---

# Validação V4.3.1

- 27 grupos de regressão de jogo aprovados, incluindo 60 vetores do Ninho; 8 grupos de rádio adicionais aprovados (DOM e Audio simulados).
- Teste de reprodução tardia, continuidade nas transições, dez faixas sem repetição em cada ciclo geral, seleção de playlists, reprodução fixa e próxima faixa, migração de preferências, visibilidade/mudo, cancelamento e recuperação de erro.
- Sintaxe JS verificada. Dez MP3 decodificados integralmente; relatório de volume e hashes em revisao/.
- Não foi possível rodar Chromium real nesta etapa porque seu executável está ausente. Não houve escuta auditiva, teste de alto-falante, teste de dispositivo físico nem mensuração de FPS na V4.3.1.
- Antes do push, sirva esta versão localmente. Clique na rádio, selecione playlists, ouça faixas, confira volume, mude de mapa e alterne entre pausa e menu. Compare os níveis de volume com os efeitos do jogo. Verifique o número V4.3.1 em Créditos e licenças.

---

# Validação V4.3.0

- 27 grupos Node VM, sem falhas; 26 skins com física idêntica, migração de progresso, curva XP/ledger, recarga, mascote e temas, entre outras regressões.
- 60/60 vetores do Ninho original idênticos à V4.0.1.
- 600 s de jogo simulado a 120 passos/s, piloto automatizado com inputs (sem reposicionar o jogador): Clássico 300 s/168 portais/82 estrelas, Turbo 300 s/189 portais/92 estrelas/2 recuperações. Nenhuma derrota, estado inválido ou save inválido.
- 12 mapas × 3 qualidades × 32 quadros por configuração e versão comparados com Canvas nativo, não FPS de navegador. Consulte benchmark e relatório da entrega.
- 9 grupos Python aprovados; 49 vetores JS/Python do Cofre v1/v2. As duas versões suportam créditos de uso único e a mesma carteira/limites.
- A página publicada anterior foi aberta e teve voo e pausa testados na sessão de navegador remoto. A versão nova foi testada no motor real com DOM e áudio simulados; não se afirma validação de 10 minutos em navegador, renderização completa do HTML/CSS, hardware Intel HD 520, celular físico, som audível ou bot em produção.

## Verificação local antes de publicar

1. Faça backup e sirva a V4.3.0 em pasta separada. Teste Clássico/Turbo em 960×540, Equilibrado e 60 FPS. Use Expresso Urbano como mapa inicial, anote FPS mínimo/médio e compare com V4.2.0. Repita no Econômico se necessário.
2. Teste poderes com estoque de dois, tente repetir durante efeito e recarga, pause durante recarga e confira que não gastou item inválido.
3. Verifique XP, conquistas e saldo existentes antes/depois no mesmo navegador/origem. Seleção de novas skins só existe na V4.3.
4. Abra/feche a esfera, faça carinho, cochilo, dança, giro, clique, arrasto e teste teclado e toque; troque os temas e recarregue.
5. Publique o site antes de substituir o módulo Python opcional. Confira link v=2, crédito parcial/total, reuso rejeitado. Ninho antigo deve continuar funcionando.

---

# Validação V4.2.0

- 23 grupos de testes Node VM aprovados, DOM/áudio simulados, incluindo impacto de chão/teto/portal nos três modos normais, recuperação, 200 portais por modo, progressão monotônica com teto, raridade de banana (15 Clássico, 32 Turbo, 0 Treino), baús, código do cofre, migração e loja.
- 60/60 voos do Desafio do Ninho original permanecem idênticos à V4.0.1.
- Patch Python: 8 grupos aprovados com o motor real economia.executar e normalizar do bot fornecido, usando disco, relógio e config simulados. Não usou dados de produção. 25 vetores do JS conferidos com Python; concorrência, replay, retirada parcial/total, prazo, saldo, manutenção, corrupção e falha de gravação.
- Capturas dos 3 mapas foram produzidas com canvas real. Não são capturas de navegador completo. Chromium, hardware do usuário, celular físico, áudio audível e conexão real do bot não foram testados.
- Testes e logs estão na pasta revisao da entrega. Antes de publicar, siga os passos manuais abaixo e os do patch do bot. Teste também a aba Cofre no celular, o código em cópia/cola, o saldo atualizado e o bloqueio de um código já usado.

---

# Validação independente V4.1.1

Executada com Node.js, VM isolada, DOM/áudio simulados e o game.js real injetado apenas para leitura e controle determinístico durante testes. A captura do cenário usa o renderizador Canvas real via @napi-rs/canvas. Não foi possível iniciar Chromium neste ambiente (o executável real está ausente); portanto não se afirma nova validação visual de HTML/CSS, áudio audível nem celular físico.

**19 grupos aprovados**: recuperação, temporizador em 20–240 Hz, pausas, perda de foco, tecla repetida e configurável, toque iniciado antes da colisão, arrasto, escudo, banana, última vida, baús, estrelas, Rage/Hitbox, 21 skins, tutorial, migração/retorno, save inconsistente, progressão e áudio simulado.

- Ninho: 60/60 tickets e entradas iguais à referência V4.0.1 geraram a mesma sequência de replay, vidas, estrelas, pontuação e código; 45 completaram com estrelas.
- Voo de 3 segundos sem impactos em 20, 30, 60, 120 e 240 Hz: 3 vidas em todas as simulações; variação máxima de altura entre resultados de 0,027 unidade e diferença de até um passo fixo (1/120 s).
- Saves representativos: saldo, recordes, skins e conquistas preservados; alias 14 → 19; contas privadas e tokens reais não foram utilizados.
- Material adicional: `revisao/resultado.log` e `revisao/testes/revisao.cjs` fora da pasta do site.

## Teste manual recomendado antes de publicar

1. Em 1280×720 e no seu Fedora, inicie uma rodada, bata no chão/portal e observe o aviso de 2 s. Continue por Espaço, depois por toque e por tempo.
2. Segure A/D e bata; solte a tecla; confirme que o personagem não desliza sozinho. Faça o mesmo arrastando o canvas.
3. Durante a recuperação, abra configurações ou saia da aba; retome e confirme que o tempo congelado é preservado. Teste tela cheia e F11.
4. Teste a banana, baú, escudo, poderes, primeira e última vida. Recarregue e confira estrelas, tokens e skin.
5. Em celular, teste retrato/paisagem, botão Voar, controle lateral e legibilidade do aviso.
6. Ouça as trilhas e confira que o volume e as teclas continuam editáveis. Não é necessário testar a integração privada para publicar a edição visitante.

---

# Histórico: relatório entregue pelo Claude na V4.1.0


Executada em Chromium headless (Playwright) sobre servidor local, comparando com a V4.0.1 intacta. Os scripts estão no pacote de entrega (`testes-v4.1/`, não publicar).

## Automatizado
- **Migração de saves** (11 cenários + persistência + volta): banana clássica (14) e HD (19) migram para a mesma skin; skins 15–21 mantêm a identidade; perfil (tokens, estrelas, recordes, conquistas) idêntico; um save gravado pela V4.1 abre na V4.0.1.
- **Desafio do Ninho**: 60 tickets com entradas idênticas (piloto automático + aleatórias) geram replay, código, score, vidas e estrelas **idênticos** à V4.0.1 (45 chegaram aos 6 portais).
- **Colisão**: trajetória idêntica nas 21 skins com a mesma entrada; Rage atravessa sem perder vida; Hitbox (raio 0,145) passa onde o raio normal (0,285) bate.
- **Física por FPS**: 20, 30, 60, 120 e 240 FPS, mesmo score e vidas; maior diferença de altura 0,087.
- **Tutorial** (9 verificações), **música** (11), **acessibilidade** (8), **metas de skins vs requisitos** (21 skins).
- **Rede**: sem 4xx/5xx; menu carrega 1.591 KB (antes 2.775 KB); nenhuma música baixada antes do clique.

## Visual / manual-assistido
Capturas conferidas: menu 1280×720, tutorial, game over, coleção, retrato 390×844. Não substituem teste em aparelho real.

## Ainda precisa de hardware real
Fluidez no i3-6100U/HD 520, toque em celular físico, tela cheia nativa, áudio audível, login Discord e Galopeirando.

---

# Validação V4.0.1

- Abra a coleção como visitante. Confira 22 skins, inclusive Galinha Banana HD, Galopera e Cavalelha. Complete as metas locais, selecione as novas skins e confira a persistência após recarregar. A aba Pets deve estar bloqueada.
- Migre um save V4.0 contendo o campo antigo pet. Estrelas, tokens, recordes, skins e poderes permanecem. O campo pet deixa de existir no novo save.
- No serviço conectado, faça login com uma conta do Nosso Ninho que possui pets. Confira somente os animais do inventário da conta, raridade, bônus, apelido e estado equipado. Confira os ícones na ausência de imagens e as fotos reais quando disponíveis.
- Equipe e desequipe pelo site. Confira o estado no Discord e o companheiro visual no voo. Troque o pet no Discord; aguarde a próxima consulta do perfil (até 15 segundos com a aba visível). Remova a participação e verifique o bloqueio do inventário.
- Confira que requisições sem sessão, sem origem válida, usando outra conta ou tentando equipar um pet alheio são recusadas. A mídia de pets usa o inventário verificado da sessão. Teste o desafio diário e confirme que o bônus usa o pet equipado no bot.
- Teste loja, poderes, 32 conquistas, 12 mapas, tela cheia e os controles da versão anterior.

## Roteiro anterior para regressão

# Verificações V3.3
Regressão local em Node com DOM simulado e Canvas real. Vidas, escudo, baú, banana, estrelas laterais, preços e progresso, teclas e poderes. Chromium sem interface em oito tamanhos, seleção dos cinco mapas, persistência de tecla, trilha calma e abertura do desafio. Replays do jogo conferidos com a regra Python em contas fictícias. Sem testes em aparelho físico ou no Discord de produção.

# Verificações V3.2
- Regressão com a suíte da V3.1.1 (DOM simulado e Canvas real), incluindo saves, loja, poderes, mapas, PatPat e conquistas.
- Chromium headless local, tela cheia via botão, FPS e WASD ligados. Medições da área 16:9, cabeçalho e rodapé em 1366×768, 1920×1080, 1024×600, 800×360, 640×360, 568×320, 390×844 e 320×568. Reprodução local e mudança por seletor. Não equivale a teste em celular físico.
- Verificação dos cinco MP3 originais com ffprobe. Instalador opcional testado com respostas simuladas. O download real dos MP3 de Kevin MacLeod retornou 503 neste ambiente. Não foi feita publicação no repositório.

# Verificação V3
Testes automatizados com Node.js, DOM simulado e contexto de Canvas real (@napi-rs/canvas):
- Sintaxe JavaScript, carregamento do jogo e dos arquivos de imagem.
- Migração de dados anteriores, saldo migrado, skin selecionada e recordes.
- Navegação entre menu, coleção, loja e jogo; contagem de 19 skins, 7 mapas e 22 conquistas.
- Configurações, seleção de resolução personalizada 1024×576, limite de FPS, exibição do contador, animação e persistência.
- Mascote: seguimento de cursor, arraste, soltura, reação com P.
- Compra/estoque de poderes, exclusividade de ativação, consumo, duração congelada na pausa.
- Rage: cinco portais destruídos e cinco pontos ao fim de três segundos; recorde não assistido preservado.
- Velocidade incrementa o deslocamento; Hitbox expira após cinco segundos.
- Controles WASD: deslocamento lateral.
- Treino não dá progresso, recordes nem ativa poderes.
- Modo turbo e conquistas, passagem pelos sete mapas, nível, recordes e voo com impulso manual simulado até 24 portais.
- Persistência dos dados ao recarregar.

Limitação: os testes simulam DOM e registram imagens de Canvas, não constituem uma sessão real em Chromium/Firefox. Recomenda-se uma rodada manual no navegador do usuário (desktop e celular), principalmente arraste, toque e layout, antes de publicar. Não foi executado teste de FPS no notebook do usuário.

## Regressão adicional V3.1
Aprovado no Node.js com DOM simulado e Canvas real:
- Migração do save V1 e de um save V3 com saldo compatível; persistência de níveis, compras, skins, configurações, recordes, poderes e mapas.
- Save editado com saldo impossível: rejeitado. Inventário impossível, mesmo com checksum ajustado: rejeitado.
- Conquistas adulteradas: recalculadas.
- Uma cópia danificada: recupera outra válida; duas cópias danificadas: modo treino, não sobrescreve dados, reset apenas por confirmação.
- Duas instâncias com save compartilhado: escrita antiga rejeitada; Web Locks (concessão/recusa simuladas) e compras antes da reserva testadas.
- Estrela coletada antes de completar o portal, seguida de saída: não rende moeda. Iniciar/abandonar mapa: não registra visita.
- Configurações fora dos limites: normalizadas.
- Todos os testes de regressão V3 repetidos (incluindo Rage 5 portais em 3 segundos e voo simulado por 24 portais).
- Arquivos e WebP inspecionados; sintaxe JavaScript OK.

Limitação adicional: tentou-se iniciar Playwright/Chromium real, mas o executável do navegador não estava instalado (wrapper sem binário). Portanto CSP e Web Locks reais, layout e toque em navegador devem ser confirmados localmente. Teste mínimo: abra o site com Python http.server no localhost, verifique menu e imagens, jogue, compre um poder se houver saldo, recarregue, abra outra aba e verifique aviso de progresso bloqueado. Não apague saves reais para testar; use novo perfil de navegador para ensaios de corrupção.

## V3.1.1 — PatPat
- P com o cursor sobre o mascote: agora exibe corações e PatPat; não exibe passarinhos girando.
- Arraste até a borda: reage com passarinhos girando, encerra o efeito de carinho e mantém o retorno à posição original.
- O temporizador encerra a reação e restaura a dica de controle. P durante a partida continua reservado à pausa.
- Todos os testes automatizados de regressão de V3.1 passaram novamente. A animação CSS em navegador real ainda não foi validada.

## Resultados automatizados da V4.0.1

- Chromium em ambiente isolado: 22 skins disponíveis na coleção; desbloqueios cumulativos; seleção e migração do save V4.0; visitante sem requisições à API e sem companheiro; layout de 375 px sem transbordamento.
- Chromium com API simulada: coleção real representada pelo retorno autenticado; equipar/desequipar; atualização após troca externa em 15 segundos; retirada dos pets quando a participação deixa de ser válida.
- API Python com OAuth, bot e Cofre simulados, memória de economia descartável usando as regras originais: propriedade do pet, troca, desequipar, ausência de sessão, ID divergente, origem inválida, cargo removido, restrição de fotos, resgate único e bônus. 20 replays do desafio conferidos.
- Regressões de voo, vidas, loja, poderes, saves, conquistas, controles, corrupção local, pesquisa de teclas e modos de jogo aprovadas.
- Pendente: execução com Discord, Cofre e hospedagem HTTPS reais. Nenhuma conta ou saldo de produção foi usado.
