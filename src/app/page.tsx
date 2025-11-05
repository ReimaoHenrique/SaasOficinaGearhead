import { Header } from '../components/header';
import { Footer } from '../components/footer';
import { FeatureCard } from '../components/feature-card';
import { Button } from '../components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Gestão Completa para sua Oficina Automotiva
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                A solução SaaS que centraliza estoque, notas fiscais, ordens de
                serviço e muito mais.
              </p>
              <Button>Solicite uma Demonstração</Button>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">
              Funcionalidades
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
              <FeatureCard
                title="Dashboards Inteligentes"
                description="Visualize o desempenho do seu negócio em tempo real com gráficos e relatórios customizáveis."
                icon={<BarChartIcon className="w-12 h-12" />}
              />
              <FeatureCard
                title="Controle de Estoque"
                description="Gerencie peças e produtos, evite perdas e otimize suas compras com nosso sistema de estoque."
                icon={<WarehouseIcon className="w-12 h-12" />}
              />
              <FeatureCard
                title="Notas Fiscais Eletrônicas"
                description="Emita NFe e NFCe de forma rápida e segura, mantendo sua empresa em conformidade com a legislação."
                icon={<FileTextIcon className="w-12 h-12" />}
              />
              <FeatureCard
                title="Ordens de Serviço"
                description="Crie e gerencie ordens de serviço, acompanhe o status e mantenha seus clientes informados."
                icon={<ClipboardIcon className="w-12 h-12" />}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Ícones SVG para as funcionalidades
function BarChartIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24"><line x1="12" x2="12" y1="20" y2="10" /><line x1="18" x2="18" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="16" /></svg>
  );
}
function WarehouseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.17 6.5l8-4.5a2 2 0 0 1 1.66 0l8 4.5A2 2 0 0 1 22 8.35z" /><path d="M6 18h12" /><path d="M6 14h12" /></svg>
  );
}
function FileTextIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><line x1="10" x2="8" y1="9" y2="9" /></svg>
  );
}
function ClipboardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24"><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /></svg>
  );
}
