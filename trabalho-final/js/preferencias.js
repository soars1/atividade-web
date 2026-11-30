/* Preferências compartilhadas entre as quatro páginas */
const temas = ['petroleo','oliva','ocre','vinho','terracota','floresta','indigo','marinho','ameixa','coral','grafite','turquesa'];
const fontes = ['mista','serifada','sem-serifa'];
const seletorCor = document.getElementById('paleta');
const seletorFonte = document.getElementById('fonte');
const mensagemCor = document.getElementById('estado-preferencia');
const mensagemFonte = document.getElementById('estado-fonte');

function lerPreferencia(chave) {
  try { return localStorage.getItem(chave); } catch (_) { return null; }
}
function salvarPreferencia(chave, valor) {
  try { localStorage.setItem(chave, valor); return true; } catch (_) { return false; }
}
function aplicarTema(tema) { document.documentElement.dataset.tema = tema; }
function aplicarFonte(fonte) { document.documentElement.dataset.fonte = fonte; }

const temaSalvo = lerPreferencia('tema-techpoint');
const fonteSalva = lerPreferencia('fonte-techpoint');
const temaInicial = temas.includes(temaSalvo) ? temaSalvo : 'petroleo';
const fonteInicial = fontes.includes(fonteSalva) ? fonteSalva : 'mista';
aplicarTema(temaInicial);
aplicarFonte(fonteInicial);

if (seletorCor) {
  seletorCor.value = temaInicial;
  if (mensagemCor) mensagemCor.textContent = 'Paleta atual: ' + seletorCor.options[seletorCor.selectedIndex].text + '.';
  seletorCor.addEventListener('change', () => {
    if (!temas.includes(seletorCor.value)) return;
    aplicarTema(seletorCor.value);
    const salvo = salvarPreferencia('tema-techpoint', seletorCor.value);
    if (mensagemCor) mensagemCor.textContent = salvo ? 'Cor alterada e salva no navegador.' : 'Cor alterada; não foi possível armazenar neste navegador.';
  });
}
if (seletorFonte) {
  seletorFonte.value = fonteInicial;
  if (mensagemFonte) mensagemFonte.textContent = 'Fonte atual: ' + seletorFonte.options[seletorFonte.selectedIndex].text + '.';
  seletorFonte.addEventListener('change', () => {
    if (!fontes.includes(seletorFonte.value)) return;
    aplicarFonte(seletorFonte.value);
    const salvo = salvarPreferencia('fonte-techpoint', seletorFonte.value);
    if (mensagemFonte) mensagemFonte.textContent = salvo ? 'Fonte alterada e salva no navegador.' : 'Fonte alterada; não foi possível armazenar neste navegador.';
  });
}
const formularioContato = document.getElementById('form-contato');
if (formularioContato) formularioContato.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const aviso = document.getElementById('resposta-formulario');
  if (aviso) aviso.textContent = 'Pronto! O formulário funcionou, mas a mensagem não foi enviada.';
});
