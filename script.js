// Função para salvar valores no LocalStorage
function salvar(id) {
  const valor = document.getElementById(id).value;
  localStorage.setItem(id, valor);

  // Alerta bonito com Bootstrap Toast
  const toastDiv = document.createElement("div");
  toastDiv.className =
    "toast align-items-center text-bg-success border-0 position-fixed bottom-0 end-0 m-3";
  toastDiv.role = "alert";
  toastDiv.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">Valor de <b>${id}</b> salvo com sucesso!</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  document.body.appendChild(toastDiv);

  const toast = new bootstrap.Toast(toastDiv);
  toast.show();
  toastDiv.addEventListener("hidden.bs.toast", () => toastDiv.remove());
}

// Cálculo do congestionamento e análise
function calcular() {
  const baixados = parseFloat(document.getElementById("baixados").value) || 0;
  const pendentes = parseFloat(document.getElementById("pendentes").value) || 0;
  const meta = parseFloat(document.getElementById("meta").value) || 0;

  if (baixados + pendentes === 0) {
    document.getElementById("congestionamento").value = "";
    document.getElementById("situacao").textContent = "";
    document.getElementById("textoResultado").textContent = "";
    return;
  }

  // Cálculo do congestionamento real
  const congestionamento = (pendentes / (baixados + pendentes)) * 100;
  document.getElementById("congestionamento").value = congestionamento.toFixed(2);

  const situacao = document.getElementById("situacao");
  const textoResultado = document.getElementById("textoResultado");

  // Comparação com a meta
  if (meta > 0) {
    if (congestionamento > meta) {
      situacao.textContent = "⚠️ Meta não atingida";
      situacao.className = "fw-bold nao-atingida";

      // Cálculo de processos a concluir
      const total = baixados + pendentes;
      const metaAlvo = (meta / 100) * total;
      const pendentesAlvo = Math.round(metaAlvo);
      const diferenca = Math.round(pendentes - pendentesAlvo);

      textoResultado.innerHTML = `
        O congestionamento atual é de <b>${congestionamento.toFixed(2)}%</b>,
        acima da meta de <b>${meta.toFixed(2)}%</b>.<br>
        É necessário concluir aproximadamente <b>${diferenca}</b> processos para atingir a meta.
      `;
    } else {
      situacao.textContent = "✅ Meta superada";
      situacao.className = "fw-bold superada";

      const total = baixados + pendentes;
      const metaAlvo = (meta / 100) * total;
      const pendentesAlvo = Math.round(metaAlvo);
      const diferenca = Math.round(pendentesAlvo - pendentes);

      textoResultado.innerHTML = `
        O congestionamento atual é de <b>${congestionamento.toFixed(2)}%</b>,
        abaixo da meta de <b>${meta.toFixed(2)}%</b>.<br>
        A meta foi superada em aproximadamente <b>${diferenca}</b> processos!
      `;
    }
  } else {
    situacao.textContent = "";
    textoResultado.textContent = "";
  }
}

// Carregar valores do LocalStorage ao abrir
window.onload = function () {
  const campos = ["baixados", "pendentes", "meta"];
  campos.forEach(id => {
    const valor = localStorage.getItem(id);
    if (valor !== null) document.getElementById(id).value = valor;
  });
  calcular();
};
