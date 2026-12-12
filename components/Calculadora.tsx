"use client";

import { useState } from "react";
import { COMISSAO, eur } from "@/lib/content";

export default function Calculadora() {
  const [preco, setPreco] = useState(200000);
  return (
    <div className="calc glass">
      <label htmlFor="pr">Preço desejado de venda</label>
      <div className="price">{eur(preco)}</div>
      <input
        type="range"
        id="pr"
        min={80000}
        max={600000}
        step={5000}
        value={preco}
        onChange={(e) => setPreco(+e.target.value)}
      />
      <div className="row2">
        <div>
          <span>Comissão habitual</span>
          <b>{eur(preco * COMISSAO)}</b>
        </div>
        <div className="hl">
          <span>Connosco, a somar</span>
          <b>0 €</b>
        </div>
      </div>
      <small>Estimativa: 5 % + IVA a 23 % sobre o preço de venda.</small>
    </div>
  );
}
