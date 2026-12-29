# Orbital · Animals — V4.9.1
Jogo arcade de voo em perspectiva 3D, com animais de memes, 31 skins, 12 mapas, conquistas e loja de poderes, rastros e cursores. O projeto é voltado ao entretenimento da comunidade Nosso Ninho, sem intenção de obter lucro com o site ou o bot Galopeirando. A edição pública funciona como visitante. A edição conectada depende da instalação privada do Galopeirando em outra origem HTTPS.

## V4.9.1 · Orbital Originals

- Seis novas trilhas instrumentais originais, com sonoridades distintas: jazz acústico, electro downtempo, piano solo, ambient, funk instrumental e eletrônica melódica.
- As dez anteriores continuam disponíveis com os mesmos IDs. Nova playlist **Originais Orbital**, faixas avulsas e integração às rádios por estilo e mapa.
- MP3 local carregado sob demanda (cerca de 5 MB adicionais no repositório); preferências de música, save, controles, cursores e física preservados. Créditos em [MUSIC_LICENSES.md](MUSIC_LICENSES.md).
- Teste isolado da rádio: `node tests/radio.cjs` (109 verificações).

## V4.9.0 · Transparency Update

- Seis páginas estáticas: [Sobre](info/sobre.html), [Privacidade](info/privacidade.html), [Termos de uso](info/termos.html), [FAQ](info/faq.html), [Suporte](info/suporte.html) e [Atualizações](info/atualizacoes.html).
- Acesso pelo menu principal e por Configurações → Sobre, em nova aba para preservar a sessão do jogo.
- O aviso é específico da edição pública (GitHub Pages). Sem tráfego adicional de analytics, sem serviço de login novo, sem mudança na CSP do jogo.
- Nenhuma alteração em game.js, assets, preços, física ou estrutura do save. Créditos e avisos de licença preservados.

## V4.8.2 · Tela cheia adaptativa

- Enquadramento proporcional à área de jogo em tela horizontal, ajustes de resolução automática e observação de mudanças nas dimensões do palco.

## V4.8.1 · Cursores personalizados

- 13 temas, incluindo recompensas secretas, loja, coleção, configurações e conquistas relacionadas.
- Backup local anterior à primeira compra de cursor. Versões antigas podem recusar o save após uma compra — não reinicie por esse motivo; retorne à versão atual.

## V4.7.2 · Controles de voo

- **No computador**, dê um clique curto no cenário para subir. A batida de asa acontece ao soltar. Arraste para os lados para mover o bicho sem fazê-lo pular. Para subir durante o arrasto, use Espaço ou sua tecla de voo.
- **No celular**, toque em ↑ Voar e use outro dedo para arrastar para os lados. A ordem dos dedos é livre. Para subir também com um toque curto no cenário, ative Configurações → Controles → Toque no cenário para voar. Essa opção continua desligada por padrão.
- **Direcional na tela** fica em Configurações → Controles → Botões de direção na tela. No Voo do Cofre e no Desafio do Ninho, use as setas para o movimento lateral. O arrasto lateral pertence às partidas comuns.
- Girar o celular pausa a partida. Use Continuar quando estiver pronto. Em telas curtas, deslize os detalhes do resumo para ver todas as metas.

## V4.7.1 · Plantão no Ninho

- **Carinho.** Passe o mouse sobre o Senhor Cachecol e pressione P. No celular, abra a esfera e toque em Carinho. O Senhor Cachecol mantém a boca original, fecha os olhos e ganha bochechas rosadas e um boné de hélice por 2,4 segundos. A esfera fecha ao escolher uma reação.
- **Salsicha Split.** Passe por 48 portais no total e selecione a skin na coleção. O progresso anterior conta. O tamanho visual foi ajustado e a área de colisão é a mesma dos demais bichos.
- **A guardiã do Ninho.** Toque na lua à esquerda do mascote. O menu escurece e a Galinha Batman aparece. Toque no sinal da galinha para ganhar aura e veja o que acontece a cada cinco toques. A aura some ao fechar e não vale moeda. A galinha aparece só nessa cena. A conquista secreta entra na fila de avisos na primeira ativação.
- **Trilha da vigia.** A cena pausa a rádio ou o Jazz Night e toca uma vinheta autoral quando o volume permite. Depois que a vinheta acabar, toque no sinal para repeti-la. Ao sair, a música anterior continua do mesmo ponto. Desligar a rádio mantém a cena silenciosa, exceto durante um show iniciado manualmente.
- **Cine Ninho.** Toque três vezes em Orbital Animals em até 2,2 segundos. Com o título em foco, Enter ou Espaço também funcionam. As setas trocam o curta. Os vídeos não têm áudio e preservam a música que estiver tocando. Feche as cenas com × ou Esc.
- A edição pública tem 32 conquistas comuns e 12 secretas. Mestre da Órbita continua exigindo os oito segredos originais. A versão autenticada mantém a lista de skins e conquistas compatível com o serviço privado. Preserve a pasta e o endereço do site para manter o progresso do visitante.

