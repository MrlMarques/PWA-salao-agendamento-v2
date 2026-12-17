// ============================================================
// CONFIGURAÇÃO DO NOVO CLIENTE — trocar pelos dados reais aqui
// ============================================================
const CONFIG = {
  // Nome confirmado por Murilo: mesmo do projeto principal
  nomeEspaco: 'Espaço Luxo & Charme',
  slogan: 'Onde o luxo encontra sua essência. Cabelo, unha e tatuagem em um só lugar: agende seu horário ou conheça os produtos da nossa loja.',
  endereco: 'Rua Exemplo, 123 — Centro (exemplo)',
  horarioFuncionamento: 'Ter a Sáb · 9h às 19h (exemplo)',
  instagram: '@novo.espaco (exemplo)',
  // TODO: WhatsApp do novo cliente, só números com DDI+DDD. Ex.: '5512999999999'
  whatsapp: '',
  // TODO: URL /exec do Apps Script do novo cliente (planilha própria)
  urlPlanilha: ''
};

// Serviços e profissionais FICTÍCIOS — substituir pelos dados reais.
const CATEGORIAS = {
  cabelo: {
    rotulo: 'Cabelo',
    icone: '💇',
    profissionais: ['Ana Paula', 'Juliana'],
    servicos: [
      { nome: 'Corte feminino', descricao: 'Corte com lavagem e finalização.', preco: 80, duracao: '1h' },
      { nome: 'Escova', descricao: 'Escova modelada com proteção térmica.', preco: 60, duracao: '45 min' },
      { nome: 'Coloração', descricao: 'Coloração completa com tratamento pós-química.', preco: 180, duracao: '2h30' },
      { nome: 'Luzes / Mechas', descricao: 'Mechas com tonalização e hidratação.', preco: 250, duracao: '3h30' },
      { nome: 'Hidratação', descricao: 'Reconstrução e brilho para os fios.', preco: 90, duracao: '1h' }
    ]
  },
  unha: {
    rotulo: 'Unha',
    icone: '💅',
    profissionais: ['Camila', 'Beatriz'],
    servicos: [
      { nome: 'Manicure', descricao: 'Cuticulagem, lixamento e esmaltação.', preco: 45, duracao: '45 min' },
      { nome: 'Pedicure', descricao: 'Cuidado completo dos pés com esmaltação.', preco: 50, duracao: '1h' },
      { nome: 'Mão e pé', descricao: 'Manicure e pedicure na mesma visita.', preco: 85, duracao: '1h30' },
      { nome: 'Alongamento em gel', descricao: 'Alongamento com esmaltação em gel.', preco: 150, duracao: '2h' },
      { nome: 'Esmaltação em gel', descricao: 'Esmalte em gel com secagem em cabine.', preco: 70, duracao: '1h' }
    ]
  },
  tatuagem: {
    rotulo: 'Tatuagem',
    icone: '🖋️',
    profissionais: [], // tatuagem: avaliação com o tatuador, sem escolha no formulário
    servicos: [
      { nome: 'Avaliação de tatuagem', descricao: 'Conversa sobre ideia, tamanho, local e orçamento.', preco: 0, duracao: '30 min' },
      { nome: 'Tatuagem pequena', descricao: 'Desenhos pequenos, valor inicial de exemplo.', preco: 200, duracao: '1h' },
      { nome: 'Tatuagem média', descricao: 'Peças médias, valor inicial de exemplo.', preco: 450, duracao: '2h30' },
      { nome: 'Retoque', descricao: 'Retoque de tatuagem feita no espaço.', preco: 100, duracao: '45 min' }
    ]
  }
};

// Produtos FICTÍCIOS da loja — substituir pelos dados reais.
const PRODUTOS = [
  { nome: 'Máscara capilar 300g', descricao: 'Hidratação profunda para uso em casa.', preco: 59.9, icone: '🧴' },
  { nome: 'Óleo finalizador 60ml', descricao: 'Brilho e proteção térmica.', preco: 39.9, icone: '✨' },
  { nome: 'Kit esmaltes', descricao: 'Kit com 6 cores de exemplo.', preco: 49.9, icone: '💅' },
  { nome: 'Pomada pós-tatuagem', descricao: 'Cuidado e cicatrização da tattoo.', preco: 34.9, icone: '🖋️' },
  { nome: 'Shampoo sem sal 500ml', descricao: 'Limpeza suave para cabelos com química.', preco: 44.9, icone: '🫧' },
  { nome: 'Creme para mãos e cutículas', descricao: 'Hidratação diária das mãos.', preco: 24.9, icone: '🤲' }
];

