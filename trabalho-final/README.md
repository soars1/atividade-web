# TechPoint — Trabalho Final Integrado

Este projeto reaproveita a identidade visual original da TechPoint e **integra o backend Java Spring Boot disponibilizado pelo professor**: [w2costa/todo_list](https://github.com/w2costa/todo_list). As classes Java do projeto original foram copiadas sem mudanças na lógica de persistência e endpoints. O `pom.xml` foi adaptado somente para incluir os quatro arquivos HTML, CSS e JS no mesmo servidor. O código original `bootstrap/` e `materialize/` do repositório foi preservado.

## Requisitos de desenvolvimento

- JDK 17 ou superior, disponível no terminal (`java -version`).
- Conexão à internet na primeira execução, para o Maven Wrapper baixar Maven e dependências Spring Boot.
- Navegador atual e, para o teste opcional, Python 3.

## Executar em Windows

1. Clone o projeto ou baixe seu ZIP pelo GitHub:
   ```powershell
   git clone https://github.com/soars1/atividade-web.git
   cd atividade-web\trabalho-final
   ```
2. Execute o backend e a interface juntos:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
3. Aguarde a mensagem de inicialização do Spring Boot e abra:
   - **http://localhost:8080/** — início
   - **http://localhost:8080/servicos.html** — serviços
   - **http://localhost:8080/preferencias.html** — personalização
   - **http://localhost:8080/tarefas.html** — TODO List

No macOS/Linux, use `./mvnw spring-boot:run` em vez de `.\mvnw.cmd spring-boot:run`. Se o Maven Wrapper não puder executar, use Maven instalado: `mvn spring-boot:run`.

> A versão em **GitHub Pages** exibe as quatro páginas, mas **não roda Java**: a lista de tarefas só funciona ao acessar o projeto pelo servidor Spring Boot (localhost ou outra hospedagem com Java).

## Como foi feita a integração

`pom.xml` empacota os arquivos na raiz da pasta (HTML, `css/**`, `js/**`) em `target/classes/static`. O Spring Boot hospeda esses arquivos na mesma porta da API (`8080` por padrão). O JavaScript usa `/tarefas` como rota relativa, sem CORS ou URL fixa de localhost. Assim, frontend e backend usam a mesma origem.

A interface usa **jQuery + `$.ajax()`**, como solicitado pela atividade.

| Ação | Método HTTP | URL | JSON enviado |
|---|---|---|---|
| Listar | GET | `/tarefas` | nenhum |
| Criar | POST | `/tarefas` | `{"texto":"Minha tarefa"}` |
| Editar | PUT | `/tarefas/{id}` | `{"texto":"Texto editado"}` |
| Apagar | DELETE | `/tarefas/{id}` | nenhum |

Os dados são persistidos pelo H2 no diretório `data/`, configurado em `src/main/resources/application.properties`.

**jQuery e Bootstrap CSS são importados por CDN**, portanto dependem de conexão à internet para carregar caso não estejam em cache no navegador.

## Verificar o funcionamento

Com Spring Boot em execução, abra `/tarefas.html` e tente criar, editar, excluir e recarregar a lista. Para testar automaticamente todas as rotas usando Python 3:

```powershell
python testes\verificar_integracao.py
```

O script verifica se o Spring Boot entrega as páginas, o CSS, o JavaScript e o CRUD de tarefas (GET, POST, PUT, DELETE), excluindo a tarefa criada pelo teste no final. Caso prefira, confira manualmente no navegador.

## Requisitos do trabalho

1. Quatro páginas reais: `index.html`, `servicos.html`, `preferencias.html`, `tarefas.html`.
2. Menu presente em todas elas, com navegação entre páginas.
3. Bootstrap 5, utilizado na atividade anterior, com CSS próprio.
4. **12 paletas** de cores; segundo elemento visual: **3 fontes**.
5. JavaScript + `change` + `data-tema` + variáveis CSS para aplicar mudanças imediatamente.
6. `localStorage.setItem` e `getItem` para persistir as preferências no navegador.
7. Layout responsivo com Bootstrap Grid e `@media` para menos de 1200px e de 600px.
8. TODO List com backend oficial + AJAX/jQuery.
9. Login com autenticação: **não incluído**, pois é extra opcional do enunciado.

## Arquivos importantes

- `src/main/java/com/example/todo_list/`: servidor original fornecido pelo professor.
- `src/main/resources/application.properties`: configuração do banco H2 e porta.
- `js/tarefas.js`: interação AJAX e interface de tarefas.
- `js/preferencias.js`: personalização global e persistência.
- `css/estilos.css`: aparência e regras responsivas.
- `testes/verificar_integracao.py`: teste HTTP do frontend e backend.

## Limitações

Os arquivos e a configuração de build foram integrados no repositório. O teste HTTP completo só pode ser considerado aprovado após iniciar o servidor Spring Boot em um ambiente com acesso às dependências Maven e executar `testes/verificar_integracao.py`.

Não existem envios reais no formulário de contato: ele continua sendo uma demonstração.