## V4.6.0 · Natal no Ninho

- **Natal** aparece no menu e na lista de temas de 23/12/2026 a 06/01/2027, inclusive, pelo horário de Brasília. Escolha o tema para ver os pinheiros, as luzes e os presentes. A neve em movimento acompanha as opções de partículas e animação. Sair do Natal restaura o tema anterior. O jogo também faz isso no fim do evento.
- **Jazz Night** continua na tecla J ou na esfera. O Bolotinha mexe as próprias asas atrás do piano. O palco ganha espaço para o brilho da esfera e substitui temporariamente a decoração natalina.
- **Lojinha → Rastros de voo** permite comprar Bolhas (90 Tokens), Carinho (130), Jazz (180) e Cometa (240) na edição pública. A prévia usa a skin selecionada. O rastro fica no progresso local e entra em uso na hora. Para trocar, abra a loja ou Configurações → Efeitos. Os rastros funcionam do Baixo ao Alto Plus com animação e partículas ativas. Movimento reduzido e Batata ocultam o efeito.
- **Conquistas** ganhou 43 símbolos distintos entre os avisos e a coleção. Os segredos continuam atrás de um cadeado até a descoberta.
- **Cofre** separa os Cristais Orbitais das skins e os Ovinhos do Discord. Peça um link pessoal pelo comando `/ovo orbitalcofre`. Depois do voo, escolha guardar ou resgatar, copie o código e envie ao bot no campo de código do mesmo comando. Confira o saldo confirmado no novo link. O jogo mostra quando é preciso retirar parte para caber no limite de 192. O limite de voo continua em 48 por dia. Nunca publique o link ou o código.

### Compatibilidade do progresso

Mantenha o endereço e o caminho de publicação para preservar o progresso do navegador. O jogo aceita os saves da V4.5.1. Os rastros usam o campo opcional `trails` e têm custo separado do estoque de poderes. Mantenha os preços históricos ao alterar o catálogo. A edição privada conectada permanece com o contrato anterior, sem as compras de rastros.

**Antes de voltar de versão**, considere que a V4.5.1 pode recusar um save com gastos em rastros. A V4.6.0 guarda uma cópia local do progresso antes da primeira compra na chave do save com sufixo `:pre-trails-v460`. Essa cópia não acompanha o progresso posterior. Prefira corrigir a versão atual. Se já voltou e apareceu um alerta, não reinicie o progresso nem limpe o navegador. Reinstale a V4.6.0 no mesmo endereço.

## V4.5.1 · Jazz Night

No menu, pressione **J** ou toque na esfera e escolha **Jazz Night**. Para sair, use a mesma tecla, Esc ou o botão **Encerrar**. Entrar na coleção ou iniciar uma partida também encerra o show. O Senhor Cachecol toca saxofone com o Bolotinha ao piano e três convidados na plateia. Os dois segredos novos do jogo público ficam por sua conta!

A apresentação usa **Sax and Piano**, de Maarten Schellekens, que já acompanha o jogo. A rádio, inclusive a playlist local, aguarda na posição anterior e retoma quando o show termina. Se estava desligada, continua desligada. Escolher outra faixa em Áudio substitui o show. O volume da música precisa estar acima de zero. Ocultar a aba ou zerar o volume pausa a apresentação.

Cada conquista nova recebe um aviso de quatro segundos. Avisos simultâneos entram em fila. Em telas pequenas, avisos durante o voo aguardam uma pausa ou o fim da partida. É possível desligar o toque em **Configurações → Áudio → Som das conquistas**. O volume e a chave geral de efeitos continuam valendo.

A edição pública passa a ter 32 conquistas comuns e 11 secretas. Os oito segredos originais continuam sendo o requisito do troféu Mestre da Órbita. A edição privada autenticada mantém as 41 conquistas de antes para preservar o contrato com o servidor.

