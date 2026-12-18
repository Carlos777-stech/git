# Validação V4.0

- Abra Coleção e pets, confira 19 skins, 12 mapas, 32 conquistas e três pets. Filtre troféus. Confira as metas com um save anterior. Equipe e guarde um pet, recarregue e confira a escolha.
- Abra a loja sem saldo, ganhe tokens, compre um poder e confira o inventário. Confira o resumo da partida. No treino não há ganho persistente.
- Teste estrelas laterais, baú, banana, vida extra, mini e Rage em janela e tela cheia. Selecione as oito faixas nas configurações.
- Verifique o modo visitante sem servidor. Para o modo conectado siga o guia privado e teste em duas sessões antes de liberar. Um save antigo não deve sobrescrever a revisão mais nova.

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
