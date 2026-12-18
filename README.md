# Orbital · Animals — V4.0.1
Jogo arcade de voo em perspectiva 3D, com animais de memes, 22 skins, 12 mapas, 32 conquistas e loja de poderes. A edição pública funciona como visitante. A edição conectada depende da instalação privada do Galopeirando em outra origem HTTPS.

## Novidades

As três imagens novas são skins, disponíveis também para visitantes. Galinha Banana HD exige 3 portais, Galopera exige 8 estrelas e Cavalelha exige 5 mapas visitados. A Galinha Banana clássica foi preservada. Os desbloqueios são cumulativos e não alteram a hitbox. O painel de conquistas tem filtros e progresso individual. A loja mostra o estoque e quanto falta para comprar. As oito faixas da V4 foram mantidas, assim como os colecionáveis detalhados.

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
2. Extraia o ZIP e copie o **conteúdo** da pasta orbital-animals-v4.0.1 para dentro da pasta do seu repositório (junto ao .git existente), substituindo os arquivos antigos. Não apague a pasta .git.
3. Teste localmente e, se tudo estiver certo:
```bash
git status
git add -- index.html style.css game.js assets README.md TESTES.md AUDITORIA.md MUSIC_LICENSES.md
git diff --cached --stat
git commit -m "Orbital Animals V4.0.1 - Skins e Pets do Discord"
git push
```
O GitHub Pages deve atualizar no mesmo endereço após o deploy. Se houver cache, Ctrl+F5.

## Música local e tela cheia
- Clique em Ouvir trilha ou interaja com o menu. Em Configurações selecione a trilha fixa, por mapa, aleatória ou desativada. Volume da música independente de FX. Quem já desligou FX pode reativar em Configurações. O áudio da música fica mais baixo durante pausas e para na aba oculta.
- F ou ⛶ abre/fecha tela cheia durante o voo. A troca pausa a partida. Use Continuar. Em navegadores sem suporte, experimente F11. O cenário mantém 16:9, então pode haver margens. A largura configurada vale fora do fullscreen nativo.
- As oito músicas originais já vêm prontas. Para usar as cinco faixas de Kevin MacLeod, rode opcionalmente `python3 instalar_trilhas.py` na raiz do projeto antes de executar git add. Requer internet. Verifique se a conclusão foi confirmada, teste no navegador e mantenha MUSIC_LICENSES.md. O instalador não precisa ser publicado. Para voltar ao pacote padrão troque data-pack="km" por data-pack="oa" em index.html.
- AUDITORIA.md descreve a versão 3.1. A 3.2 permite mídia da própria origem e adiciona links de créditos externos, abertos por escolha do jogador. A instalação opcional usa a rede apenas no computador que prepara o jogo.

## Voo do Ninho
Na edição conectada, o botão Desafio do Ninho inicia o voo e envia o replay para resgate automático ao terminar com estrelas. Na edição visitante, use o caminho manual. Para ganhar Ovinhos promocionais, use /ovo orbital no Nosso Ninho após a instalação do patch privado. Abra o link pessoal e selecione Desafio do Ninho. Controle com botões ou setas. Passe pelos seis portais e cole o código no mesmo comando. Cada estrela vale um Ovinho mais metade do bônus do pet equipado no bot, arredondada para baixo e aplicada uma vez por dia ao total. O bot recalcula o voo. O código não inclui dados pessoais. Não compartilhe o link. O desafio não consome poderes nem altera recordes locais.

## Controles
- Configurações → Personalizar teclas. Escolha uma ação, depois A–Z, número ou espaço. Conflitos trocam as teclas. V toca o som da skin, também disponível ao clicar nela na coleção com FX ligado.
- Três vidas, imunidade de 1,55 s após dano. A/D ou setas para alcançar estrelas. No celular, arraste na partida comum. Baú a cada seis portais dá uma vida ou 5 s de desaceleração com vida cheia. Banana empurra para baixo. O desafio diário usa seu próprio percurso sem itens.
- As faixas 6 a 8 são relaxantes. Selecione Só relaxantes ou uma faixa fixa.