## V4.5.0 · Luzes em órbita

Escolha o perfil em **Configurações → Gráficos**. Em **Efeitos**, ajuste luzes, reflexos, partículas, rastro, animação do personagem, movimento de fundo e transições. As outras abas são Jogo, Controles, Áudio e Sobre. As preferências são salvas neste navegador.

| Perfil | O que aparece no jogo |
| --- | --- |
| Batata | Cenários simples e textura do personagem dimensionada para o voo. Sem luzes extras, partículas, reflexos ou transições. |
| Baixo | Iluminação suave, algumas animações e rastros curtos. |
| Médio | Cenários mais detalhados e metade das partículas do Alto por evento na animação padrão. |
| Alto | Mais profundidade, luz nos portais e reflexos inicialmente em 35%. |
| Alto Plus | Detalhes mais distantes, brilhos extras e reflexos inicialmente em 65%. |

Alto e Alto Plus guardam intensidades independentes, de 0 a 100%. Use zero para desligar os reflexos. Alguns controles ficam indisponíveis nos perfis mais leves. As escolhas voltam quando o perfil permite. A preferência de movimento reduzido do sistema desliga partículas, transições e animações decorativas.

O modo Automático seleciona Baixo em telas de até 560 px ou com até quatro processadores lógicos informados pelo navegador. Nos demais casos, seleciona Médio. A resolução automática é 1280 × 720 ou 960 × 720 em retrato estreito, independentemente do perfil. A largura manual continua de 480 a 1920 px. O limite automático é 60 FPS e pode ser alterado separadamente. Em telas lentas, experimente Batata e use o contador de FPS para comparar.

As duas estrelas perto do Senhor Cachecol escondem surpresas. Experimente clicar, tocar ou chegar até elas com Tab e usar Enter. Elas não afetam conquistas, moedas ou o save.

## Novidades da V4.4.4 · Hangar & Banana Spin

- Loja em ordem crescente: Velocidade 24, Lento 34, Hitbox 48 e Rage 58 Tokens. Quatro cartões ocupam toda a largura no desktop, com layout adaptado ao celular.
- No jogo público, cada portal continua dando 1 Token; cada estrela confirmada agora dá 2 (era 4); cada nível continua dando 5. XP, estrelas, Cristais, poderes já comprados e saldo anterior são preservados. Em 100 portais com 50 estrelas, o ganho antes de níveis passa de 300 para 200 Tokens.
- Galopêra é a skin existente ID 20 (arte de galo com pera). Nome ajustado, mantendo requisito de 8 estrelas e os desenhos de alta resolução já existentes.
- Ícones enviados pelo responsável do projeto: ovo no Cofre, troféu nas conquistas/recordes, lápide na tela de fim e raiva ao lançar o Senhor Cachecol. O símbolo de raiva não se mistura com os passarinhos da reação de batida. Consulte assets/icons/CREDITOS.md.
- A banana agora é uma casca aberta desenhada pelo Canvas. A colisão mantém o deslizamento lateral de 0,7 s, e o sprite dá uma volta de 360° visual durante esse intervalo, respeitando a preferência de movimento reduzido. Sem impulso vertical nem mudança de hitbox. O Treino e voos validados continuam sem cascas.
- O Cofre do Discord permanece 48/dia e 192 guardados. A versão pública recebe a nova economia de Tokens; a edição autenticada privada mantém a anterior até que seu backend seja adaptado. Nenhuma alteração ou implantação no Galopeirando.

### Compatibilidade de save
O campo economyStars guarda quantas estrelas já existiam na atualização. Assim, cada estrela antiga conserva seu valor de 4 Tokens e cada nova estrela vale 2. A verificação de compras aceita o estoque formado pelas duas tabelas de preço; o saldo e total gasto continuam sendo conferidos. O save válido imediatamente anterior à migração é copiado, quando o armazenamento permite, sob a chave de save com sufixo `:pre-economy-v444`. **Não faça downgrade sem restaurar o save anterior**: depois de ganhar estrelas ou comprar com os novos preços, uma versão antiga pode rejeitar o save. O backup é um ponto anterior e não inclui os novos ganhos. A verificação local não é autenticação nem autoriza crédito externo.

## Novidades da V4.4.3 · Cristais Orbitais

- A moeda local de coleção agora se chama **Cristais Orbitais 💎**. O saldo, os requisitos das skins e os drops permanecem iguais. O Cofre do Discord continua usando Ovinhos 🥚 (48 por dia e 192 guardados). A mudança é apenas visual; não exige migração do save ou atualização do bot.

