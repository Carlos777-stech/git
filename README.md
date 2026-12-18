# Orbital · Animals — V3.1.1
Jogo arcade de voo em perspectiva 3D, com animais de memes, 19 skins, 7 mapas, 22 conquistas e loja de poderes. Aplicação estática, sem servidor de dados, dependências externas, login ou pagamentos.

## Rodar localmente
No terminal do VS Code, dentro da pasta que contém index.html:
```bash
python3 -m http.server 8000 --bind 127.0.0.1
```
Abra http://127.0.0.1:8000. Se a porta estiver em uso, use 8001 (e abra http://127.0.0.1:8001).

## Atualizar o GitHub Pages
1. Faça uma cópia de segurança da pasta atual.
2. Extraia o ZIP e copie o **conteúdo** da pasta orbital-animals-v3.1 para dentro da pasta do seu repositório (junto ao .git existente), substituindo os arquivos antigos. Não apague a pasta .git.
3. Teste localmente e, se tudo estiver certo:
```bash
git status
git add -- .gitignore .nojekyll index.html style.css game.js assets README.md TESTES.md AUDITORIA.md
git diff --cached --stat
git commit -m "Orbital Animals v3.1: integridade do progresso e seguranca"
git push
```
O GitHub Pages deve atualizar no mesmo endereço após o deploy. Se houver cache, Ctrl+F5.

## Controles
- Espaço / seta para cima / toque: voo.
- WASD (opcional): W sobe, S desce, A e D movem lateralmente dentro do corredor. O movimento lateral ajuda a posicionar; não permite contornar portais.
- P ou Escape: pausa / retoma. R: reiniciar após derrota.
- 1, 2, 3: Rage, Velocidade e Hitbox; também há botões na tela com estoque.
- Menu: arraste o mascote; ao alcançar as bordas, ele reage. Ao bater nas bordas, passarinhos giram. Coloque o cursor sobre ele e pressione P para fazer carinho (PatPat!): aparecem corações e uma reação de carinho. O mascote volta à posição inicial após soltar.
- Graus de animação 0–3, qualidade, resolução automática/predefinida/personalizada (16:9, 480–1920 px), largura da área de jogo, limite e contador FPS, WASD e controles visíveis, áudio, partículas e guia de altura. A opção de resolução não altera a resolução física do monitor ou tamanho da janela do navegador.

## Progresso e loja
Tokens: +2 por portal, +3 por estrela, +5 por nível alcançado. Níveis: 1 + piso((portais totais + 2 × estrelas)/15). Os tokens são exclusivamente moeda do jogo, sem pagamento real.
- Rage: 30 tokens, 3 segundos, vermelho, imunidade a colisões, aceleração para destruir e passar até cinco portais.
- Velocidade: 18 tokens, 4 segundos, +35% de velocidade.
- Hitbox: 45 tokens, 5 segundos, raio de colisão reduzido de 0,32 para 0,15 unidades.
Compra aumenta o estoque; ativação consome uma unidade. Um poder de cada vez. Pausar congela o tempo do poder. Treino não dá progresso e não consome poderes.
Recordes com poderes são separados dos recordes clássicos/turbo sem poderes. O modo assistido ainda rende XP, estrelas e tokens. Skins são desbloqueadas por recordes, nível, estrelas e conquistas; não alteram a hitbox.

## Salvamento
Usa localStorage, separado pelo caminho do jogo e pela origem do navegador. Preserva saves anteriores coerentes de V1/V2/V3 na mesma origem; o saldo V1/V2 é convertido uma única vez. O save novo tem duas cópias verificadas, revisão, checksum e validação do saldo/estoque. Se ambas estiverem inválidas, mantém os arquivos locais e permite apenas treino até recuperação ou reinício explícito. Em navegadores modernos no HTTPS/localhost, Web Locks reserva uma única aba gravadora; sem esse recurso há comparação de revisões e detecção de mudanças. Não apague o armazenamento do navegador; o progresso não sincroniza entre amigos. Mudar de domínio, porta ou perfil do navegador altera a origem do save.
Estrelas só rendem XP e tokens quando o portal foi completado; visitas a mapas exigem completar um portal no mapa. As conquistas são recalculadas pelas estatísticas coerentes.
**Limite:** não existe anti-cheat inviolável em um jogo estático. Checksum é para integridade local, não autenticação. Para competição/ranking real, um servidor deverá validar as partidas e manter os dados autoritativos; não confie em recordes locais enviados por jogadores.
As imagens novas foram recriadas a partir das referências enviadas, recortadas em fundo transparente e comprimidas em WebP. As imagens mais antigas e a fonte local permanecem.

## Compatibilidade
Versão leve para navegador moderno; recomendado Econômico/30 FPS/640×360 em computadores de baixo desempenho. A simulação usa passo de física fixo, independente do FPS. Nenhum download externo é necessário.

## Antes de publicar
Revise AUDITORIA.md. O GitHub Pages gratuito usa repositório público; isso torna o código e os arquivos acessíveis. Confira também arquivos e histórico do seu repositório (não foram enviados para esta revisão), o e-mail de commit e a licença das imagens de memes. Ative HTTPS no GitHub Pages. O jogo não coleta dados pessoais nem faz chamadas de API; o próprio GitHub Pages registra IP por segurança. O botão Discord é um link externo deliberado.
