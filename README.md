# 🏅 Projeto: Notas dos Atletas

## 📋 Resumo

Este projeto consiste em uma aplicação desenvolvida em **JavaScript** capaz de receber os nomes e as notas de atletas de ginástica artística, calcular a média válida de cada atleta e exibir os resultados formatados ao usuário.

---

## 🧠 Contexto

Durante uma competição de ginástica artística, cada atleta é avaliado por **cinco jurados**, sendo cada um responsável por um critério diferente:

- Tempo de duração da apresentação  
- Originalidade da coreografia  
- Postura do atleta  
- Dificuldade das acrobacias  
- Sincronismo

### 🎯 Regras de avaliação

- Cada jurado atribui uma nota entre **1** e **10**.
- Para o cálculo da média, **a maior e a menor nota são descartadas**.
- A **média válida** é calculada com as **três notas restantes**.

---

## 🛠️ Especificações Técnicas

A aplicação implementa uma função que recebe uma matriz de objetos em forma de JSON com o nome e as cinco notas de cada atleta, realizando o seguinte processamento:

1. Ordena as notas do atleta;
2. Descarta a maior e a menor nota;
3. Calcula a média das três notas centrais;
4. Exibe na página:
   - Um relatório com a situação do atleta;
   - O nome do atleta;
   - As notas recebidas;
   - A média válida calculada