## Novidades da V4.4.2 · Hard Test

- Cofre do Discord limitado a 192 Ovinhos guardados, com máximo diário de 48. Saldo histórico acima de 192 é preservado e pode ser retirado; novo voo só abaixo do teto. Se os novos ganhos ultrapassarem a capacidade, resgate o excedente junto. A coleção local permanece separada.
- O site indica a capacidade, desativa operações que excedem o teto e limpa códigos antigos ao editar a quantidade. O módulo Python, atualizado separadamente, é a autoridade de saldo. Renovar o link durante o mesmo dia não muda os prêmios sorteados; o ticket é substituído.
- Corrigida a cadência de renderização em monitores com frequência diferente do limite de FPS, o contador após pausa/recuperação, entradas pendentes nos voos validados e desenho fora da tela. O Expresso Urbano evita desenhar duas grades sobrepostas; o cenário mantém seus trens, trilhos e obstáculos. Sol e planeta ficam dentro do cenário em retrato. Física e recompensas dos dois modos casuais mantidas.
- O patch inclui instalador idempotente que registra /ovo orbitalcofre antes da sincronização normal, preservando o restante do módulo Ovinhos. Atualize jogo e bot separadamente.
- Rádio local continua igual. Não há integração Spotify: a política de widgets restringe a incorporação de conteúdo do Spotify em jogos sem aprovação escrita; não inserimos player, scraping ou scripts externos.

## Novidades da V4.4.1 · Hidden Secrets

- 30 skins e 41 conquistas. Quatro novas artes originais geradas com assistência de IA. As skins usam a hitbox comum e têm sons próprios. A conquista de coleção obtida na versão anterior permanece.
- Nove conquistas ficam ocultas. Use o filtro Secretas. Duas liberam o rastro Aurora e seis liberam o Estelar e o Rei do Brejo. Escolha o rastro nas configurações com partículas e animação ativas. Há uma nova reverência do mascote, uma combinação de gestos e aparições nos mapas de gelo e espaço em qualidade média/alta com partículas.
- Capinauta e Croissangato exigem 12 e 60 Cristais Orbitais acumulados (antes chamados de Ovinhos de coleção). O Ganso Radical exige recorde 35 no Turbo sem poderes.
- A chance de prêmio de coleção nos baús comuns era zero. Desde a V4.4.1, cada baú coletado no Clássico ou Turbo mantém o efeito e dá 40% de chance de 1 a 8 Cristais Orbitais. Dois baús coletados sem Cristais garantem o prêmio no terceiro. O contador persiste entre partidas. O Treino não conta. O Cofre mostra o progresso separado.
- Para crédito no Discord, abra /ovo orbitalcofre. No novo voo v3, cada portal dá um baú automático com 1 a 8 Ovinhos, respeitando o limite de 48 no total diário. Conclua os seis portais, gere o código e envie ao bot. O bot recalcula a partida. Créditos locais nunca se convertem em crédito externo. Links antigos continuam com suas regras. O Desafio do Ninho original permanece separado.
- Durante o primeiro minuto a velocidade evolui por portais. De 60 a 240 segundos de voo ativo há aceleração adicional gradual. Tetos base de 9,7 u/s no Clássico e 11,3 no Turbo. Poderes podem alterar a velocidade temporariamente. Treino e voos validados não têm essa aceleração extra.
- Celular em retrato até 560 px usa cenário 4:3 com botões laterais. Arraste para os lados e use ↑ Voar para subir. Toque curto opcional no cenário. Arrastar, segurar ou cancelar não ativa o pulo. A opção fica em Configurações.
- Minha playlist aceita até 30 arquivos de áudio locais de até 60 MB cada. Formatos conforme o navegador. Não há envio, armazenamento das faixas, acesso a serviços de streaming, playlists públicas ou classificação de letras. A lista dura até recarregar ou sair da página. A rádio original continua disponível.


## Novidades da V4.3.1 (Cozy Radio)

