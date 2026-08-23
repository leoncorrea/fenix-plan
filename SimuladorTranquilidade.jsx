import React, { useState, useEffect } from 'react';

export default function SimuladorTranquilidade() {
  // 1. Definição dos Estados (State) no React
  const [custos, setCustos] = useState(2500);
  const [guardado, setGuardado] = useState(5000);
  const [metaMeses, setMetaMeses] = useState(6);
  
  const [mesesAtuais, setMesesAtuais] = useState(0);
  const [valorMeta, setValorMeta] = useState(0);
  const [porcentagem, setPorcentagem] = useState(0);

  // 2. Efeito colateral (useEffect) que recalcula tudo quando os inputs mudam
  useEffect(() => {
    if (custos <= 0) {
      setMesesAtuais(0);
      return;
    }

    const meses = (guardado / custos).toFixed(1);
    const metaStr = custos * metaMeses;
    const perc = Math.min((guardado / metaStr) * 100, 100);

    setMesesAtuais(meses);
    setValorMeta(metaStr);
    setPorcentagem(perc);
  }, [custos, guardado, metaMeses]);

  // 3. Renderização (JSX)
  return (
    <div className="max-w-md mx-auto bg-white/90 backdrop-blur-md border border-slate-200 shadow-xl rounded-2xl p-8 mt-10 font-sans">
      
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Meses de Tranquilidade 🏖️</h1>
        <p className="text-sm text-slate-500 mt-2">Simule a sobrevivência do seu negócio.</p>
      </div>

      <div className="space-y-5">
        {/* Input: Custos Fixos */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Custos Fixos Mensais (R$)</label>
          <input 
            type="number" 
            value={custos} 
            onChange={(e) => setCustos(Number(e.target.value))}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* Input: Dinheiro Guardado */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Dinheiro Guardado Hoje (R$)</label>
          <input 
            type="number" 
            value={guardado} 
            onChange={(e) => setGuardado(Number(e.target.value))}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* Slider: Meta de Meses */}
        <div className="pt-4 border-t border-slate-100">
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">Meta de Tranquilidade</label>
            <span className="text-indigo-600 font-bold">{metaMeses} {metaMeses === 1 ? 'Mês' : 'Meses'}</span>
          </div>
          <input 
            type="range" 
            min="1" max="12" 
            value={metaMeses} 
            onChange={(e) => setMetaMeses(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Card de Resultados */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 mt-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs text-indigo-800 font-semibold uppercase">Você possui</p>
              <p className="text-3xl font-bold text-indigo-600">{mesesAtuais} <span className="text-lg font-normal">meses</span></p>
            </div>
            <p className="text-xs text-slate-500 font-medium">Meta: R$ {valorMeta.toLocaleString('pt-BR')}</p>
          </div>
          
          {/* Barra de Progresso */}
          <div className="w-full bg-indigo-200 rounded-full h-3 mt-3 overflow-hidden">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${porcentagem >= 100 ? 'bg-emerald-500' : 'bg-indigo-600'}`} 
              style={{ width: `${porcentagem}%` }}
            ></div>
          </div>
        </div>

      </div>
    </div>
  );
}
