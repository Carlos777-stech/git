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
