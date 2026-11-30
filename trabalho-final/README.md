# TechPoint — Trabalho Final (Bootstrap 5)

Site acadêmico de assistência técnica fictícia, mantendo a identidade visual do projeto original. Esta pasta é uma implementação independente; as versões antigas `/bootstrap` e `/materialize` foram preservadas.

## Páginas

- `index.html`: apresentação da TechPoint.
- `servicos.html`: serviços e formulário demonstrativo (não envia mensagens).
- `preferencias.html`: **12 paletas de cores** e **3 fontes**, com alteração imediata e `localStorage` compartilhado entre páginas.
- `tarefas.html`: **TODO List** com jQuery/AJAX, conectada às rotas do Spring Boot do professor.

Todas têm menu entre páginas, Bootstrap 5 via CDN e CSS próprio. O layout possui `@media (max-width:1199.98px)` para reorganizar elementos e `@media (max-width:599.98px)` para ajustar fontes, espaçamento, bordas e orientação.

## Como executar o backend oficial com o site

A interface de tarefas precisa do backend real. O GitHub Pages oferece apenas hospedagem estática e **não executa o Spring Boot**.

1. Instale Java/JDK compatível com o `pom.xml` do professor. Abra um terminal e clone o backend fornecido em aula:

   ```bash
   git clone https://github.com/w2costa/todo_list.git
   ```

2. Copie **os quatro arquivos HTML e as pastas `css/` e `js/`** desta pasta `trabalho-final` para `todo_list/src/main/resources/static/`. Substitua o `index.html` de demonstração do backend, **sem alterar os arquivos Java**.
3. Abra o terminal na pasta `todo_list` e execute:

   **Windows:**
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

   **Linux / macOS:**
   ```bash
   ./mvnw spring-boot:run
   ```

4. Abra **http://localhost:8080/** e navegue entre as quatro páginas.
5. Na página **Tarefas**, experimente criar, listar, editar, excluir e atualizar. O backend persiste tarefas no banco H2 configurado pelo professor.

## Integração AJAX

O `js/tarefas.js` usa jQuery com as rotas oficiais do controlador `TarefaController.java`:

| Ação | Método | Rota | Corpo |
|---|---|---|---|
| Listar | GET | `/tarefas` | nenhum |
| Criar | POST | `/tarefas` | `{"texto":"Minha tarefa"}` |
| Editar | PUT | `/tarefas/{id}` | `{"texto":"Texto atualizado"}` |
| Excluir | DELETE | `/tarefas/{id}` | nenhum |

Utilizar a **mesma origem** para frontend e backend evita problemas de CORS. Abrir `tarefas.html` via `file://` ou no GitHub Pages não oferece conexão com esse servidor local.

## Como verificar os requisitos

- Quatro documentos HTML com links de menu em todos eles.
- Framework CSS apresentado na Atividade 5: Bootstrap 5.
- Paleta com 12 opções; segundo elemento: fonte com 3 escolhas.
- `change` + `dataset` + CSS variables alteram o visual imediatamente.
- `localStorage.setItem/getItem` permite recuperar a última configuração após fechar e reabrir o navegador.
- Responsividade por Bootstrap Grid e `@media` para 1200px e 600px.
- TODO List executa GET, POST, PUT e DELETE com jQuery/AJAX contra o backend original.
- Login extra não foi implementado: **é opcional** e requer o webservice alternativo `todo-with-auth`.

## Observações

- A integração da TODO List depende do backend estar **em execução** e acessível.
- O frontend foi implementado de acordo com os métodos e modelos disponíveis no repositório oficial. Testes de integração ponta a ponta requerem iniciar o servidor Java na máquina de execução.
- O tema salva valores no navegador; nenhuma informação sensível é armazenada. O formulário de contato é apenas demonstrativo.

Fonte do webservice: https://github.com/w2costa/todo_list
