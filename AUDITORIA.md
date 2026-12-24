# V4.7.2 · Controles de voo

- O mouse disparava o voo ao pressionar e depois o mesmo gesto iniciava o arrasto. O cenário agora distingue clique e arrasto até a soltura. A margem é de 5 pixels CSS com mouse e 9 com toque. O clique deve durar menos de 450 ms e o toque curto menos de 300 ms. O botão Voar por toque continua imediato.
- Cada seta usa a identidade do dedo ou a tecla física. A direção só é liberada quando o último comando correspondente termina. O arrasto só assume o controle após movimento horizontal e usa a projeção do personagem. O limite de velocidade lateral permanece o mesmo.
- Pausa, impactos, troca de partida e cancelamento invalidam gestos pendentes. Um toque secundário aciona os controles mesmo quando o navegador omite o clique sintético. A perda de foco e a rotação em dispositivos de toque interrompem a partida.
- O espaço para os controles passou a acompanhar a área útil. Telas pequenas têm cartões compactos e detalhes roláveis no resumo. O ícone de tela cheia usa um desenho vetorial para evitar o quadrado de caractere ausente.
- O patch contém apenas HTML, JavaScript, CSS e documentação. Mantém os arquivos de mídia, as chaves de progresso, a economia e o formato dos replays do Cofre.

# V4.7.0 · Plantão no Ninho

- A base é a V4.6.1, incluindo a arte de troféu desse patch. Os assets novos são locais. A imagem da Galinha Batman e os clipes vieram do material enviado. A nova skin usa um recorte do cão com a banana completada. O boné foi redesenhado em SVG sobre o mascote.
- O perfil público ganha o identificador estável 31 para Salsicha Split e o segredo vigia. A edição autenticada mantém seu contrato anterior. Os identificadores antigos, as regras do Cofre, a economia, as chaves de armazenamento, as colisões e a física do voo continuam iguais.
- Um diálogo nativo isola o teclado e impede cliques no menu enquanto a cena está aberta. A vigia usa um reprodutor temporário e as regras de pausa da rádio e do show. O contador de aura dura só enquanto a cena está aberta. A fila de conquistas aguarda o fechamento.
- Os clipes H.264 são carregados um por vez e sem faixa de áudio. A vinheta e o retrato também só são solicitados sob demanda. O navegador precisa ter suporte a MP4/H.264. O servidor deve entregar os novos arquivos junto com o HTML e o JavaScript.

# V4.6.0 · Natal no Ninho

- Base V4.5.1. Alterações em index.html, style.css, game.js e jazz.css, mais cofre.css e assets/natal.svg. Os arquivos do bot, o cálculo das recompensas, as faixas musicais e a simulação do voo foram preservados.
- A área do mascote escondia o contorno e a sombra da esfera. No show ela permite o transbordamento. No menu comum há margem de recorte adicional onde o navegador oferece suporte.
- Cada conquista usa uma arte ligada ao seu identificador. O troféu usa o arquivo do projeto. As demais artes usam curvas vetoriais e a mesma função na coleção e nos avisos. Dois nomes de conquistas se repetiam. O marco de 250 portais passou a se chamar Entrega expressa. O identificador continua sky4.
- Os rastros usam as partículas do impulso. O número de partículas de cada perfil foi mantido. A compra exige saldo, autorização de escrita local e um ID disponível. O validador recusa IDs duplicados ou desconhecidos e desconta o custo dos rastros ao verificar as despesas com poderes. A cópia anterior à compra não substitui os dois registros ativos.
- O evento depende do relógio local. A verificação ocorre na inicialização, ao restaurar a aba e nos limites de data. Nenhuma recompensa depende dessa data.
- O navegador convertia quantidade vazia em zero e podia montar um código de depósito. Agora o resgate parcial exige inteiro no intervalo exibido. Só a ação de guardar envia zero. A alteração do campo invalida o código anterior. O bot continua confirmando as transações.

# V4.5.1 · Jazz Night

- Base local V4.5.0. O patch modifica index.html, game.js, README.md, TESTES.md e AUDITORIA.md e adiciona jazz.css. Nenhuma faixa ou imagem externa foi adicionada. O palco usa SVG, CSS e os arquivos originais do jogo.
- A reprodução do show só começa por ação do jogador. O áudio da rádio permanece pausado, sem trocar a fonte. Ao sair, o áudio temporário é liberado. Eventos de sessões encerradas são ignorados.
- O aviso vem da lista de conquistas novas depois de salvar. O catálogo é reconstruído ao carregar sem enviar avisos retroativos. As duas conquistas novas são locais da edição pública. O jogo continua usando as mesmas chaves de armazenamento. Voltar à V4.5.0 pode descartar os dois segredos novos quando o progresso for salvo naquela versão.
- Os efeitos usam a preferência de movimento reduzido e os controles de animação, luz e partículas. Nenhuma alteração na física, no bot, na economia ou na validação do Cofre.

