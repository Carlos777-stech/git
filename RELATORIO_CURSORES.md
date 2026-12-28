# Cursores — relatório

## Automatizado (executado no Chromium)
- Compra dos 10 temas pagos: gasto 1460, igual ao esperado.
- 13 temas: cursor correto no fundo, botões e mascote; imagens 32/48/64 carregam.
- Hotspots de ponteiro, seleção, progresso e ajuda dos 12 temas base: a no máximo 2,5 px do desenho (32/48). Dourado usa os mesmos contornos do Cachecol.
- Conquistas (4), easter egg `batman`, tamanho 48, cursor do sistema.
- Aba em 360, 768 e 1366 px sem estouro horizontal.
- Sem erros de console nem arquivos ausentes.

## Simulado
- Save com 3000 pontos criado pelo teste.
- Toque: celular emulado mantém o cursor padrão.
- Save adulterado (cursor sem pagar): o item não foi concedido.
- Carinho/arrastar com mouse automatizado: corações e classe de arraste apareceram.
- Voltar à versão 4.7.2: ela mostra "Progresso local inválido", bloqueia o salvamento e preserva o original. Na 4.8.0 o cursor volta.

## Manual
- Apenas inspeção visual das imagens. Ninguém jogou manualmente.

## Não testado
Firefox, aparelho híbrido, celular real, partida completa, desempenho (nada medido), reduced-motion, desligar animações, restaurar o backup, várias abas, cliques nas bordas de cada peça.

## Atenção: reversão de versão
Na versão antiga, NÃO use "reiniciar progresso": apaga o save. Volte para a 4.8.0.
A chave `...:pre-cursors` guarda o save anterior à primeira compra; não há botão de restauração.

## Animações
Feito: balanço da imagem na prévia, corações no carinho, brilho na compra; respeitam a opção e reduced-motion.
Não feito: asas, cachecol, órbitas, orelhas e banana descascando em quadros próprios; animação do cursor no jogo.

## Compra com conta do Discord (não implementada)
O cliente não pode decidir isso com segurança e o servidor não veio no projeto. Proposta:
1. Endpoint POST autenticado, recebendo só o id do cursor e uma chave de idempotência.
2. Preço e saldo definidos e validados no servidor, em uma transação.
3. Lista de cursores no perfil do servidor, incluída na sincronização e na validação.
4. Testar compra repetida, duas abas, conflito de revisão e saldo insuficiente.
Sem isso, contas conectadas usam só os cursores gratuitos ou secretos.

## Alterado
`game.js`, `index.html`, `assets/cursores/`. CSP inalterada. Na validação do save, só foi acrescentada a conta dos cursores comprados. Sem git push.