// ---------- Elementos ----------
const form = document.getElementById('form-agendamento');
const campoNome = document.getElementById('nome');
const campoTelefone = document.getElementById('telefone');
const selectCategoria = document.getElementById('categoria');
const selectServico = document.getElementById('servico');
const campoProfissional = document.getElementById('campo-profissional');
const selectProfissional = document.getElementById('profissional');
const notaTatuagem = document.getElementById('nota-tatuagem');
const campoData = document.getElementById('data');
const campoHorario = document.getElementById('horario');
const selectPagamento = document.getElementById('pagamento');
const resumo = document.getElementById('resumo');
const aviso = document.getElementById('aviso');
const botaoEnviar = document.getElementById('botao-enviar');
const listaServicos = document.getElementById('lista-servicos');
const listaProdutos = document.getElementById('lista-produtos');

let categoriaAtual = 'cabelo';

function formatarPreco(valor) {
  if (!valor) return 'A combinar';
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function escaparHtml(texto) {
  return String(texto).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// ---------- Dados do espaço (config) ----------
document.querySelectorAll('[data-espaco-nome]').forEach(el => { el.textContent = CONFIG.nomeEspaco; });
document.querySelector('[data-espaco-slogan]').textContent = CONFIG.slogan;
document.querySelector('[data-espaco-endereco]').textContent = CONFIG.endereco;
document.querySelector('[data-espaco-horario]').textContent = CONFIG.horarioFuncionamento;
document.querySelector('[data-espaco-instagram]').textContent = CONFIG.instagram;
document.title = `${CONFIG.nomeEspaco} | Agendamento`;

// ---------- Navegação entre telas ----------
function mostrarView(nome) {
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('ativa', v.id === `view-${nome}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-ir]').forEach(botao => {
  botao.addEventListener('click', () => mostrarView(botao.dataset.ir));
});

// ---------- Serviços por categoria ----------
function renderizarServicos(categoria) {
  categoriaAtual = categoria;
  document.querySelectorAll('[data-categoria-aba]').forEach(aba => {
    const ativa = aba.dataset.categoriaAba === categoria;
    aba.classList.toggle('ativa', ativa);
    aba.setAttribute('aria-selected', ativa ? 'true' : 'false');
  });
  const dados = CATEGORIAS[categoria];
  listaServicos.innerHTML = dados.servicos.map(servico => `
    <button type="button" class="cartao" data-agendar="${escaparHtml(servico.nome)}">
      <span class="tag">${dados.icone} ${dados.rotulo}</span>
      <h3>${escaparHtml(servico.nome)}</h3>
      <p>${escaparHtml(servico.descricao)}</p>
      <span class="linha-preco">
        <span class="preco">${formatarPreco(servico.preco)}</span>
        <span class="duracao">⏱ ${escaparHtml(servico.duracao)}</span>
      </span>
      <span class="agendar">Agendar este serviço →</span>
    </button>`).join('');

  listaServicos.querySelectorAll('[data-agendar]').forEach(cartao => {
    cartao.addEventListener('click', () => {
      selectCategoria.value = categoriaAtual;
      atualizarFormulario();
      selectServico.value = cartao.dataset.agendar;
      atualizarResumo();
      mostrarView('agendar');
    });
  });
}
document.querySelectorAll('[data-categoria-aba]').forEach(aba => {
  aba.addEventListener('click', () => renderizarServicos(aba.dataset.categoriaAba));
});

// ---------- Loja ----------
function renderizarProdutos() {
  const whatsappConfigurado = Boolean(CONFIG.whatsapp);
  listaProdutos.innerHTML = PRODUTOS.map(produto => `
    <article class="cartao">
      <div class="produto-foto" aria-hidden="true">${produto.icone}</div>
      <span class="tag">Loja</span>
      <h3>${escaparHtml(produto.nome)}</h3>
      <p>${escaparHtml(produto.descricao)}</p>
      <div class="linha-preco"><span class="preco">${formatarPreco(produto.preco)}</span></div>
      <button type="button" class="botao" style="margin-top:14px" data-pedir="${escaparHtml(produto.nome)}"
        ${whatsappConfigurado ? '' : 'disabled title="WhatsApp ainda não configurado"'}>
        ${whatsappConfigurado ? 'Pedir pelo WhatsApp' : 'WhatsApp em breve'}
      </button>
    </article>`).join('');

  listaProdutos.querySelectorAll('[data-pedir]').forEach(botao => {
    botao.addEventListener('click', () => {
      const mensagem = `Olá, ${CONFIG.nomeEspaco}! Tenho interesse no produto: ${botao.dataset.pedir}.`;
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`, '_blank');
    });
  });
}