---

# V4.5.0 · Luzes em órbita

- Base local V4.4.4. A atualização inclui index.html, game.js, style.css, settings-tabs.js, segredos.js, segredos.css e os três documentos README, TESTES e AUDITORIA. A pasta assets e os créditos musicais permanecem iguais.
- O painel usa botões com foco de teclado, abas com setas e cancelamento da captura de teclas ao trocar de categoria. O jogo continua responsável por validar e salvar as preferências.
- A renderização guarda uma camada de fundo por vez. A chave inclui mapa, proporções, resolução, perfil, iluminação e intensidade dos reflexos. Durante a troca de paleta, a cena é redesenhada. Reflexos são simulados no Canvas 2D. A textura de voo nos perfis leves conserva a proporção da skin.
- Menos desenhos fora da tela, menos alocações de partículas, portais percorridos em ordem de profundidade e coleção montada ao abrir. As duas interações do menu são locais e cosméticas.
- Mantidos o formato do progresso, os nomes das chaves locais e as regras de economia. A atualização não exige migração no bot e não adiciona chamadas externas. Consulte TESTES.md para as medições e limites da revisão.

---

# V4.4.4 · Hangar & Banana Spin

- Atualização do jogo público: recompensa por estrela reduzida de 4 para 2 Tokens, compras de acordo com a nova tabela; XP, Cristais, Ovinhos e saldo anterior preservados. Checkpoint economyStars valida a transição. A nova validação de estoque considera a faixa de valores das duas épocas, sem repreçar itens existentes. Como antes, checksum local não constitui autenticação.
- A chave de backup pré-migração previne perda do save anterior em downgrade; não inclui ganhos posteriores. A edição privada autenticada continua no modelo econômico anterior. Nenhum ajuste de bot ou de resgate.
- Ícones locais, sem dependências de rede. Nenhuma alteração nas regras de portal, hitbox, baús, física, tempo de recuperação, limite do cofre ou protocolo de replay. Rotação de escorregão apenas no sprite. Reação de raiva usa movimento do ponteiro, cancelada ao sair da tela ou ao iniciar outra reação.
- As imagens fornecidas não vieram acompanhadas de licença; confirme autorização de distribuição antes do push.

# V4.4.2 · Hard Test

- Limite do cofre de 192, verificado no bot; saldo anterior de até 2400 permitido exclusivamente para evitar perda. Nenhum novo ganho acima do teto e nenhum voo novo enquanto cheio. Ganhos de coleção continuam exclusivamente locais.
- Validação transacional de identidade/cargo, ticket de uso único, janela diária brasileira e prova inteira. Troca de ticket durante o dia mantém a parte que define os portais e os prêmios. Códigos inválidos e saldo alegado pelo cliente não dão crédito. O site mostra um retrato do saldo e não é autoridade.
- O jogo público estático e seu checksum local não constituem anticheat robusto: é possível automatizar controles e alterar o próprio progresso local; a segurança dos créditos promocionais depende de atualizar o bot e não confiar nesses valores. Sem mudança no sistema geral de carteira, pets, XP ou Desafio do Ninho.
- Registro do comando: instalador insere apenas o necessário no __init__.py antes de comandos.instalar(bot), com backup e verificação de sintaxe. Se o grupo de comandos está cheio, avisa sem remover outro comando. Nenhuma credencial ou arquivo de dados foi incluído na entrega.
- CSP permanece restrita à própria origem e a arquivos locais blob de áudio; não adicionamos Spotify, scraping, tokens ou acesso de terceiros. Referência: https://developer.spotify.com/documentation/embeds/terms.

# V4.4.1 · Cofre

Limite diário aumentado de 24 para 48, um voo por dia. Seis baús de 1 a 8. Saldo máximo guardado de 2400, retirada de até 2448 com os ganhos do voo. Teste de máximo, uso único e bloqueio de um segundo crédito diário.

# Revisão V4.4.0
O navegador aceita mídia local e blob: para reproduzir a seleção temporária. Nenhum arquivo de áudio pessoal ou nome vai para o servidor. A interface usa textContent. A CSP mantém scripts e conexões restritos à origem. Não há compartilhamento de playlists ou avaliação do conteúdo das letras.
O save ganhou eggs, dry e secrets. São dados cosméticos com validação de tipo, intervalo e lista de IDs. Versões antigas iniciam com campos vazios. O saldo do Discord permanece independente, recalculado no bot pelo replay. O módulo aceita oc1, oc2 e oc3, com o mesmo ticket de uso único, limites e carteira. O controle de saldo não impede pilotos automatizados. Nenhuma alteração na instalação privada foi feita.

---

