/* Lista de tarefas ligada ao webservice fornecido pelo professor.
   Rotas: GET/POST /tarefas; PUT/DELETE /tarefas/{id}.
   jQuery implementa as requisições AJAX. */
$(function () {
  const api = '/tarefas';
  const $lista = $('#lista-tarefas');
  const $status = $('#status-tarefas');
  const $entrada = $('#nova-tarefa');
  const $botao = $('#btn-adicionar');

  function avisar(mensagem, erro = false) {
    $status.text(mensagem).toggleClass('status-error', erro);
  }
  function requisicao(url, method, dados) {
    const opcoes = {url, method, contentType: 'application/json; charset=UTF-8'};
    if (dados !== undefined) opcoes.data = JSON.stringify(dados);
    return $.ajax(opcoes);
  }
  function mensagemErro(xhr) {
    if (xhr.status === 0) {
      return 'Não foi possível conectar ao backend. Execute o Spring Boot e abra a TechPoint por http://localhost:8080/.';
    }
    return 'Erro ' + xhr.status + ' ao comunicar com o servidor.';
  }
  function botao(texto, classe, acao) {
    return $('<button type="button">').addClass('btn btn-sm ' + classe).text(texto).on('click', acao);
  }

  function renderizar(tarefas) {
    $lista.empty();
    if (!Array.isArray(tarefas) || tarefas.length === 0) {
      $lista.append($('<li>').addClass('task-empty').text('Nenhuma tarefa cadastrada. Adicione a primeira.'));
      return;
    }
    tarefas.forEach((tarefa) => {
      const $item = $('<li>').addClass('task-item').attr('data-id', tarefa.id);
      // .text() escreve texto puro, sem interpretar HTML digitado pelo usuário.
      $item.append($('<p>').addClass('task-text').text(tarefa.texto));
      const $acoes = $('<div>').addClass('task-actions');
      $acoes.append(botao('Editar', 'btn-outline-secondary', () => editar(tarefa)));
      $acoes.append(botao('Excluir', 'btn-outline-danger', () => excluir(tarefa)));
      $item.append($acoes);
      $lista.append($item);
    });
  }
  function carregar() {
    avisar('Carregando tarefas...');
    requisicao(api, 'GET').done((dados) => {
      if (!Array.isArray(dados)) {
        avisar('O servidor retornou uma resposta inesperada.', true);
        return;
      }
      renderizar(dados);
      avisar('Lista atualizada: ' + dados.length + ' tarefa(s).');
    }).fail((xhr) => {
      $lista.empty();
      avisar(mensagemErro(xhr), true);
    });
  }
  function editar(tarefa) {
    const $item = $lista.find('.task-item').filter(function () {
      return String($(this).attr('data-id')) === String(tarefa.id);
    });
    const $campo = $('<input type="text" maxlength="250" aria-label="Editar tarefa">')
      .addClass('form-control task-edit-input').val(tarefa.texto);
    const $acoes = $('<div>').addClass('task-actions');
    const $salvar = botao('Salvar', 'btn-primary', () => {
      const texto = $campo.val().trim();
      if (!texto) { avisar('Informe um texto para a tarefa.', true); return; }
      $salvar.prop('disabled', true);
      requisicao(api + '/' + encodeURIComponent(tarefa.id), 'PUT', {texto})
        .done(() => carregar())
        .fail(xhr => {$salvar.prop('disabled', false); avisar(mensagemErro(xhr), true);});
    });
    $acoes.append($salvar);
    $acoes.append(botao('Cancelar', 'btn-outline-secondary', carregar));
    $item.empty().append($campo, $acoes);
    $campo.trigger('focus');
    $campo.on('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); $salvar.trigger('click'); }
      if (e.key === 'Escape') carregar();
    });
  }
  function excluir(tarefa) {
    if (!window.confirm('Excluir esta tarefa?')) return;
    requisicao(api + '/' + encodeURIComponent(tarefa.id), 'DELETE')
      .done(() => carregar())
      .fail(xhr => avisar(mensagemErro(xhr), true));
  }
  $('#form-tarefa').on('submit', function (evento) {
    evento.preventDefault();
    const texto = String($entrada.val()).trim();
    if (!texto) { avisar('Digite uma tarefa.', true); return; }
    $botao.prop('disabled', true);
    requisicao(api, 'POST', {texto})
      .done(() => {$entrada.val(''); carregar();})
      .fail(xhr => avisar(mensagemErro(xhr), true))
      .always(() => $botao.prop('disabled', false));
  });
  $('#btn-atualizar').on('click', carregar);
  carregar();
});