- Dez gravações de artistas independentes (jazz, bossa nova, indie rock, lo-fi e funk), aproximadamente 25 min 52 s, disponibilizadas como CC0 nas páginas do Free Music Archive. Créditos individuais em Configurações e em MUSIC_LICENSES.md.
- Playlists por mapa, aleatória, relaxantes, jazz/bossa, indie/lo-fi, instrumental e com voz. Faixa individual em repetição; botão próxima no menu e nas configurações. Cada grupo percorre as faixas antes de repetir.
- A música continua ao trocar de mapa e de tela, e o rádio automático considera o ambiente na próxima faixa. Apenas um elemento de áudio; novas faixas carregam sob demanda após primeira interação. Volume independente dos efeitos; música abaixa durante pausa e configurações, para em abas ocultas e retoma ao voltar.
- Preferências de volume, FX, temas e demais opções preservadas. A seleção fixa de uma das faixas sintetizadas antigas migra para rádio automático (a faixa antiga não existe nesta edição). Desativação é preservada.
- Motor, skins, progressão, conquistas, save, Cofre e Desafio do Ninho sem mudanças de regras. Não requer alteração do bot. 

## Novidades da V4.3.0 (Cozy Flight)

- XP progressivo: 45 XP por nível nos níveis 1–5; 60 nos 6–10; 75 nos 11–15; 90 nos 16–20; 105 nos 21–25 e 120 a partir do 26. Portais e estrelas mantêm a mesma quantidade de XP. O nível exibido é recalculado, mas XP, saldos, recordes e conquistas anteriormente obtidas são preservados. Os tokens já recebidos não são cobrados.
- Cinco skins: Galo Noel, Pinguigato, Galo Elegante, Gatobaiacu e Coruja Encharcada. As artes novas são WebP. Todas as skins preservam as proporções e usam a mesma hitbox. Requisitos antigos continuam equivalentes em XP.
- Esfera no menu abre dicas do Senhor Cachecol; P (carinho), C (cochilo na cama), D (dança), G (giro), toque e arrasto. As reações são visuais; o cochilo termina ao interagir com ele. Seis temas em Configurações, salvos por dispositivo.
- Renderização: descarte de faces não visíveis, menos geometria de trens, trilhos, blocos e outros detalhes distantes; cache de cores e menos alterações redundantes na interface. Transição de paleta entre mapas de 0,75 s, sem alterar obstáculos/física; respeita partículas desligadas e redução de movimento.
- Baús casuais: primeiro no segundo portal; depois a cada quatro portais, com área de coleta ampliada. O Voo do Cofre v2 (link com v=2, após atualizar o bot) tem baús centralizados e alcance ampliado; tickets antigos permanecem compatíveis. O limite gratuito não muda (1–8 por baú, até 24/dia); o Clássico/Turbo não gera créditos externos.
- 3 s de recarga compartilhada pelos poderes após o fim de cada efeito. Pausar ou recuperar uma vida congela a recarga; tentativas bloqueadas não gastam o estoque.
- O Desafio do Ninho original e o motor de física casual foram mantidos. Não foi feita a publicação nem a atualização do bot.

## Novidades da V4.2.0 (Worlds & Vault)

- Clássico e Turbo: pausa de recuperação de até 2 s mantida, sem ricochete. A velocidade base cresce com os portais e chega a 8,85 u/s no Clássico e 10,35 u/s no Turbo (antes, 10,6 e 12,2 respectivamente). Portais de entrada suaves, limite de estreitamento e espaçamento mínimo. Treino mantém regras próprias. Os poderes de velocidade e Rage ainda podem superar a velocidade base.
- Bananas raras: surgem após as primeiras passagens, mais frequentemente no Turbo, nunca no Treino. Escorregada lateral suave por 0,7 s, sem impulso vertical ou perda direta de vida, mantendo o controle. Escudo/Rage protegem. 
- Os três mapas temáticos existentes foram remodelados: Vale dos Blocos, Pátio de Areia e Expresso Urbano, com árvores blocadas, construções de areia, caixas e trens/trilhos originais. Mantêm os IDs, total de mapas e conquistas.
- Baús remodelados, alternando vida, câmera lenta (5 s) e escudo (2,5 s).
- Aba **Cofre**, com saldo confirmado, Ovinhos a validar, retiradas parciais ou totais e bloco cinza de resgatados. A economia externa exige um Voo do Cofre gratuito de seis portais, separado do jogo casual, aberto com /ovo orbitalcofre no Galopeirando. Cada baú vale 1–8 Ovinhos, até 24/dia. É preciso enviar a prova para confirmar ou guardar os Ovinhos. Não aceita saldo local como fonte de créditos. Abra o link atualizado devolvido pelo bot. O Desafio do Ninho antigo continua independente.
- Não requer Cloudflare, OAuth ou login para jogar. O patch opcional do bot acompanha a entrega fora da pasta pública do site, com instruções próprias. O usuário pode jogar Clássico/Turbo sem instalar o patch. A atualização do bot não foi feita automaticamente.