- Espaço / seta para cima / toque: voo.
- WASD (opcional): W sobe, S desce, A e D movem lateralmente dentro do corredor. O movimento lateral ajuda a posicionar; não permite contornar portais.
- P ou Escape: pausa / retoma. R: reiniciar após derrota.
- 1, 2, 3, 4: Rage, Velocidade, Hitbox e Lento; também há botões na tela com estoque.
- Menu: arraste o mascote; ao alcançar as bordas, ele reage. Ao bater nas bordas, passarinhos giram. Coloque o cursor sobre ele e pressione P para fazer carinho (PatPat!): aparecem corações e uma reação de carinho. O mascote volta à posição inicial após soltar.
- Graus de animação 0–3, qualidade, resolução automática/predefinida/personalizada (16:9, 480–1920 px), largura da área de jogo, limite e contador FPS, WASD e controles visíveis, áudio, partículas e guia de altura. A opção de resolução não altera a resolução física do monitor ou tamanho da janela do navegador.

## Progresso e loja
Tokens: +1 por portal, +4 por estrela, +5 por nível alcançado. Níveis: 1 + piso((portais totais + 2 × estrelas)/15). Os tokens são exclusivamente moeda do jogo, sem pagamento real.
- Lento: 26 tokens, -32% por 5 segundos.
- Rage: 30 tokens, 3 segundos, vermelho, imunidade a colisões, aceleração para destruir e passar até cinco portais.
- Velocidade: 18 tokens, 4 segundos, +35% de velocidade.
- Hitbox: 45 tokens, 5 segundos, raio de colisão reduzido de 0,285 para 0,145 unidades.
O saldo anterior conserva o valor já ganho. A pontuação econômica nova vale só para portais e estrelas novos. Compra aumenta o estoque; ativação consome uma unidade. Um poder de cada vez. Pausar congela o tempo do poder. Treino não dá progresso e não consome poderes.
Recordes com poderes são separados dos recordes clássicos/turbo sem poderes. O modo assistido ainda rende XP, estrelas e tokens. Skins são desbloqueadas por recordes, nível, estrelas e conquistas; não alteram a hitbox.

## Salvamento
Usa localStorage, separado pelo caminho do jogo e pela origem do navegador. Preserva saves anteriores coerentes de V1/V2/V3 na mesma origem; o saldo V1/V2 é convertido uma única vez. O save novo tem duas cópias verificadas, revisão, checksum e validação do saldo/estoque. Se ambas estiverem inválidas, mantém os arquivos locais e permite apenas treino até recuperação ou reinício explícito. Em navegadores modernos no HTTPS/localhost, Web Locks reserva uma única aba gravadora; sem esse recurso há comparação de revisões e detecção de mudanças. Não apague o armazenamento do navegador; o progresso não sincroniza entre amigos. Mudar de domínio, porta ou perfil do navegador altera a origem do save.
Estrelas só rendem XP e tokens quando o portal foi completado; visitas a mapas exigem completar um portal no mapa. As conquistas são recalculadas pelas estatísticas coerentes.
**Limite:** não existe anti-cheat inviolável em um jogo estático. Checksum é para integridade local, não autenticação. Para competição/ranking real, um servidor deverá validar as partidas e manter os dados autoritativos; não confie em recordes locais enviados por jogadores.
As imagens novas foram recriadas a partir das referências enviadas, recortadas em fundo transparente e salvas em WebP ou PNG. As imagens mais antigas e a fonte local permanecem.

## Compatibilidade
Versão leve para navegador moderno; recomendado Econômico/30 FPS/640×360 em computadores de baixo desempenho. A simulação usa passo de física fixo, independente do FPS. Nenhum download externo é necessário.

## Antes de publicar
Revise AUDITORIA.md. O GitHub Pages gratuito usa repositório público; isso torna o código e os arquivos acessíveis. Confira também arquivos e histórico do seu repositório (não foram enviados para esta revisão), o e-mail de commit e a licença das imagens de memes. Ative HTTPS no GitHub Pages. O jogo não coleta dados pessoais nem faz chamadas de API; o próprio GitHub Pages registra IP por segurança. O botão Discord é um link externo deliberado.
