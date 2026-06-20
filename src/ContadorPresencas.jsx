import { useState } from "react";

function ContadorPresencas() {
  const [presencas, setPresencas] = useState(0);

  return (
    <div className="counter-box">
      <h3>Presenças Gerais</h3>
      <p className="counter-value">{presencas}</p>
      <div className="counter-actions">
        <button className="btn-counter-add" onClick={() => setPresencas(presencas + 1)}>
          + Registrar
        </button>
        <button className="btn-counter-reset" onClick={() => setPresencas(0)}>
          Zerar
        </button>
      </div>
    </div>
  );
}

export default ContadorPresencas;