## Novidades da V4.1.1 (Recovery & Flight Fix)

- Clássico, Turbo e Treino normal: ao perder uma das duas primeiras vidas, o personagem vai para uma altura segura, para de se mover e os portais, itens, bônus e poderes congelam por até 2 segundos. Use a tecla de voo, setas/teclas de direção ou toque para continuar antes. Na retomada automática, a velocidade vertical começa em zero; ao usar a tecla de voo, o impulso normal é aplicado apenas uma vez.
- O escudo de 1,55 s começa a contar na retomada. A terceira colisão válida termina a partida, sem recuperação. O tutorial continua sem consumir vidas. O Desafio do Ninho preserva integralmente sua simulação e regras.
- Limites do corredor não fazem o personagem ricochetear durante o escudo/Rage. O arrasto é limitado pela velocidade lateral, e o efeito da banana virou uma perda de sustentação mais leve e imediatamente recuperável.
- Perda de foco, configurações, tela cheia e pausa interrompem também a contagem da recuperação. Retomar, voltar ao menu e tentar novamente limpam as entradas antigas.
- Todas as melhorias da V4.1.0 foram mantidas; não há alteração de formato do save ou de API.

## Novidades da V4.1.0 (Gameplay & Polish)
- **Tutorial interativo** de ~30 s (voo, altura, portais, estrelas e poderes), oferecido na primeira partida, pulável e repetível em Configurações. Roda em modo Treino: não altera recorde, estrelas, tokens nem poderes.
- **Entrada mais suave** no jogo casual: os primeiros portais têm vão maior, menos variação de altura, velocidade e gravidade de largada reduzidas; tudo converge para a dificuldade original depois do 6º portal. O Desafio do Ninho não foi alterado.
- **Game over** com recorde (e "Novo recorde!"), recompensas da partida e progresso até a próxima skin e a próxima conquista. O botão Pausa fica desativado após o fim da partida.
- **Galinha Banana unificada**: a clássica e a HD viraram uma só ("Galinha Banana", arte HD, 21 skins). Quem tinha qualquer uma continua com ela. O save guarda o índice numérico antigo como ID estável (campo `i`; 14 vira 19), sem mudar o formato nem o checksum, então voltar à V4.0.1 não perde progresso.
- **Interface**: menu cabe em 1280×720 e 1366×768; estatísticas dividem a linha do cabeçalho no desktop (canvas ~23% maior em 1280×720); em retrato o cabeçalho é compacto e os controles são grandes; alvos de toque ≥ 44 px onde há espaço; dica do mascote por dispositivo; rótulos acessíveis, foco visível e carinho no mascote por teclado.
- **Opção "Mostrar hitbox"** (desligada por padrão): desenha a área real de colisão (raio fixo, igual para todas as skins).
- **Peso**: `personagens-6.png` virou WebP (1,66 MB → 0,46 MB), `pets.png` (cópia idêntica, sem uso) foi removido, a música só baixa a faixa final, e há metadados Open Graph (`assets/og-image.jpg`).

## Novidades da V4.0.1

As três imagens novas são skins, disponíveis também para visitantes. Galinha Banana HD exige 3 portais, Galopêra exige 8 estrelas e Cavalelha exige 5 mapas visitados. (Na V4.1 a Galinha Banana clássica e a HD foram unificadas.) Os desbloqueios são cumulativos e não alteram a hitbox. O painel de conquistas tem filtros e progresso individual. A loja mostra o estoque e quanto falta para comprar. As oito faixas da V4 foram mantidas, assim como os colecionáveis detalhados.

A aba Pets consulta somente o inventário real do Projeto Ovinhos no Galopeirando, após login com Discord. O visitante vê um painel bloqueado. Adote os pets pelo Discord. Equipar e desequipar pelo jogo usa as mesmas regras do bot, atualiza a conta no Discord e sincroniza o companheiro de voo com o pet equipado. O pet é visual, sem colisões; seu bônus de Ovinhos só é aplicado pelo bot ao voo diário validado. As fotos vêm da pasta de arte do bot quando disponíveis. Caso falte uma foto, o jogo mostra um ícone da espécie. A escolha de companheiros locais da V4.0 foi removida dos saves sem afetar estrelas, tokens, inventário de poderes, skins ou recordes.

