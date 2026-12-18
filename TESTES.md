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
