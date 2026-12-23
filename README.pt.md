<p align="center">
  <img src="assets/branding/dsh-pua-banner.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**Encontre habilidades durante a tarefa e veja quais vale a pena adicionar ao final.**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[Histórico de alterações](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![Licença: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

Esta versão do [DSH PUA](https://github.com/MichengAI/dsh-pua) mantém os perfis, os ciclos de verificação e os controles de integridade. O Expert vem ativado e funciona independentemente do PUA.

## Como o Expert funciona

No início de uma tarefa ou após uma falha de ferramenta, o Expert consulta os arquivos SKILL.md locais e a documentação dos plugins. Por padrão, pode incluir até quatro trechos diferentes por turno. A solicitação e os erros orientam a busca. O Expert não pesquisa na web nem indexa o projeto.

O contexto automático cresce a cada correspondência, até 8.192 caracteres por trecho. O cartão indica os caracteres usados no turno. Em Avançado, você pode definir um limite total. O sistema hospedeiro gerencia a janela de contexto do modelo.

O agente usa `expert_search` para buscar por palavras-chave, `expert_read` para ler um resultado pelo ID e `expert_gap` para registrar lacunas.

Se houver lacunas ao final de um turno concluído normalmente, o Expert sugere até três temas para novas habilidades. Nada é instalado automaticamente. Confira as sugestões antes do próximo turno.

| Comandos da sessão | Expert |
| --- | --- |
| `/expert status` | Ver o estado e o total de documentos |
| `/expert search WGMMA TMA` | Buscar um tema |
| `/expert reload` | Atualizar o catálogo |
| `/expert gaps` | Ver as sugestões do último turno |
| `/expert on` · `/expert off` | Ativar ou desativar o Expert nesta sessão |

Use apenas fontes confiáveis. Os trechos podem aparecer no contexto do modelo e no histórico. [Configuração das fontes e limites](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Painel do Expert

Abra **Plugins → DSH PUA → Expert** para definir os padrões do perfil. O botão **Expert** junto à caixa de mensagem abre as seis seções mesmo com o PUA desativado. O painel e o cartão do PUA continuam separados. Salve as alterações. Os ajustes da sessão valem enquanto ela estiver carregada.

**Geral** controla o Expert, a busca automática, a busca após falhas e o cartão expansível ao vivo. **Fontes** mostra o número de documentos de cada diretório de habilidades e plugin configurado. Selecione as fontes e atualize o catálogo. As exclusões do perfil continuam em vigor.

**Habilidades ativas** mostra o que foi carregado no turno atual ou anterior e por quê. **Histórico** mostra termos, pontuações e seleções. **Habilidades ausentes** reúne sugestões repetidas. É possível limpar o histórico e as sugestões juntos.

**Avançado** ajusta a pontuação mínima, o limite de caracteres do contexto automático, os trechos por turno e o intervalo de atualização. Um limite maior exige correspondências mais precisas.

## Instalação

> Esta versão usa o mesmo nome de pacote do projeto original, `@michengai/dsh-pua`. Use outro perfil ou substitua a instalação existente. O pacote original do npm e as versões 1.0.12 e 0.3.28 não incluem o Expert.

Com Git, Node.js 22.19 ou superior, npm, pnpm e a CLI do DSH disponíveis, execute os comandos no diretório onde deseja manter o repositório. O exemplo usa o perfil desktop. [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

Após a tarefa atual, recarregue o DSH e confira os dois comandos. Para outro perfil, substitua `desktop` e ajuste `DSH_PROFILE` para o mesmo nome.

```text
/expert status
/pua help
```

Versões do DSH testadas (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## Visão geral

- **Mudar de abordagem perante obstáculos**: Estimula o agente a reconsiderar hipóteses em vez de insistir em tentativas ineficazes.
- **Verificar antes de concluir**: Exige validações reais dos resultados, evitando falsas declarações de conclusão.
- **15 estilos corporativos e personas**: Suporta estilos inspirados nas maiores empresas de tecnologia e papéis como P7, P9, P10, encorajamento e materno.
- **Configuração visual na interface**: Salve preferências globais nos ajustes de plugins e controle conversas individuais diretamente pelo chat.
- **Executar até a verificação passar (Loop)**: Inicia um ciclo de trabalho que prossegue até que os testes passem, o limite de iterações seja atingido ou a ação seja cancelada.
- **Proteção de integridade (Integrity Guard)**: Bloqueia a leitura ou busca web de respostas ocultas em benchmarks e alerta quando testes, avaliações ou CI são alterados.
- **Tabelas em Markdown limpo**: Cartões de status, progresso e KPIs usam tabelas GFM compatíveis com DSH, sem desenhos de caixas Unicode.

Os resultados dependem do modelo e da tarefa; o plugin não garante solução em 100% dos casos.

## Capturas de tela

### Configurações globais

Abra «Plugins» na barra lateral e acesse `@michengai/dsh-pua` para definir ativação padrão, estilo, persona e subagentes. Em versões anteriores do DSH, acerte as opções em Ajustes → Plugins → Configuração de PUA.

![Configurações globais do PUA com opções de ativação, estilo, modo e subagentes](assets/screenshots/pua-global-settings.png)

### Configuração da sessão atual

Clique em **PUA** à direita de Especialistas na barra do compositor para personalizar a conversa ativa. É possível redefinir valores para o padrão ou iniciar/cancelar Loops neste painel.

![Entrada de PUA no chat e painel de configuração da sessão ativa](assets/screenshots/pua-session-settings.png)

## Ecossistema de produtos DSH

Para um ambiente de trabalho completo em desktop, baixe o [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases). Se já possui o [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), instale plugins individualmente seguindo o README de cada projeto. Abaixo listamos 11 plugins desenvolvidos pela iniciativa; consulte as notas de versão do aplicativo de desktop para os pacotes integrados.

| Plugin | O que você pode fazer |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | Organizar projetos e sessões, buscar tarefas e navegar pelas mensagens |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | Escolher e invocar especialistas dedicados a cada tarefa |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | Localizar, ativar, criar e importar habilidades locais |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | Pesquisar, restaurar ou limpar conversas arquivadas |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | Enviar tarefas e receber respostas através de mensageiros |
| [Automation](https://github.com/MichengAI/dsh-automation) | Agendar tarefas periódicas e acompanhar o histórico de execuções |
| [BTW](https://github.com/MichengAI/dsh-btw) | Fazer perguntas paralelas sem interromper a execução principal |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | Usar `/simplify` para refatorar e organizar alterações no Git |
| [PUA](https://github.com/MichengAI/dsh-pua) | Orientar o agente a tentar novas abordagens após falhas e verificar entregas |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | Solicitar revisão de código independente com `/review` na conversa atual |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | Ver alertas e aprovar chamadas de ferramentas através de um pet virtual |

## Como usar

1. Abra Plugins na barra lateral, selecione `@michengai/dsh-pua` e abra a tela de opções (em versões antigas: Ajustes → Plugins → Configuração de PUA).
2. Ative «Permitir PUA», selecione o estilo e persona desejados e salve. Isso apenas disponibiliza o comando `/pua` e o botão no chat, sem injeção automática.
3. No chat, ative a conversa atual com `/pua on` ou clicando no botão PUA, e envie sua tarefa.

O indicador **PUA** é exibido à direita de Especialistas no compositor. Quando a conversa está desativada, exibe um ícone de desligado sem texto riscado. Se o plugin estiver desativado globalmente, o botão ficará oculto.

## Configuração

**O interruptor global define apenas se o comando `/pua` e o botão de chat estão disponíveis. Alterações no chat afetam exclusivamente a conversa atual, que inicia desativada por padrão.**

Ao atualizar de versões anteriores, sessões que não foram explicitamente ativadas retornarão ao estado desativado para prevenir injeções acidentais. Sessões ativadas via `/pua on` mantêm seu estado.

| Opção | Descrição |
| --- | --- |
| Permitir PUA | Controla o comando e o botão no chat. Permitido por padrão; ao desativar, ambos são ocultados |
| Interruptor de sessão | Desativado por padrão. Ativa a injeção exclusivamente para a conversa atual |
| Estilo e persona | Escolha automática ou seleção de um estilo corporativo e modo específico |
| Idioma da interface | Acompanha o idioma do host automaticamente ou fixa em chinês / inglês / japonês / espanhol / francês / alemão / russo / português |
| Habilitar em subagentes | Desativado por padrão; ative se deseja que especialistas herdem as diretrizes do PUA |
| Lembretes de correção | Ajusta alertas de erros em terminal, escalonamento de falhas e qualidade |
| Proteção de integridade | Desativado por padrão; bloqueia leitura de gabaritos e alerta sobre edição de testes/CI |
| Lembretes de avaliação | Frequência de lembretes locais; dados permanecem na máquina |
| Padrões do Loop | Comando de validação, tempo limite em segundos e teto de iterações |

### Executar até a verificação passar (Loop)

No painel de PUA do chat, insira a tarefa do Loop, o comando de verificação e o limite de rodadas. Por exemplo, instrua o agente a corrigir testes quebrados, validar com `npm test` e parar após 10 tentativas.

Comando alternativo:

```text
/pua loop "Corrija os testes quebrados e adicione cobertura de regressão" --verify "npm test" --max-iterations 10
```

Para interromper, digite `/pua-cancel-loop` ou `/pua cancel-loop`. Desativar o PUA na sessão atual também cancela o Loop ativo.

## Comandos comuns

Os controles habituais podem ser feitos diretamente pela interface; memorizar comandos é opcional.

| Objetivo | Comando |
| --- | --- |
| Ativar ou desativar PUA nesta conversa | `/pua on`, `/pua off` |
| Definir estilo corporativo | `/pua flavor huawei` |
| Solicitar nova tentativa com abordagem diferente | `/pua again` |
| Exigir validação de conclusão da tarefa | `/pua done-check` |
| Exigir evidências de entrega | `/pua evidence` |
| Revisar alterações sem editar arquivos | `/pua review` |
| Restaurar padrões globais para esta conversa | `/pua reset` |
| Cancelar um ciclo Loop de verificação | `/pua-cancel-loop`, `/pua cancel-loop` |
| Ver status ou ajuda completa | `/pua status`, `/pua help` |

## Eventos de sessão

Os trechos recebem a marca `plugin:dsh-pua-expert`. As sugestões aparecem como resultado de um comando sem outra chamada ao modelo.

Este plugin não introduz tipos de eventos customizados para evitar falhas de compatibilidade em recarregamentos. As anotações são salvas como eventos convencionais `user/message` com `role: "user"`. Não contabilize turnos humanos apenas pelo campo `type`.

A distinção é feita pelo campo `data.source`:

| Origem | Hosts atuais (formato de sessão 4+) | Hosts anteriores |
| --- | --- | --- |
| Notas de execução e observações salvas | `kind` é `plugin:@michengai/dsh-pua/runtime` | `kind` é `plugin`, `plugin` é `@michengai/dsh-pua/runtime` |
| Textos enviados via `/pua` e enfileirados | `kind` é `plugin:@michengai/dsh-pua` | `kind` é `plugin`, `plugin` é `@michengai/dsh-pua` |

Mensagens enviadas por usuários humanos reais têm `source.kind === "user"`.

As novas notas mostram apenas uma breve explicação. Os dados de recuperação ficam no registro em `data.puaRuntimeV3` e são removidos das mensagens do modelo. As entradas antigas de `PUA_RUNTIME_V1` / `source.puaRuntimeV2` continuam compatíveis e podem aparecer no histórico.

## Desinstalação

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

Recarregue o DSH para aplicar a remoção. Os arquivos do seu projeto e o histórico de mensagens permanecerão salvos.

## Licença e atribuição

Adaptado do projeto [tanweai/pua](https://github.com/tanweai/pua) 3.5.1. O código original deste projeto é licenciado sob a [Licença Apache 2.0](LICENSE). Os recursos PUA empacotados mantêm sua licença MIT e avisos de atribuição originais; consulte [NOTICE](NOTICE).
