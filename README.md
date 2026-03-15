# Aula 04 - PrimeVue e Tailwind CSS

Projeto desenvolvido em Vue 3 + TypeScript com PrimeVue e Tailwind CSS para simular uma vitrine de produtos com carrinho de compras.

## Tecnologias

- Vue 3
- TypeScript
- Vite
- PrimeVue
- PrimeIcons
- Tailwind CSS

## Funcionalidades

- Listagem de produtos em grid responsivo
- Componente `ProductCard` com `Card` e `Button` do PrimeVue
- Carrinho com `DataView`
- Alteracao de quantidade com `InputNumber`
- Confirmacao para limpar o carrinho com `ConfirmDialog`
- Empty state para carrinho vazio
- Dark mode com persistencia em `localStorage`
- Tipagem com `Product`, `Category`, `CartItem` e `Cart`

## Estrutura

```text
src/
  assets/
    main.css
  components/
    ProductCard.vue
  models/
    Cart.ts
    CartItem.ts
    Category.ts
    Product.ts
  App.vue
  main.ts
```

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o projeto em desenvolvimento:

```bash
npm run dev
```

## Validação

Checar tipagem:

```bash
npm run type-check
```

Gerar build de producao:

```bash
npm run build
```

## Critérios atendidos

- Integracao com PrimeVue usando multiplos componentes
- Layout com classes utilitarias do Tailwind
- Reatividade mantida na Options API
- Tipagem com TypeScript
- Responsividade no grid de produtos

## Observações

- O tema utilizado no PrimeVue e o `Aura`
- O dark mode e controlado pela classe `.dark`
- O projeto usa `tailwindcss-primeui` para integrar estilos do Tailwind com o PrimeVue