// ---------- Formulário dependente da categoria ----------
function servicoSelecionado() {
  const dados = CATEGORIAS[selectCategoria.value];
  return dados.servicos.find(s => s.nome === selectServico.value) || null;
}

function atualizarFormulario() {
  const categoria = selectCategoria.value;
  const dados = CATEGORIAS[categoria];
  const servicoAnterior = selectServico.value;

  selectServico.innerHTML = dados.servicos.map(s =>
    `<option value="${escaparHtml(s.nome)}">${escaparHtml(s.nome)} · ${formatarPreco(s.preco)}</option>`).join('');
  if (dados.servicos.some(s => s.nome === servicoAnterior)) selectServico.value = servicoAnterior;

  const temProfissional = dados.profissionais.length > 0;
  campoProfissional.classList.toggle('oculto', !temProfissional);
  notaTatuagem.classList.toggle('oculto', temProfissional);
  selectProfissional.required = temProfissional;
  selectProfissional.innerHTML = temProfissional
    ? '<option value="">Escolha a profissional</option>' +
      dados.profissionais.map(p => `<option>${escaparHtml(p)}</option>`).join('') +
      '<option>Sem preferência</option>'
    : '';

  atualizarResumo();
  atualizarHorariosOcupados();
}

function atualizarResumo() {
  const dados = CATEGORIAS[selectCategoria.value];
  const servico = servicoSelecionado();
  if (!servico) { resumo.textContent = ''; return; }
  const partes = [
    `${dados.icone} ${dados.rotulo} · ${servico.nome}`,
    `Valor: ${formatarPreco(servico.preco)} · Duração: ${servico.duracao}`
  ];
  if (dados.profissionais.length && selectProfissional.value) {
    partes.push(`Profissional: ${selectProfissional.value}`);
  }
  resumo.innerHTML = partes.map(escaparHtml).join('<br>');
}

selectCategoria.addEventListener('change', atualizarFormulario);
selectServico.addEventListener('change', () => { atualizarResumo(); atualizarHorariosOcupados(); });
selectProfissional.addEventListener('change', atualizarResumo);

// Máscara do telefone: (DD) 9XXXX-XXXX enquanto digita
campoTelefone.addEventListener('input', () => {
  const numeros = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
  if (numeros.length > 6) campoTelefone.value = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
  else if (numeros.length > 2) campoTelefone.value = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  else if (numeros.length > 0) campoTelefone.value = `(${numeros}`;
  else campoTelefone.value = '';
});

// Data mínima: hoje
campoData.min = new Date().toISOString().slice(0, 10);

