# fenix-plan
FenixPlan é um ecossistema financeiro inteligente focado em freelancers. Ele organiza fluxo de caixa, automatiza a distribuição de reservas (Potes) e projeta metas através de um painel de insights interativo. Protótipo SPA desenvolvido com HTML, Tailwind CSS e Vanilla JS.
# 🎯 FenixPlan

O **FenixPlan** é um protótipo de ecossistema financeiro inteligente projetado exclusivamente para as dores de profissionais autônomos e freelancers. Ele resolve o problema da renda variável através de distribuição automática de fluxo de caixa, gestão visual de reservas e insights de metas.

## 🚀 Funcionalidades

O projeto simula a experiência de uma Single Page Application (SPA) complexa, possuindo sincronização bidirecional de dados entre as telas:

* **📊 Dashboard Visão Geral:** Visão centralizada da "Separação de Contas" (Empresa vs. Pessoal), gráficos de sazonalidade e termômetro de faturamento do mês.
* **🍯 Potes de Dinheiro:** Interface interativa de *Drag & Drop* (Arrastar e Soltar) que permite distribuir o faturamento recebido usando uma regra de negócio inteligente (10% Reserva, 50% Empresa, 40% Pessoal).
* **🏖️ Simulador de Reserva:** Calculadora de Sobrevivência que projeta por quantos meses o negócio se sustenta sem novos clientes, baseada nos custos e no dinheiro guardado.
* **🎯 Metas e Insights:** Painel avançado de planejamento que lê o contexto do usuário (Renda, Custos e Dívidas) e gera alertas coloridos em tempo real (Verde para caminhos livres, Amarelo para ajustes de prazo, e Vermelho para alertas críticos de caixa).

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído focando em performance, zero build-steps (no momento do protótipo) e componentização visual avançada:

* **HTML5:** Semântica estruturada.
* **Tailwind CSS (via CDN):** Utilizado para estilização utilitária de ponta a ponta, criando uma interface *glassmorphism* moderna, limpa e responsiva.
* **Vanilla JavaScript (ES6+):** Lógica de negócios interativa (Drag & Drop, listeners dinâmicos, edição inline formatada).
* **LocalStorage API:** Atua como o "banco de dados" do protótipo. Permite que as 4 telas do ecossistema atuem sincronizadas de forma bidirecional sem necessidade de um backend real.

## ⚙️ Como executar

Por ser um projeto puramente estático (Frontend Vanilla), a execução é imediata:

1. Clone este repositório.
2. Abra o arquivo `login.html` ou `dashboard_FenixPlan.html` diretamente em qualquer navegador moderno (Chrome, Firefox, Edge, Safari).
3. Não é necessária a instalação de módulos (`node_modules`) ou execução de servidores locais para testar a interface e as lógicas de negócio.

## 👨‍💻 Autor

Desenvolvido por [leoncorrea](https://github.com/leoncorrea).
