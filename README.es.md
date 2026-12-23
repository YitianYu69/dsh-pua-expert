<p align="center">
  <img src="assets/branding/dsh-pua-banner.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**Busca habilidades durante la tarea y sugiere cuáles añadir al terminar.**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[Registro de cambios](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![Licencia: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

Esta variante de [DSH PUA](https://github.com/MichengAI/dsh-pua) conserva los perfiles, los bucles de verificación y los controles de integridad. Expert viene activado y se controla por separado.

## Cómo funciona Expert

Al recibir una tarea o si falla una herramienta, Expert consulta los archivos SKILL.md locales y la documentación de los complementos. Por defecto puede aportar hasta cuatro fragmentos distintos por turno. Usa la petición y los errores para orientar la búsqueda. No navega por internet ni indexa el proyecto.

El contexto automático crece con cada coincidencia hasta 8192 caracteres por fragmento. La tarjeta indica los caracteres usados en el turno. En Avanzado puedes fijar un límite total. El sistema anfitrión gestiona la ventana de contexto del modelo.

El agente usa `expert_search` para buscar, `expert_read` para leer por ID y `expert_gap` para señalar carencias. La búsqueda se basa en palabras clave.

Cuando un turno termina correctamente y hay carencias, Expert sugiere hasta tres temas para nuevas habilidades. No instala nada. Consulta las sugerencias antes del siguiente turno.

| Comandos de sesión | Expert |
| --- | --- |
| `/expert status` | Ver el estado y el número de documentos |
| `/expert search WGMMA TMA` | Buscar un tema |
| `/expert reload` | Actualizar el catálogo |
| `/expert gaps` | Consultar las sugerencias del último turno |
| `/expert on` · `/expert off` | Activar o desactivar Expert en esta sesión |

Usa solo fuentes de confianza. Los fragmentos pueden aparecer en el contexto del modelo y en el historial. [Configuración de fuentes y límites](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Panel de Expert

En **Plugins → DSH PUA → Expert** se configuran los valores del perfil. El botón **Expert** junto al chat abre las seis secciones incluso con PUA desactivado. PUA conserva su panel y su tarjeta. Guarda los cambios. Los ajustes de sesión duran mientras esté cargada.

**General** controla Expert, la búsqueda automática, la búsqueda tras errores y la tarjeta desplegable en vivo. **Fuentes** muestra los directorios y complementos configurados con su número de documentos. Selecciona las fuentes y actualiza el catálogo. Las exclusiones del perfil se mantienen.

**Habilidades activas** muestra qué se cargó en el turno actual o anterior y por qué. **Historial** muestra términos, puntuaciones y selecciones. **Habilidades faltantes** agrupa sugerencias repetidas. Puedes borrar el historial y las sugerencias juntos.

**Avanzado** permite ajustar la puntuación mínima, el límite de caracteres del contexto automático, los extractos por turno y el intervalo de actualización. Un umbral mayor exige coincidencias más precisas.

## Instalación

> Este proyecto comparte el nombre `@michengai/dsh-pua` con el original. Usa otro perfil o reemplaza la instalación existente. El paquete original de npm y las versiones 1.0.12 y 0.3.28 no incluyen Expert.

Con Git, Node.js 22.19 o posterior, npm, pnpm y la CLI de DSH disponibles, ejecuta estos comandos donde quieras guardar el repositorio. El ejemplo usa el perfil desktop. [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

Cuando termine la tarea actual, vuelve a cargar DSH y comprueba ambos comandos. Si usas otro perfil, cambia `desktop` y ajusta `DSH_PROFILE` al mismo nombre.

```text
/expert status
/pua help
```

Versiones de DSH probadas (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## Características

- **Cambiar de enfoque ante bloqueos**: Anima al agente a replantearse sus hipótesis en lugar de insistir en intentos fallidos.
- **Verificar antes de cerrar**: Exige comprobaciones y evidencias del resultado, evitando falsos positivos de finalización.
- **15 estilos corporativos y roles**: Incluye sabores inspirados en grandes tecnológicas, además de roles como P7, P9, P10, elogios o materno.
- **Ajustes visuales desde la interfaz**: Guarda la configuración global en las preferencias del complemento y ajusta sesiones individuales desde la barra de chat.
- **Continuar hasta superar la verificación (Loop)**: Inicia un bucle de trabajo que prosigue hasta pasar la prueba, alcanzar el límite de iteraciones o ser cancelado.
- **Barrera antitrampas (Integrity Guard)**: Bloquea lecturas directas o búsquedas web de respuestas ocultas en benchmarks, e inyecta advertencias antes de alterar pruebas, puntuaciones o CI.
- **Tablas Markdown limpias**: El estado, el progreso y las métricas KPI utilizan tablas GFM renderizables por DSH, sin recurrir a caracteres Unicode de dibujo de cajas.

El resultado final depende del modelo y la tarea concreta; el complemento no garantiza la resolución en todos los escenarios.

## Capturas

### Configuración global

Abre «Complementos» en la barra lateral y entra en `@michengai/dsh-pua` para definir el estado activo, sabor, rol y políticas de subagentes por defecto. En versiones anteriores de DSH, despliega «Configuración de PUA» dentro de Ajustes → Complementos.

![Configuración global de PUA con opciones de activación, estilo, modo y subagentes](assets/screenshots/pua-global-settings.png)

### Configuración de la sesión actual

Haz clic en **PUA** a la derecha del selector de Expertos en el compositor para ajustar la conversación en curso. Puedes restablecer valores predeterminados o iniciar y cancelar bucles Loop desde este panel.

![Acceso a PUA en el chat y panel de configuración de la sesión actual](assets/screenshots/pua-session-settings.png)

## Ecosistema de productos DSH

Si deseas una estación de trabajo de escritorio, descarga [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases). Si ya dispones de un entorno [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), puedes instalar complementos individualmente según el README de cada repositorio. A continuación se listan 11 complementos desarrollados por la iniciativa; consulta las notas de versión de la aplicación de escritorio para comprobar los paquetes preinstalados.

| Complemento | Qué puedes hacer |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | Organizar proyectos y sesiones, buscar tareas y navegar por turnos de chat |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | Seleccionar e invocar especialistas adaptados a cada tarea |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | Buscar, activar, crear e importar habilidades locales |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | Buscar, restaurar o limpiar conversaciones archivadas |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | Enviar tareas y recibir respuestas desde plataformas de mensajería |
| [Automation](https://github.com/MichengAI/dsh-automation) | Programar tareas periódicas y revisar los resultados de cada ejecución |
| [BTW](https://github.com/MichengAI/dsh-btw) | Hacer preguntas contextuales sin interrumpir la tarea principal |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | Usar `/simplify` para refactorizar y simplificar cambios en Git |
| [PUA](https://github.com/MichengAI/dsh-pua) | Guiar al agente a buscar alternativas tras fallos e insistir en verificar resultados |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | Ejecutar revisiones de código independientes con `/review` en la conversación actual |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | Ver avisos y gestionar aprobaciones de herramientas mediante una mascota de escritorio |

## Uso

1. Abre Complementos en la barra lateral, selecciona `@michengai/dsh-pua` y abre la configuración. En versiones anteriores, ve a Ajustes → Complementos → Configuración de PUA.
2. Activa «Permitir PUA», elige el sabor y el modo, y guarda. Esto habilita el comando `/pua` y el botón en el chat, sin inyectar prompts por sí solo.
3. En el chat, activa la sesión actual mediante `/pua on` o pulsando el botón de PUA, y envía tu tarea.

El indicador **PUA** se muestra a la derecha de Expertos en el compositor. Cuando la conversación actual está desactivada, adopta un icono de apagado. Si se desactiva globalmente, el botón se oculta por completo.

## Configuración

**El interruptor global solo determina si el comando `/pua` y el botón de chat están disponibles. Las modificaciones en el chat o por comando solo afectan a la sesión actual, que por defecto inicia apagada.**

Al actualizar desde versiones antiguas, las sesiones que no se configuraron explícitamente volverán a estar apagadas, evitando inyecciones involuntarias. Las sesiones modificadas mediante `/pua on` o el panel conservan su preferencia.

| Opción | Descripción |
| --- | --- |
| Permitir PUA | Controla el comando y el botón de chat. Permitido por defecto; si se desactiva, ambos se ocultan y se bloquea la activación en sesiones |
| Interruptor de sesión | Desactivado por defecto. Activa la inyección únicamente en la conversación actual |
| Sabor y modo | Permite seleccionar automáticamente o fijar un estilo corporativo y un rol |
| Idioma de interfaz | Sigue el idioma del sistema automáticamente o se fija en chino / inglés / japonés / español / francés / alemán / ruso / portugués |
| Habilitar en subagentes | Desactivado por defecto; actívalo si deseas que los subagentes también usen PUA |
| Recordatorios de corrección | Ajusta revisiones de terminal, escalado tras fallos y avisos de calidad |
| Barrera antitrampas | Desactivada por defecto; bloquea lecturas de respuestas de referencia y avisa al editar pruebas o CI |
| Recordatorios de valoración | Frecuencia de recordatorios locales; los datos no se suben a la red |
| Valores por defecto de Loop | Comando de verificación, tiempo límite en segundos y tope de iteraciones |

### Ejecutar hasta verificar (Loop)

En el panel de PUA del chat, introduce la tarea del bucle, el comando de comprobación y el tope de rondas. Por ejemplo, solicita resolver los fallos de un test, verificar con `npm test` y parar tras 10 intentos.

También puedes ejecutarlo por comando:

```text
/pua loop "Corrige los tests que fallan y añade cobertura de regresión" --verify "npm test" --max-iterations 10
```

Para detenerlo, escribe `/pua-cancel-loop` o `/pua cancel-loop`. Desactivar PUA en la sesión actual también cancela el bucle en curso (sin deshacer los cambios ya aplicados en disco).

## Comandos frecuentes

La configuración habitual se gestiona cómodamente desde la interfaz, por lo que no es imprescindible memorizar los comandos.

| Objetivo | Comando |
| --- | --- |
| Activar o desactivar PUA en esta conversación | `/pua on`, `/pua off` |
| Asignar un sabor de estilo | `/pua flavor huawei` |
| Pedir que reintente con otro enfoque | `/pua again` |
| Exigir verificación de finalización de tarea | `/pua done-check` |
| Solicitar evidencias de entrega | `/pua evidence` |
| Revisar cambios sin modificar código | `/pua review` |
| Restablecer valores globales para esta sesión | `/pua reset` |
| Cancelar un bucle Loop | `/pua-cancel-loop`, `/pua cancel-loop` |
| Ver estado o ayuda completa | `/pua status`, `/pua help` |

## Eventos de sesión

Los fragmentos llevan la marca `plugin:dsh-pua-expert`. Las sugerencias aparecen como resultado de un comando sin iniciar otro turno del modelo.

Este complemento no crea tipos de eventos personalizados para evitar problemas de compatibilidad en la reproducción de sesiones. Las notas inyectadas son eventos ordinarios `user/message` con `role: "user"`. No uses únicamente el campo `type` para contar turnos de usuario reales.

Se diferencian mediante `data.source`:

| Origen | Hosts modernos (formato de sesión 4+) | Hosts anteriores |
| --- | --- | --- |
| Observaciones de ejecución | `kind` es `plugin:@michengai/dsh-pua/runtime` | `kind` es `plugin`, `plugin` es `@michengai/dsh-pua/runtime` |
| Mensajes en cola tras `/pua` | `kind` es `plugin:@michengai/dsh-pua` | `kind` es `plugin`, `plugin` es `@michengai/dsh-pua` |

Los mensajes de usuarios humanos reales tienen `source.kind === "user"`.

Las notas nuevas muestran solo una explicación breve. Los datos de recuperación se guardan en `data.puaRuntimeV3` en el registro y se eliminan de los mensajes del modelo. Las entradas antiguas de `PUA_RUNTIME_V1` / `source.puaRuntimeV2` siguen siendo compatibles y pueden aparecer en el historial.

## Desinstalación

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

Reinicia DSH para aplicar los cambios. Los archivos del proyecto y el historial de conversaciones se conservan intactos.

## Licencia y créditos

Adaptado de [tanweai/pua](https://github.com/tanweai/pua) 3.5.1. El código original de este proyecto se publica bajo la [Licencia Apache 2.0](LICENSE). Los recursos PUA incluidos conservan su licencia MIT original y avisos de atribución; consulta [NOTICE](NOTICE) para más información.