// Horários ocupados (só quando a planilha do cliente estiver configurada)
async function atualizarHorariosOcupados() {
  [...campoHorario.options].forEach(opcao => {
    if (opcao.value) { opcao.disabled = false; opcao.textContent = opcao.value; }
  });
  if (!CONFIG.urlPlanilha || !campoData.value || !selectServico.value) return;
  try {
    const params = new URLSearchParams({
      data: campoData.value,
      categoria: selectCategoria.value,
      servico: selectServico.value,
      profissional: selectProfissional.value || ''
    });
    const resposta = await fetch(`${CONFIG.urlPlanilha}?${params}`);
    const dados = await resposta.json();
    (dados.ocupados || []).forEach(horario => {
      const opcao = [...campoHorario.options].find(o => o.value === horario);
      if (opcao) {
        opcao.disabled = true;
        opcao.textContent = `${horario} (ocupado)`;
        if (campoHorario.value === horario) campoHorario.value = '';
      }
    });
  } catch (erro) {
    console.log('Não consegui consultar os horários ocupados:', erro);
  }
}
campoData.addEventListener('change', atualizarHorariosOcupados);
selectProfissional.addEventListener('change', atualizarHorariosOcupados);

// ---------- Envio ----------
function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.remove('oculto');
  aviso.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  aviso.classList.add('oculto');

  if (campoTelefone.value.replace(/\D/g, '').length < 10) {
    campoTelefone.setCustomValidity('Confira o telefone com DDD, por exemplo (12) 99999-9999.');
    campoTelefone.reportValidity();
    return;
  }
  campoTelefone.setCustomValidity('');

  const dados = CATEGORIAS[selectCategoria.value];
  const servico = servicoSelecionado();
  const profissional = dados.profissionais.length ? selectProfissional.value : '';
  const agendamento = {
    nome: campoNome.value.trim(),
    telefone: campoTelefone.value,
    categoria: dados.rotulo,
    servico: servico.nome,
    profissional,
    preco: servico.preco,
    duracao: servico.duracao,
    data: campoData.value,
    horario: campoHorario.value,
    pagamento: selectPagamento.value
  };
  const dataBonita = agendamento.data.split('-').reverse().join('/');
  const linhas = [
    `Olá, ${CONFIG.nomeEspaco}! Quero agendar um horário.`,
    '',
    `Nome: ${agendamento.nome}`,
    `WhatsApp: ${agendamento.telefone}`,
    `Categoria: ${agendamento.categoria}`,
    `Serviço: ${agendamento.servico} (${formatarPreco(agendamento.preco)})`
  ];
  if (profissional) linhas.push(`Profissional: ${profissional}`);
  linhas.push(`Data: ${dataBonita} às ${agendamento.horario}`, `Pagamento: ${agendamento.pagamento}`);
  const mensagem = linhas.join('\n');

  // Sem WhatsApp configurado, não abre wa.me vazio: avisa e mostra a mensagem pronta.
  if (!CONFIG.whatsapp) {
    mostrarAviso(
      'O WhatsApp do espaço ainda será configurado, então o agendamento não foi enviado.\n\n' +
      'Mensagem que será enviada quando o número estiver ativo:\n\n' + mensagem
    );
    return;
  }

  const linkWhatsApp = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  if (CONFIG.urlPlanilha) {
    const abaWhatsApp = window.open('', '_blank');
    botaoEnviar.disabled = true;
    botaoEnviar.textContent = 'Verificando horário...';
    try {
      const resposta = await fetch(CONFIG.urlPlanilha, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(agendamento)
      });
      const resultado = await resposta.json();
      if (!resultado.ok) {
        if (abaWhatsApp) abaWhatsApp.close();
        mostrarAviso(resultado.mensagem || 'Não foi possível agendar nesse horário. Escolha outro horário.');
        atualizarHorariosOcupados();
        return;
      }
      if (abaWhatsApp) abaWhatsApp.location = linkWhatsApp;
      else window.open(linkWhatsApp, '_blank');
    } catch (erro) {
      console.log('Não consegui salvar na planilha:', erro);
      if (abaWhatsApp) abaWhatsApp.location = linkWhatsApp;
      else window.open(linkWhatsApp, '_blank');
    } finally {
      botaoEnviar.disabled = false;
      botaoEnviar.textContent = 'Enviar agendamento pelo WhatsApp';
    }
  } else {
    window.open(linkWhatsApp, '_blank');
  }
});

// ---------- Inicialização ----------
renderizarServicos('cabelo');
renderizarProdutos();
atualizarFormulario();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('Deu ruim no SW: ', err));
  });
}
