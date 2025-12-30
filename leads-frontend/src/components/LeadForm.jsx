import { useState } from 'react';
import { api } from '../services/api';

export function LeadForm({ onCreated }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    source: 'indicacao',
    interest: '',
    budget: 'medio',
    urgency: 'curto',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.post('/leads', form);
      setSuccess('Interessado cadastrado com sucesso!');
      setForm({
        name: '',
        email: '',
        source: 'indicacao',
        interest: '',
        budget: 'medio',
        urgency: 'curto',
      });
      onCreated();
    } catch (err) {
      // Ajuda a entender o erro que vem da API
      console.error('Erro ao criar lead:', err.response?.data ?? err.message);

      const backendMessage = err.response?.data?.message;
      if (backendMessage) {
        const msg = Array.isArray(backendMessage)
          ? backendMessage.join(' ')
          : backendMessage;
        setError(`Erro: ${msg}`);
      } else {
        setError('Erro ao se cadastrar. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-5 shadow-lg shadow-slate-950/40 space-y-4"
    >
      <h2 className="text-lg font-semibold mb-1">Cadastro de pré-venda</h2>
      <p className="text-xs text-slate-400 mb-3">
        Preencha os dados para se cadastrar na nossa pré venda.
      </p>

      <div className="space-y-2">
        <input
          name="name"
          placeholder="Nome completo"
          value={form.name}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email profissional"
          value={form.email}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
          required
        />
        <input
          name="interest"
          placeholder="Interesse principal (ex: CRM, consultoria...)"
          value={form.interest}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <select
          name="source"
          value={form.source}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/70"
        >
          <option value="indicacao">Origem: Indicação</option>
          <option value="google_ads">Origem: Google Ads</option>
          <option value="organico">Origem: Orgânico</option>
        </select>

        <select
          name="budget"
          value={form.budget}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/70"
        >
          <option value="alto">Orçamento: Alto</option>
          <option value="medio">Orçamento: Médio</option>
          <option value="baixo">Orçamento: Baixo</option>
        </select>

        <select
          name="urgency"
          value={form.urgency}
          onChange={handleChange}
          className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/70 sm:col-span-2"
        >
          <option value="imediato">Urgência: Imediato</option>
          <option value="curto">Urgência: Curto prazo</option>
          <option value="longo">Urgência: Longo prazo</option>
        </select>
      </div>

      {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/40 px-3 py-2 rounded-lg">{error}</p>}
      {success && (
        <p className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/40 px-3 py-2 rounded-lg">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition shadow-md shadow-blue-900/40"
      >
        {loading ? 'Salvando...' : 'Criar lead'}
      </button>
    </form>
  );
}
