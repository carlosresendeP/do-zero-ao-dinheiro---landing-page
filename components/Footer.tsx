import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-bold text-white mb-4">Do Zero ao Dinheiro</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">
          Este produto não garante a obtenção de resultados. Qualquer referência ao desempenho de uma estratégia não deve ser interpretada como uma garantia de resultados.
        </p>
        <div className="flex justify-center gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-brand-green">Termos de Uso</a>
          <a href="#" className="hover:text-brand-green">Política de Privacidade</a>
          <a href="#" className="hover:text-brand-green">Contato</a>
        </div>
        <p className="text-slate-600 text-xs mt-8">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};