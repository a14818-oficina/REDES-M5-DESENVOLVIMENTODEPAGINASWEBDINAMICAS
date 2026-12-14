# REDES-M5-DESENVOLVIMENTODEPAGINASWEBDINAMICAS

# Web Summit Speakers

Projeto desenvolvido no âmbito da disciplina **REDES – M5: Desenvolvimento de Páginas Web Dinâmicas**, do Curso Técnico/a de Gestão e Programação de Sistemas Informáticos.

O objetivo deste projeto é desenvolver uma página dinâmica de apresentação de oradores do Web Summit, utilizando JavaScript para manipular o DOM, trabalhar com arrays e implementar sistemas de pesquisa e filtros.

## Objetivos

- Trabalhar com arrays e objetos em JavaScript.
- Utilizar os métodos `forEach()`, `map()` e `filter()`.
- Manipular elementos HTML através do DOM.
- Criar cartões de oradores dinamicamente.
- Implementar pesquisa por nome.
- Filtrar oradores por área temática.
- Atualizar os resultados sem recarregar a página.

## Funcionalidades

- Listagem dinâmica de oradores.
- Apresentação do nome, empresa e área temática.
- Pesquisa por nome.
- Filtro por área temática (IA, Web e Cibersegurança).
- Combinação da pesquisa com os filtros.
- Contador de resultados encontrados.
- Mensagem quando não existem resultados.
- Botão para limpar os filtros.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap (opcional)

## Estrutura do projeto

websummit-speakers/
- oradores.html
- css/
  - style.css
- js/
  - oradores.js
- README.md

## Como executar

1. Descarregar ou clonar o repositório.
2. Abrir a pasta do projeto.
3. Abrir o ficheiro `oradores.html` num navegador.
4. Utilizar a pesquisa e os filtros para consultar os oradores.

Não é necessária uma base de dados ou servidor, pois os dados são armazenados num array JavaScript.

## Dados

Os oradores utilizados são fictícios e estão organizados num array de objetos com as seguintes propriedades:

- `nome`: nome do orador.
- `tema`: área temática.
- `empresa`: empresa ou organização.

## Testes

Foram definidos os seguintes testes de funcionamento:

| Pesquisa | Área temática | Resultados |
|---|---|---|
| Vazia | Todas | 4 |
| ANA | Todas | 1 |
| Vazia | IA | 2 |
| ana | Web | 0 |
| xyz | Todas | 0 |
| Limpar filtros | Todas | 4 |

## Publicação

O projeto pode ser publicado no GitHub através do GitHub Pages ou de outro serviço de alojamento de páginas estáticas.

A hiperligação do repositório deverá ser entregue no Classroom.

## Recursos

- [MDN - Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN - DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [JavaScript.info - Array Methods](https://javascript.info/array-methods)

---

**Disciplina:** REDES – M5 - Desenvolvimento de Páginas Web Dinâmicas

**Projeto:** Web Summit Speakers - Manipulação do DOM, Arrays e Filtros