No serviço conectado, entre com Discord para salvar progresso por conta e acessar o perfil. O login usa identificação básica. A página exibe o nome e avatar, mais os dados do Projeto Ovinhos para participantes. O jogo sincroniza o progresso ao salvar e ao carregar a conta. Aguarde Sincronizado antes de trocar de aparelho. O visitante mantém o progresso no navegador de origem. A conta inicia separada. Vídeo, teclas e volume ficam em cada dispositivo. O modo conectado usa cookies de sessão. Saia da conta no computador compartilhado.

## Rodar localmente
No terminal do VS Code, dentro da pasta que contém index.html:
```bash
python3 -m http.server 8000 --bind 127.0.0.1
```
Abra http://127.0.0.1:8000. Se a porta estiver em uso, use 8001 (e abra http://127.0.0.1:8001).

## Atualizar o GitHub Pages
1. Faça uma cópia de segurança da pasta atual.
2. Extraia o patch V4.7.2 sobre a pasta da V4.7.1. Ele também serve para a V4.7.0, pois já inclui a correção do sorriso. Preserve os demais arquivos do projeto. Quem usa uma versão mais antiga deve usar o pacote completo.
3. Teste localmente e confira os arquivos antes de fazer o commit.
```bash
git status
git add -- index.html game.js style.css README.md TESTES.md AUDITORIA.md
git --no-pager diff --cached --stat
git commit -m "Orbital Animals V4.7.2 - Ajustes de mouse e controles no celular"
git push
```
O GitHub Pages deve atualizar no mesmo endereço após o deploy. Se houver cache, Ctrl+F5. Antes de reverter, leia a seção de compatibilidade do progresso e preserve os backups. A V4.4.4 mantém o envelope, mas introduz o checkpoint economyStars; leia a compatibilidade antes de qualquer downgrade. Ao voltar para uma versão antiga, uma skin adicionada na V4.3 pode deixar de estar selecionada e os níveis voltam à escala antiga.

## Música local e tela cheia
- Clique em Ativar música. Em Configurações → Áudio, selecione uma playlist, uma faixa fixa ou desativada; use Próxima faixa para avançar. Volume da música independente de FX. Quem já desligou FX pode reativar em Configurações. O áudio da música fica mais baixo durante pausas e para na aba oculta.
- F ou o botão de tela cheia abre/fecha tela cheia durante o voo. A troca pausa a partida. Use Continuar. Em navegadores sem suporte, experimente F11. O cenário usa 4:3 em celular estreito na vertical e 16:9 nas demais telas, então pode haver margens. A largura configurada vale fora do fullscreen nativo.
- As 16 músicas vêm prontas em `assets/music/oa0.mp3` a `oa15.mp3`. Não há dependência de streaming externo; somente a faixa escolhida é solicitada. Os arquivos opcionais antigos não são utilizados.
- A política CSP continua permitindo somente mídia da própria origem. Links de créditos externos abrem por escolha do jogador.

## Voo do Ninho
Na edição conectada, o botão Desafio do Ninho inicia o voo e envia o replay para resgate automático ao terminar com estrelas. Na edição visitante, use o caminho manual. Para ganhar Ovinhos promocionais, use /ovo orbital no Nosso Ninho após a instalação do patch privado. Abra o link pessoal e selecione Desafio do Ninho. Controle com botões ou setas. Passe pelos seis portais e cole o código no mesmo comando. Cada estrela vale um Ovinho mais metade do bônus do pet equipado no bot, arredondada para baixo e aplicada uma vez por dia ao total. O bot recalcula o voo. O código não inclui dados pessoais. Não compartilhe o link. O desafio não consome poderes nem altera recordes locais.

## Controles
- Configurações → Personalizar teclas. Escolha uma ação, depois A–Z, número ou espaço. Conflitos trocam as teclas. V toca o som da skin, também disponível ao clicar nela na coleção com FX ligado.
- Três vidas, recuperação de até 2 s e imunidade de 1,55 s após retomar no jogo casual. A/D ou setas para alcançar estrelas. No celular, arraste na partida comum. Baú a cada quatro portais (primeiro no segundo) alterna uma vida (ou câmera lenta quando cheio), 5 s de desaceleração e 2,5 s de escudo. Banana provoca apenas uma breve deriva lateral. Os voos validados usam percursos próprios.
- Selecione Só relaxantes, Jazz e bossa nova, ou outra playlist em Configurações.

