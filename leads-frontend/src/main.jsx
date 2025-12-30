import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LeadForm } from './components/LeadForm';
import { LeadList } from './components/LeadList';
import { api } from './services/api';
import './index.css';

function LandingPage() {
  const [reload, setReload] = useState(0);

  return (
    <div className="min-h-[calc(100vh-7rem)] flex items-center">
      <div className="w-full grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] gap-8 items-start">
      <section className="space-y-4 w-full">
        <p className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300 shadow-sm">
          Nossos serviços estão demais!
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-50 leading-tight">
          Para adquirir nossos serviços na pre venda, preencha o formulário.
        </h2>
        <p className="text-sm md:text-base text-slate-300 text-justify">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
        </p>
        <ul className="mt-2 space-y-1 text-xs text-slate-400">
          <li>• Formulário focado em intenção de compra.</li>
        </ul>
      </section>
      <LeadForm onCreated={() => setReload(v => v + 1)} />
      </div>
    </div>
  );
}

function ClassificationPage() {
  const [reload, setReload] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        throw new Error('Credenciais inválidas');
      }

      const data = await res.json();
      const token = data.access_token;
      if (typeof window !== 'undefined') {
        localStorage.setItem('authToken', token);
      }
      // Atualiza o header padrão do axios usado no restante da aplicação
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      setIsAuthenticated(true);
    } catch (err) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
    delete api.defaults.headers.common.Authorization;
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  }

  if (!isAuthenticated) {
    return (
      <div className="mt-10 flex justify-center">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg shadow-slate-950/40 space-y-4"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-50">
              Login para o painel
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Acesse a classificação de leads usando o usuário de pré-venda.
            </p>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Usuário (ex: admin)"
              className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
              required
            />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Senha"
              className="w-full border border-slate-700 bg-slate-900/80 p-2.5 rounded-lg text-sm placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/70"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/40 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition shadow-md shadow-blue-900/40"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-slate-50">
            Classificação de leads
          </h2>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Veja todos os leads capturados pela landing page com o status quente, morno ou frio.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="text-[11px] px-3 py-1.5 rounded-full border border-slate-700 bg-slate-900/80 text-slate-300 hover:bg-slate-800/80 hover:text-slate-50 transition"
        >
          Sair
        </button>
      </div>

      <LeadList reload={reload} />
    </div>
  );
}

function AboutPage() {
  return (
    <div className="mt-6 max-w-2xl bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 shadow-lg shadow-slate-950/40">
      <h2 className="text-xl font-semibold mb-2 text-slate-50">Sobre</h2>
      <p className="text-sm text-slate-300">
        Aqui pode ser colocado informações sobre o serviço de pré-venda e processo comercial
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-slate-50 tracking-tight">
                Pré-venda
              </h1>
              <p className="text-xs md:text-sm text-slate-400 mt-1">
                Se interessou em nossos serviços? Preencha o formulário e nossa equipe entrará em contato!
              </p>
            </div>
            <nav className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 border border-slate-800/80 px-1.5 py-1 text-xs">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full transition ${
                    isActive
                      ? 'text-slate-100 bg-slate-800/80'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`
                }
              >
                Pré-venda
              </NavLink>
              <NavLink
                to="/classificacao"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full transition ${
                    isActive
                      ? 'text-slate-100 bg-slate-800/80'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`
                }
              >
                Classificação
              </NavLink>
              <NavLink
                to="/sobre"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-full transition ${
                    isActive
                      ? 'text-slate-100 bg-slate-800/80'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`
                }
              >
                Sobre
              </NavLink>
            </nav>
          </header>

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/classificacao" element={<ClassificationPage />} />
            <Route path="/sobre" element={<AboutPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

export default App;