# Revisão V4.3.1 — Rádio Orbital

- Nenhuma mudança de permissões na CSP, no formato de save de progresso, na API, no bot, no algoritmo de replay ou na carteira do Cofre. O player faz somente solicitações de MP3 da origem local; links de atribuição externos são opcionais.
- Os dez arquivos foram obtidos das páginas individuais com CC0 e recodificados localmente; metadados de origem e autoria foram mantidos nos MP3. Consulte MUSIC_LICENSES.md. Não há garantia contra reclamações automatizadas ou direitos de terceiros.
- Preferências de áudio usam as mesmas chaves; novos campos musicEdition e musicResume são validados, e apenas a seleção fixa de uma música removida muda para automático. O progresso não é migrado nem regravado por causa da atualização de áudio.
- A troca de faixa cancela solicitações pendentes; o player usa um único elemento Audio, sem sobreposição entre faixas. Em erro, apresenta opção de tentar novamente ou avançar; uma aba escondida pausa o áudio.

---

# Revisão V4.3.0

A atualização mantém as chaves e o esquema de save e a política CSP. A progressão visual é recalculada a partir do mesmo XP; o checkpoint antigo e o campo rewardDebt preservam a validação contábil e impedem nova concessão de tokens por marcos já contabilizados. Conquistas de nível e coleção anteriormente ganhas continuam aceitas se as estatísticas correspondem aos requisitos antigos. Os novos IDs são 22–26. Em rollback, versões antigas desconhecem essas seleções.

O cofre v2 amplia a área de coleta sem alterar a carteira, a duração, a validade e o limite diário. O código oc2 é validado em Python com a mesma simulação do site; oc1 continua válido, sem permitir validar dois voos no mesmo dia. A economia real e o site publicado não foram alterados. Não há nova autenticação, telemetria ou API. A segurança continua limitada à validação do replay e da transação; isso não detecta automação nem torna o save local inviolável.

---

# Revisão V4.2.0 — Cofre

O GitHub Pages é estático, e não autentica nem confirma saldo. O cofre inclui uma fotografia do saldo na URL pessoal, mas o bot ignora esses valores para qualquer crédito. O replay é simulado no servidor, com ticket vinculado à conta do Discord, limite diário, prazo e validação de quantidade. O crédito promocional, histórico, saldo restante e rotação do ticket são gravados em uma única transação da economia existente. Repetição do código, tentativa de uso por outra conta e retirada acima do saldo são rejeitadas. Apenas um voo validado por dia e até 24 Ovinhos novos; sem pagamento real nem transferência.

Isso NÃO é antitrapaça inviolável: uma pessoa pode editar o que vê no navegador e automatizar uma sequência válida de ações; o servidor não consegue distinguir um humano de um programa. O limite de recompensa reduz o impacto. Não distribua créditos de valor monetário, permissões sensíveis nem bens externos com base nessas provas. O site não sincroniza em tempo real: abra o link atualizado após cada confirmação. Não inclua arquivos privados no repositório do jogo. 
O patch é aditivo, o bot real e seus dados não foram modificados nem publicados. Testes usam cópias simuladas e o motor real. O Desafio do Ninho original foi comparado em 60 casos e mantido intacto.

---

# Revisão V4.1.1

A atualização corrige estados de corrida e controles no voo casual. Não modifica o algoritmo inteiro do Desafio do Ninho, o formato dos saves, a política CSP, a chave local de armazenamento nem os endpoints privados. Foram testados recuperação de backup e bloqueio de saves inconsistentes. Não há promessas de antitrapaça inviolável: o checksum de um save local não é autenticação criptográfica. O progresso público no navegador não serve como fonte confiável para resgates reais.

O login/sincronização de Discord e o bot continuam dependentes da infraestrutura privada e não foram ativados ou testados nesta entrega. Nenhuma credencial ou backend foi incluído.

---

# Correção V4.0.1 — pets do Discord

Pets locais foram desativados. O perfil autenticado recebe apenas dados sanitizados dos pets realmente possuídos na economia do bot. A troca de pet usa a regra existente pets.equipar dentro de economia.executar, com o ID da sessão, participação e cargo. A API de alteração exige POST, JSON, Origin exata e identidade da conta. Não recebe saldo, bônus nem inventário do navegador. A rota de fotos aceita somente arquivos do catálogo autorizados por uma consulta autenticada recente e checa o cargo. O site público não contém dados de jogadores. O servidor revoga o acesso aos pets quando a sessão termina ou a participação é perdida. O perfil é consultado a cada 15 segundos com a aba ativa.

# Escopo V4.0

A análise mais abaixo é histórica. A V4 permite conexões à própria origem e o serviço privado acrescenta imagens de avatar do CDN do Discord. O pacote público não precisa de segredos. O save do jogo não é fonte de créditos de Discord. O bot valida membro, cargo, sessão, replay, prazo e limite diário. Não há garantia contra automação ou manipulação do progresso pessoal.