- Espaço / seta para cima / toque: voo.
- WASD (opcional): W sobe, S desce, A e D movem lateralmente dentro do corredor. O movimento lateral ajuda a posicionar; não permite contornar portais.
- P ou Escape: pausa / retoma. R: reiniciar após derrota.
- 1, 2, 3, 4: Rage, Velocidade, Hitbox e Lento; também há botões na tela com estoque. Recarga global de 3 s após o fim do efeito.
- Menu: arraste o mascote; ao alcançar as bordas, ele reage. Ao bater nas bordas, passarinhos giram. Coloque o cursor sobre ele e pressione P para fazer carinho (PatPat!): aparecem corações e uma reação de carinho. O mascote volta à posição inicial após soltar. A esfera revela os comandos e botões do mascote. C ativa o cochilo; toque nele para acordar.
- Graus de animação 0–3, qualidade, resolução automática/predefinida/personalizada (480–1920 px), largura da área de jogo, limite e contador FPS, WASD e controles visíveis, áudio, partículas e guia de altura. A opção de resolução não altera a resolução física do monitor ou tamanho da janela do navegador.

## Progresso e loja
Tokens no jogo público V4.4.4: +1 por portal, +2 por estrela confirmada, +5 por nível alcançado. Na edição antiga/conectada, a estrela vale +4. XP total = portais totais + 2 × estrelas; custo crescente por nível conforme descrito no início deste documento. Os tokens são exclusivamente moeda do jogo, sem pagamento real.
- Lento: 34 tokens, -32% por 5 segundos.
- Rage: 58 tokens, 3 segundos, vermelho, imunidade a colisões, aceleração para destruir e passar até cinco portais.
- Velocidade: 24 tokens, 4 segundos, +35% de velocidade.
- Hitbox: 48 tokens, 5 segundos, raio de colisão reduzido de 0,285 para 0,145 unidades.
O saldo anterior conserva o valor já ganho. A pontuação econômica nova vale só para portais e estrelas novos. Compra aumenta o estoque; ativação consome uma unidade. Um poder de cada vez. Pausar congela o tempo do poder. Treino não dá progresso e não consome poderes.
Recordes com poderes são separados dos recordes clássicos/turbo sem poderes. O modo assistido ainda rende XP, estrelas e tokens. Skins são desbloqueadas por recordes, nível, estrelas e conquistas; não alteram a hitbox.

## Salvamento
Usa localStorage, separado pelo caminho do jogo e pela origem do navegador. Preserva saves anteriores coerentes de V1/V2/V3 na mesma origem; o saldo V1/V2 é convertido uma única vez. O save novo tem duas cópias verificadas, revisão, checksum e validação do saldo/estoque. Se ambas estiverem inválidas, mantém os arquivos locais e permite apenas treino até recuperação ou reinício explícito. Em navegadores modernos no HTTPS/localhost, Web Locks reserva uma única aba gravadora; sem esse recurso há comparação de revisões e detecção de mudanças. Não apague o armazenamento do navegador; o progresso não sincroniza entre amigos. Mudar de domínio, porta ou perfil do navegador altera a origem do save.
Estrelas só rendem XP e tokens quando o portal foi completado; visitas a mapas exigem completar um portal no mapa. As conquistas são recalculadas pelas estatísticas coerentes.
**Limite:** não existe anti-cheat inviolável em um jogo estático. Checksum é para integridade local, não autenticação. Para competição/ranking real, um servidor deverá validar as partidas e manter os dados autoritativos; não confie em recordes locais enviados por jogadores.
As imagens novas foram recriadas a partir das referências enviadas, recortadas em fundo transparente e salvas em WebP ou PNG. As imagens mais antigas e a fonte local permanecem.

## Compatibilidade
Use um navegador moderno. Comece com Baixo ou Batata em computadores mais antigos. A simulação usa passo de física fixo, independente do FPS. Nenhum download externo é necessário.

## Antes de publicar
Revise AUDITORIA.md. O GitHub Pages gratuito usa repositório público; isso torna o código e os arquivos acessíveis. Confira também arquivos e histórico do seu repositório (não foram enviados para esta revisão), o e-mail de commit e a licença das imagens de memes. Ative HTTPS no GitHub Pages. Na edição pública, o jogo salva o progresso no navegador e não usa a API de conta. O GitHub Pages registra IP para segurança. O Discord é externo; o Cofre usa códigos que o jogador pode enviar ao bot. Confira [Privacidade](info/privacidade.html).
