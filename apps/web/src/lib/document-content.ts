const baseTemplate = `# Titulo do documento

## Objetivo
Descreva aqui o conteudo principal.

## Contexto
- Referencias relevantes
- Decisoes editoriais
- Proximos passos

## Recursos extras
Use HTML basico quando fizer sentido:

<details open>
<summary>Checklist de revisao</summary>

- Conferir links
- Revisar exemplos de codigo
- Validar contexto para o time
</details>

Atalhos como <kbd>Cmd</kbd> + <kbd>K</kbd> e marcas com <mark>destaque</mark> tambem funcionam.`;

const documentContentById: Record<string, string> = {
  "doc-arquitetura": `# Estrutura editorial do documento

## Objetivo
Concentrar conhecimento tecnico em markdown com uma camada de governanca clara.

## Colaboracao
- Sinal de presenca em tempo real
- Sugestoes pendentes por trecho
- Aprovacao por editor chefe

## HTML util
<details>
<summary>Notas do workspace</summary>

O preview aceita blocos utilitarios como <mark>marcacao</mark>, <kbd>atalhos</kbd> e texto com H<sub>2</sub>O.
</details>`,
  "doc-governanca": `# Governanca de revisoes e sugestoes

## Fluxo
1. Receber sugestoes
2. Consolidar feedback
3. Publicar a versao oficial

> Toda alteracao precisa registrar contexto e ownership editorial.`,
  "doc-taxonomia": `# Taxonomia de eventos e naming

## Convencoes
- Prefixar por dominio
- Evitar siglas ambiguas
- Documentar ownership

\`\`\`ts
track("checkout.started", {
  origin: "pricing-page",
});
\`\`\``,
  "doc-onboarding": `# Onboarding editorial para novos membros

## Primeiros passos
- Solicitar acesso ao projeto
- Ler o guia-base
- Publicar a primeira sugestao

Saiba mais em [Manual interno](/documentos).`,
};

export function getInitialDocumentContent(documentId?: string) {
  if (!documentId) {
    return baseTemplate;
  }

  return documentContentById[documentId] ?? baseTemplate;
}
