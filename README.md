# Calculadora em React + TypeScript

Este projeto e uma calculadora web feita com React, TypeScript e Vite.

## 1. Pre-requisitos

Antes de rodar, confirme que voce tem:

- Node.js 20+
- npm 10+

Para conferir versoes:

```bash
node -v
npm -v
```

## 2. Instalacao

No diretorio do projeto, instale as dependencias:

```bash
npm install
```

## 3. Executar em modo desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

Depois abra no navegador:

- http://localhost:5173

## 4. Gerar build de producao

Para compilar e gerar arquivos otimizados:

```bash
npm run build
```

O resultado sera criado na pasta `dist`.

## 5. Visualizar build localmente

Depois do build, voce pode testar a versao de producao:

```bash
npm run preview
```

## 6. Estrutura do projeto

```txt
src/
  components/
    Button/
      Button.tsx
      Button.css
    Display/
      Display.tsx
      Display.css
  types/
    calculator.ts
  utils/
    calculator.ts
  App.tsx
  App.css
  main.tsx
  index.css
```

## 7. Como a calculadora funciona (passo a passo)

1. O valor digitado aparece no display.
2. Ao clicar em um operador (+, -, x, /), o valor atual e salvo.
3. O proximo numero digitado vira o segundo operando.
4. Ao clicar em =, a operacao e calculada.
5. O resultado aparece no display.
6. O app guarda historico das ultimas 10 operacoes.

## 8. Tipos TypeScript principais

Exemplo de tipo de operacao:

```ts
export type Operation = "+" | "-" | "x" | "/" | null;
```

Exemplo de assinatura da funcao de calculo:

```ts
type CalculateParams = {
  previous: number;
  current: number;
  operation: Exclude<Operation, null>;
};

export function calculate(params: CalculateParams): number {
  // implementacao
  return 0;
}
```

## 9. Atalhos de teclado suportados

- Numeros: 0 a 9
- Operadores: +, -, *, /
- Decimal: . ou ,
- Resultado: Enter ou =
- Apagar ultimo digito: Backspace
- Limpar tudo: Esc, c ou C

## 10. Comandos uteis

```bash
npm run dev      # desenvolvimento
npm run build    # build de producao
npm run preview  # testa build local
```

## 11. Proximos passos sugeridos

- Persistir historico no localStorage
- Adicionar testes unitarios para utilitarios de calculo
- Melhorar acessibilidade (aria-labels e foco via teclado)
