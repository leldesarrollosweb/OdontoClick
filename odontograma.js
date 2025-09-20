    const estados = [
      { key: "sano", label: "Sano" },
      { key: "caries", label: "Caries" },
      { key: "obturacion", label: "Obturación" },
      { key: "extraido", label: "Extraído" },
      { key: "corona", label: "Corona" },
      { key: "implante", label: "Implante" },
    ];

    let dientes = [];
    let seleccionado = null;

    function crearDientes() {
      dientes = [];
      for (let i = 1; i <= 32; i++) {
        dientes.push({ id: i, estado: "sano", notas: "" });
      }
    }

    function renderArcadas() {
      const sup = document.getElementById("superior");
      const inf = document.getElementById("inferior");
      sup.innerHTML = "";
      inf.innerHTML = "";
      dientes.slice(0,16).forEach(d => sup.appendChild(crearDienteElemento(d)));
      dientes.slice(16).reverse().forEach(d => inf.appendChild(crearDienteElemento(d)));
    }

    function crearDienteElemento(diente) {
      const btn = document.createElement("div");
      btn.className = `diente ${diente.estado}`;
      btn.innerHTML = `<div>${diente.id}</div><div style='font-size:10px'>${diente.estado}</div>`;
      btn.onclick = () => seleccionarDiente(diente.id);
      return btn;
    }

    function seleccionarDiente(id) {
      seleccionado = id;
      const d = dientes.find(x => x.id === id);
      const cont = document.getElementById("detalle-contenido");
      cont.innerHTML = `
        <div><b>Diente ${d.id}</b></div>
        <div>
          ${estados.map(s => `
            <button onclick=\"cambiarEstado(${d.id},'${s.key}')\">${s.label}</button>
          `).join(" ")}
        </div>
        <div>
          <label>Notas:</label>
          <textarea rows="3" oninput="actualizarNotas(${d.id}, this.value)">${d.notas}</textarea>
        </div>
      `;
    }

    function cambiarEstado(id, estado) {
      const d = dientes.find(x => x.id === id);
      d.estado = estado;
      renderArcadas();
      seleccionarDiente(id);
    }

    function actualizarNotas(id, notas) {
      const d = dientes.find(x => x.id === id);
      d.notas = notas;
    }
    // EXPORTAR A JSON LO CAMBIE A Excel
    // ---------- HASTA ACA ----------
    function resetear() {
      if (confirm("¿Resetear odontograma?")) {
        crearDientes();
        renderArcadas();
        document.getElementById("detalle-contenido").innerText = "Haz click en un diente para editar su estado y notas.";
      }
    }

    crearDientes();
    renderArcadas();