# Orbital · Animals — auditoria de segurança e integridade V3.1

Data: 18/12/2026. Base: ZIP "bichos em orbital compactado.zip" fornecido pelo proprietário do projeto. Todos os 15 arquivos do ZIP eram idênticos aos da V3 entregue anteriormente. O arquivo não incluía histórico Git, credenciais nem os arquivos ocultos .gitignore e .nojekyll. Validação e revisão abaixo se restringem a esses arquivos e às correções da V3.1; não abrangem uma hospedagem ativa, a conta GitHub ou o computador do proprietário.

## Resultado da análise

| Item | Resultado |
|---|---|
| Credenciais/segredos | Nenhum identificado na inspeção de arquivos e busca de padrões comuns de chaves, credenciais e chaves privadas. Os "tokens" da loja são moeda virtual, não credenciais. |
| Coleta de dados | Nenhum formulário, login, cookie, telemetria, geolocalização, câmera ou microfone identificado no jogo. Progresso e configurações locais. |
| Rede externa | Nenhum código de fetch/XHR/WebSocket/EventSource/sendBeacon detectado. Único link externo no HTML é convite Discord solicitado; fontes e sprites são locais. |
| Exposição de imagem | Todos os 7 WebP validados e sem EXIF/XMP detectados; fontes incluem arquivos de licença. A autorização de uso de memes/imagens não foi verificada. |
| Injeção de HTML/JS | Removido o único uso de innerHTML (antes montava texto fixo com número). Conteúdo dinâmico usa textContent; nenhum eval, Function ou document.write detectado. |
| Defesa adicional | Content Security Policy via meta: scripts, CSS, imagens e fontes locais; sem conexões de API, objetos, frames, workers, formulários ou base URI externa. Meta de referrer no-referrer, link Discord rel=noopener noreferrer. |
| Progresso | A versão original aceitava inconsistências no saldo, estoque, recordes e conquistas. V3.1 valida campos, limites, relação de saldo e ganhos, gasto, compras, consumo, recordes, desbloqueios e níveis. |
| Corrupção/concorrência | Duas cópias do save com revisão e checksum simples; recupera a cópia válida mais recente. Ambas inválidas: treino e opção explícita de reinício, sem sobrescrever automaticamente. Web Locks quando disponível e checagem de mudanças para evitar sobrescritas de outra aba. |
| Atalhos de jogo | Na V3 estrelas rendiam antes de concluir a passagem; e mapas podiam ser marcados por simplesmente iniciar. Agora recompensas e visita exigem atravessar portal. |
| Publicação | Restaurados .gitignore e .nojekyll; sem dependências npm do jogo, sem node_modules. Verifique arquivos rastreados e histórico Git antes de tornar público. |

## Limitações fundamentais

- O jogo continua estático. O próprio jogador controla JavaScript, navegador e armazenamento. A verificação de checksum não é uma assinatura secreta: não impede uma pessoa determinada de substituir dados, reprogramar o cliente, automatizar comandos, apagar saves ou restaurar uma versão antiga. Não use a pontuação para ranking competitivo verificado, premiações ou dinheiro.
- Os dados anteriores à versão 3.1 não têm assinatura. A migração verifica coerência, mas não prova que resultados antigos são autênticos.
- Web Locks é uma proteção de concorrência, não controle contra um adversário. Sem esse recurso há checagem de revisão/alterações, que não é uma transação atômica. O armazenamento local não é backup remoto; o navegador pode apagá-lo.
- O GitHub Pages registra os endereços IP dos visitantes para segurança, mesmo sem login. O jogo em si não implementa essa coleta. O Discord tem sua própria política.
- A CSP por meta não oferece todos os recursos de cabeçalhos HTTP, como frame-ancestors. A proteção efetiva no ambiente publicado deve ser testada; não é uma auditoria de infraestrutura ou garantia de ausência de toda vulnerabilidade.
- O GitHub Pages gratuito requer repositório público. Ative HTTPS. Todo código e asset publicado é visível; não coloque segredos ou dados pessoais nele.
- A autoria/licença dos memes não pode ser identificada somente pelas imagens enviadas. Confirme permissão para divulgação pública. Os arquivos de licença de Nunito/Caveat estão incluídos.

## Recomendação para futuro ranking online
Manter a mecânica, mas mover perfil, saldo, inventário, desbloqueios e resultados para um backend com autenticação adequada, regras de autorização por jogador, validação do percurso/entrada no servidor e transações atômicas. Não colocar credenciais administrativas em JavaScript público. Isso é uma futura mudança de arquitetura, não foi implementado nesta versão.

Documentação oficial:
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
