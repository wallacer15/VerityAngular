# Cadastro Multi-Etapas — Desafio Técnico Front-End

Projeto desenvolvido em Angular 20 para resolver um fluxo de cadastro dividido em etapas, com foco em clareza, validação correta dos dados e uma experiência simples para o usuário.

A ideia foi entregar exatamente o que o desafio pede, sem inventar arquitetura desnecessária. A aplicação tem dados pessoais, endereço, dados profissionais, tela de resumo, busca automática de CEP, lista de profissões mockada, dark mode, exportação em PDF e testes unitários com cobertura acima de 80%.

## Stack utilizada

- **Angular 20** com standalone components
- **TypeScript strict**, sem uso de `any`
- **Reactive Forms** para os formulários
- **Angular Signals** para controle de estado do cadastro
- **Tailwind CSS v3** com suporte a dark mode por classe
- **MSW (Mock Service Worker)** para mockar a lista de profissões em ambiente de desenvolvimento
- **ViaCEP** para buscar endereço pelo CEP
- **jsPDF + jspdf-autotable** para gerar o PDF
- **Jasmine + Karma** para testes unitários
- **pnpm** como gerenciador de pacotes

## Pré-requisitos

Antes de rodar o projeto, garanta que você tem instalado:

- Node.js 20+
- pnpm 9+

## Instalação

```bash
pnpm install
```

## Rodando o projeto

```bash
pnpm start
```

Depois é só acessar:

```txt
http://localhost:4200
```

Em ambiente de desenvolvimento, o MSW é iniciado automaticamente e intercepta a chamada para:

```txt
/api/professions
```

Essa rota retorna a lista mockada de profissões usada no formulário.

## Testes

Para rodar os testes unitários:

```bash
pnpm test
```

Para gerar o relatório de cobertura:

```bash
pnpm test:coverage
```

O relatório HTML fica em:

```txt
coverage/verity-angular/index.html
```

A cobertura mínima configurada no `karma.conf.js` é de 80% para:

- statements
- branches
- functions
- lines

## Build de produção

```bash
pnpm build
```

## Estrutura do projeto

```txt
src/
├── app/
│   ├── core/
│   │   ├── models/                  # Tipos principais da aplicação
│   │   ├── services/                # Serviços de CEP, profissões, PDF e tema
│   │   └── store/                   # Estado do cadastro usando Signals
│   ├── shared/
│   │   ├── components/              # Componentes reutilizáveis
│   │   ├── directives/              # Diretiva de máscara
│   │   ├── utils/                   # Funções auxiliares
│   │   └── validators/              # Validadores customizados
│   ├── features/registration/
│   │   ├── pages/registration-page/
│   │   └── components/              # Etapas do formulário
│   ├── app.config.ts
│   └── app.ts
├── mocks/                           # Configuração e handlers do MSW
└── main.ts                          # Bootstrap da aplicação
```

A separação foi feita para manter o projeto fácil de navegar. `core` concentra o que é mais estrutural, `shared` guarda peças reutilizáveis e `features/registration` fica responsável pelo fluxo principal do desafio.

## Decisões técnicas

### Estado com Signals

Usei um store simples com Angular Signals para controlar os dados preenchidos e a etapa atual do cadastro.

Não usei NgRx porque seria exagero para esse cenário. O fluxo é pequeno, previsível e não precisa de uma estrutura global complexa. O `RegistrationStore` resolve bem o problema com métodos diretos, como `setPersonal`, `setAddress`, `setProfessional`, `next`, `previous`, `goTo` e `reset`.

Também deixei alguns estados derivados com `computed`, como o cadastro completo e a verificação se todas as etapas foram preenchidas.

### Formulários com Reactive Forms

As etapas usam Reactive Forms porque o desafio exige validações mais controladas, máscaras e comportamento por campo.

Cada etapa cuida da sua própria validação e só permite avançar quando os dados obrigatórios estão corretos. Isso evita jogar toda a responsabilidade em uma tela única e deixa o fluxo mais fácil de manter.

### Máscaras sem biblioteca externa

Preferi não adicionar `ngx-mask` ou outra dependência só para esse caso.

As máscaras foram feitas com funções puras em `shared/utils/masks.ts` e aplicadas por uma diretiva simples:

```html
<input appMask="cpf" />
<input appMask="cep" />
<input appMask="telefone" />
<input appMask="data" />
<input appMask="moeda" />
```

Isso deixa o código mais leve e mais fácil de testar.

### Busca de CEP com ViaCEP

A busca de endereço usa a API real do ViaCEP:

```txt
https://viacep.com.br/ws/{cep}/json/
```

O serviço trata CEP inválido, resposta com `erro: true`, estado de loading e falhas de requisição. Também faz o mapeamento dos campos retornados pela API, como `localidade` para cidade e `uf` para estado.

### Profissões mockadas com MSW

A lista de profissões vem de um serviço HTTP normal, chamando:

```txt
/api/professions
```

Em desenvolvimento, o MSW intercepta essa chamada e retorna os dados locais. Dessa forma, o componente não sabe se está consumindo mock ou API real, o que deixa a troca futura mais simples.

Nos testes unitários, usei `HttpTestingController`, que é o caminho mais direto dentro do ecossistema Angular para validar chamadas HTTP.

### Exportação em PDF

A exportação usa `jsPDF` com `jspdf-autotable`.

O PDF é gerado com título, data/hora e as seções do cadastro:

- dados pessoais
- endereço
- dados profissionais

Campos opcionais vazios não são exibidos, para evitar um PDF poluído.

### Dark mode

O dark mode foi implementado usando a estratégia `class` do Tailwind.

O `ThemeService` aplica a classe `dark` no `<html>`, persiste a escolha no `localStorage` e usa `prefers-color-scheme` como valor inicial quando o usuário ainda não escolheu um tema.

### Performance e simplicidade

Alguns cuidados foram aplicados sem complicar o projeto:

- `ChangeDetectionStrategy.OnPush` nos componentes
- `provideZoneChangeDetection({ eventCoalescing: true })`
- `@for` com `track` nas listas
- `takeUntilDestroyed()` para limpar subscriptions automaticamente
- services isolados para CEP, profissões, PDF e tema
- componentes sem regra de negócio de API mockada

A intenção foi manter o código performático, mas ainda fácil de ler.

### Acessibilidade

Também cuidei do básico bem feito:

- labels associados aos inputs
- `aria-invalid` nos campos com erro
- mensagens de erro com `role="alert"`
- stepper com `aria-current="step"`
- foco visível nos campos e botões
- erros com texto, sem depender apenas de cor

## Pontos que eu evoluiria depois

Como o objetivo era cumprir o desafio de forma direta, deixei algumas melhorias como próximos passos naturais:

- adicionar testes E2E com Playwright para cobrir o fluxo completo do usuário
- extrair textos para i18n caso o projeto precise suportar outros idiomas
- adicionar animações leves entre as etapas
- permitir salvar progresso parcial, mas somente com consentimento do usuário
- melhorar ainda mais a acessibilidade com anúncios de etapa via `aria-live`
- trocar o mock do MSW por uma API real sem alterar os componentes

## Observação final

O projeto foi pensado para ser simples de entender, fácil de rodar e fiel aos requisitos do desafio.

A arquitetura não tenta parecer maior do que o problema. A separação de responsabilidades existe para deixar o código organizado, testável e pronto para evoluir, mas sem transformar um formulário multi-etapas em uma aplicação desnecessariamente complexa.
