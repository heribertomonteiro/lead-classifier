import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { LeadBadge } from './LeadBadge';

export function LeadList({ reload }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    async function fetchLeads() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get('/leads');
        setLeads(res.data);
      } catch (err) {
        setError('Erro ao carregar leads. Verifique a API.');
      } finally {
        setLoading(false);
      }
    }

    fetchLeads();
  }, [reload]);

  const sortedLeads = [...leads].sort((a, b) => {
    const order = { quente: 1, morno: 2, frio: 3 };
    const aOrder = order[a.status] ?? 4;
    const bOrder = order[b.status] ?? 4;

    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }

    // Dentro do mesmo status, mais recentes primeiro (id maior primeiro)
    return (b.id ?? 0) - (a.id ?? 0);
  });

  const totalPages = Math.max(1, Math.ceil(sortedLeads.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = sortedLeads.slice(startIndex, startIndex + pageSize);

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="animate-pulse bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl h-20" />
        <div className="animate-pulse bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl h-20" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/40 text-red-100 text-sm p-3 rounded-lg">
        {error}
      </div>
    );
  }

  if (!leads.length) {
    return (
      <div className="bg-slate-900/50 border border-slate-700/70 p-6 rounded-2xl text-sm text-slate-400 flex flex-col items-center justify-center gap-2">
        <p>Nenhum lead cadastrado ainda.</p>
        <p className="text-xs text-slate-500">Use o formulário ao lado para criar o primeiro.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {pageItems.map(lead => (
        <div
          key={lead.id}
          className="bg-slate-900/60 border border-slate-700/60 p-4 rounded-2xl flex justify-between items-center gap-4 shadow-sm hover:border-slate-500/70 transition"
        >
          <div>
            <p className="font-semibold text-slate-50">{lead.name}</p>
            <p className="text-xs text-slate-400">{lead.email}</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-slate-400">
              {lead.source && <span className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/80">Origem: {lead.source}</span>}
              {lead.budget && <span className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/80">Budget: {lead.budget}</span>}
              {lead.urgency && <span className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/80">Urgência: {lead.urgency}</span>}
            </div>
          </div>
          {lead.status && <LeadBadge status={lead.status} />}
        </div>
      ))}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-3 text-[11px] text-slate-400">
          <span>
            Página {currentPage} de {totalPages}
          </span>
          <div className="inline-flex gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="px-2 py-1 rounded-full border border-slate-700/80 bg-slate-900/80 disabled:opacity-40 hover:bg-slate-800/80 transition"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className="px-2 py-1 rounded-full border border-slate-700/80 bg-slate-900/80 disabled:opacity-40 hover:bg-slate-800/80 transition"
            >
              Próxima
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
