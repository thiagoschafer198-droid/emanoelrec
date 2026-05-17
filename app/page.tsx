import Link from "next/link";
import Header from "./componentes/header";
import Footer from "./componentes/footer";

export default function Home() {
  return (
    <div className="site-shell"><Header /><div className="main-pane"><main className="page-wrap">
      <section className="rounded-3xl border border-sky-200 bg-white p-5"><div className="grid gap-6"><div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"><div><span className="inline-flex rounded-full px-3 py-1 text-xs font-bold bg-sky-100 text-sky-900">PulseTrack</span><h1 className="mt-4 text-4xl font-black text-slate-900">Sistema de paineis com navegação enxuta.</h1></div><Link href="/sistema/paginas/curriculos" className="rounded-md px-4 py-3 text-sm font-semibold bg-sky-700 hover:bg-sky-800 text-white">Entrar</Link></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><div className="rounded-2xl bg-sky-50 p-4"><strong className="block text-slate-900">Cadastro</strong><p className="mt-2 text-sm text-slate-600">Formulario completo com validacao.</p></div><div className="rounded-2xl border border-sky-200 p-4"><strong className="block text-slate-900">Lista</strong><p className="mt-2 text-sm text-slate-600">Resumos dos candidatos cadastrados.</p></div><div className="rounded-2xl bg-sky-50 p-4"><strong className="block text-slate-900">Detalhes</strong><p className="mt-2 text-sm text-slate-600">Acesse a ficha completa do perfil.</p></div><div className="rounded-2xl border border-sky-200 p-4"><Link href="/sistema/paginas/curriculos/novo" className="text-sm font-semibold text-slate-900">Criar um novo perfil</Link></div></div></div></section>
    </main><Footer /></div></div>
  );
}
