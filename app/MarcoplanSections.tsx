"use client";

import { useEffect, useRef, useState } from "react";

const whatsappUrl = "https://api.whatsapp.com/send?phone=5511991855444&text=Ol%C3%A1!%20Vim%20do%20site%20da%20Marcoplan%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.";

const services = [
  { number: "01", title: "Orçamento", text: "O orçamento é a principal ferramenta para a obra iniciar de uma forma adequada. O orçamento bem executado é a base para um planejamento bem sucedido. Executamos orçamentos detalhados, estudando as necessidades de cada cliente, e apresentando soluções para viabilizar o processo dentro da realidade financeira apresentada." },
  { number: "02", title: "Planejamento", text: "O processo de planejamento de obra é de fundamental importância para alcançar eficiência e efetividade na sua execução. Planejamos sua obra desde a idealização e concepção do projeto, até a entrega definitiva, com planejamento físico e financeiro de todas as etapas, apresentando cronogramas detalhados e gráficos representativos." },
  { number: "03", title: "Gerenciamento", text: "O gerenciamento de obras, que é atribuição de engenheiros civis e arquitetos conforme regulamentação da Lei 5.194, é fundamental para que a obra seja executada conforme planejada. Através de acompanhamento efetivo é possível garantir a qualidade na execução, além de controlar custos, prazos e normas. Informações são apresentados em relatórios detalhados." },
  { number: "04", title: "Obras", text: "Todas os processos e as atividades iniciais como orçamento, planejamento e gerenciamento têm por objetivo a transformação de um projeto em obra. A Marcoplan executa obras com qualidade e com alto nível de planejamento e detalhamento, para que o cliente possa, através de informações precisas, acompanhar todas as atividades com tranquilidade." },
];

const projects = [
  {
    name: "Subsea 7", subtitle: "Prédio Administrativo e Galpão", location: "Rio das Ostras - RJ",
    image: "/assets/projetos/subsea 7/d985f9_afccda1f5f3d449eae127fdb5afc8330~mv2_d_4032_3024_s_4_2.png",
    details: "Subsea 7 - Rio das Ostras - RJ\n\nParceiro: Araujo Engenharia\nObra: Ampliação de sede\nPeríodo: Set/2014 a Ago/2016\n\nCom crescimento no mercado e a busca de melhoria nas suas atividades operacionais, a empresa Subsea 7 ampliou suas instalações com a implantação de um novo prédio que contempla além de uma grande área operacional, uma área administrativa com refeitório e auditório.\n\nEm parceria com a Araujo Engenharia a Marcoplan-4 Eng/Araujo atuou no planejamento, acompanhamento da obra e no gerenciamento das empresas contratadas pela Subsea 7, através de controles, cronogramas físicos financeiros, gráficos detalhados e relatórios gerenciais.\n\nEntre as empresas contratadas e atividades gerenciadas pela 4 Eng/Araujo estão os projetos de arquitetura, projetos de instalações hidráulicas, elétricas e condicionamento de ar, bem como a construtora, empresas de estrutura metálica, instaladoras e outras empresas de menor porte.",
  },
  {
    name: "Renaissance", subtitle: "Reforma de 343 quartos", location: "São Paulo - SP",
    image: "/assets/projetos/renaissance/Renaissence_Hotel_².jfif",
    details: "Hotel Renaissance - São Paulo - SP\n\nParceiro: Araujo Engenharia\nObra: Reforma de 343 quartos\nPeríodo: Planejamento - Nov/2011 a Jun/2011; Obra - Jul/2012 a Out/2012\n\nForam reformados 343 quartos, em sua totalidade, e as suas suítes revitalizadas. Foram executados serviços de marcenaria completa, marmoraria, pintura total dos quartos e corredores, adequação das instalações elétricas, troca de cortinas e acabamentos gerais além da troca de revestimentos de piso e paredes.\n\nA participação da Marcoplan-4Eng/Araujo, viabilizou financeiramente o projeto através de ações junto aos projetistas e fornecedores, e a atuação efetiva na fase de planejamento, gerenciamento e obras, transformou este projeto em sucesso, e permitiu que o Hotel permanecesse em funcionamento, e sem ocorrências importantes, durante todo o processo construtivo.",
  },
  {
    name: "Shopping Praia de Belas", subtitle: "Shell de Cinemas", location: "Porto Alegre - RS",
    image: "/assets/projetos/shopping praia bela/d985f9_ac689544557e41c3b73f3b0a0ad2094e~mv2.avif",
    details: "Shopping Praia de Belas - Porto Alegre - RS\n\nParceiro: Araujo Engenharia\nObra: Execução de Shell de Cinemas\nPeríodo: Planejamento - Nov/2010 a Jan/2011; Obra - Fev/2011 a Ago/2011\n\nEm busca de melhoria, o Shopping Praia de Belas ampliou suas instalações com a implantação de novas de salas de cinema de alto padrão.\n\nEm parceria com a Araujo Engenharia a Marcoplan Engenharia-4 Eng atuou no planejamento, acompanhamento da obra e no gerenciamento das empresas contratadas pelo Praia de Belas, através de controles e cronogramas físicos financeiros, gráficos detalhados e relatórios gerenciais.\n\nEntre as empresas contratadas e atividades gerenciadas pela Marcoplan-4 Eng/Araujo estão os projetos de arquitetura, projetos de instalações hidráulicas, elétricas e condicionamento de ar, bem como a construtora, empresas de estrutura metálica, instaladoras e outras empresas de menor porte.",
  },
  {
    name: "JBS", subtitle: "Prédio Administrativo", location: "São Paulo - SP",
    image: "/assets/projetos/jbs/d985f9_03051567dbb0415b8f7340a18c4f8e43~mv2_d_2448_3264_s_4_2.avif",
    details: "JBS - São Paulo - SP\n\nParceiros: Edo Rocha Arquitetura e Araujo Engenharia\nObra: Sede Administrativa\nPeríodo: Obra - Fev/2013 a Out/2014\n\nCom o crescimento de suas operações a JBS ampliou sua sede com a construção de um novo prédio administrativo e um anexo onde passou a operar o seu CPD.\n\nA Edo Rocha Arquitetura responsável pelo projeto conceito e arquitetônico, firmou parceria com Araujo/Marcoplan - 4 Eng, que atuou no planejamento, acompanhamento da obra e no gerenciamento das empresas contratadas pela JBS e Edo Rocha, através de controles, cronogramas físicos financeiros, gráficos detalhados e relatórios gerenciais.\n\nEntre as empresas contratadas e atividades gerenciadas pela Araujo/Marcoplan Engenharia-4 Eng estão todos os projetos técnicos de instalações hidráulicas, elétricas, condicionamento de ar, bem como a construtora, empresas de estrutura metálica, instaladoras e outras empresas de menor porte.",
  },
  {
    name: "Questto Nó", subtitle: "Implantação completa de escritório", location: "Pompéia - São Paulo - SP",
    image: "/assets/projetos/questto no/d985f9_7e5b35f0646e4cad9c2881a99dc705f6~mv2.avif",
    details: "QUESTTONÓ - Pompéia - São Paulo SP\n\nObra: Implantação de Sede Administrativa\nPeríodo: Out/2017 a Abr/2018\n\nExecução de obra para a QuesttoNó, uma empresa conceituada e premiada que precisando de mais espaço, implantou uma sede conceitualmente moderna, com muitos espaços para criação, que é sua marca no mercado.\n\nA QuesttoNó contratou o escritório de arquitetura Studio Dlux, que além do mobiliário, desenvolveu espaços para trabalho e espaços para que seus colaboradores, clientes, parceiros e fornecedores possam se sentir a vontade, interagindo e confraternizando de forma dinâmica e harmônica, fazendo com que suas instalações se tornem referência, como podemos observar logo na entrada, com um hall de entrada espaçoso e um rooftop amplo e com área verde, que torna o lugar ainda mais interessante em uma área onde prevalecem prédios e residências.\n\nPela Marcoplan, foram executados serviços de instalação hidráulicas para novos banheiros e cozinha, instalações elétricas gerais, lógica e dados, divisórias, revestimentos, decks, serralheria/caixilharia, paisagismo e pinturas.",
  },
  {
    name: "SENAI Santo André",
    subtitle: "SENAI Santo André | SP",
    location: "Santo André - SP",
    image: "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.51.jpeg",
    details: "SENAI Santo André | SP\n\nA Marcoplan concluiu mais um importante projeto para o SENAI Santo André, assumindo a responsabilidade pela execução da obra e atendendo a rigorosos padrões de qualidade, acabamento e desempenho exigidos pelo cliente.\n\nO empreendimento exigiu atenção especial em cada etapa, com acompanhamento contínuo dos serviços e dos sistemas implantados, assegurando que todas as entregas estivessem em pleno funcionamento, com eficiência, segurança e conformidade com os padrões estabelecidos.\n\nMais do que executar a obra, a Marcoplan atuou com compromisso e excelência em todo o processo, garantindo uma entrega que proporciona confiança, qualidade e tranquilidade ao cliente.\n\nCada obra concluída representa o resultado de planejamento, dedicação e trabalho em equipe.\n\nGrupo Marcoplan\nConstruindo qualidade, eficiência e confiança em cada projeto.",
  },
  {
    name: "SESI Bauru",
    subtitle: "Arena Paulo Skaf",
    location: "Bauru - SP",
    image: "/assets/projetos/SESI Bauru/WhatsApp Image 2026-11-27 at 18.36.18.jpeg",
    details: "SESI Bauru Arena Paulo Skaf | Bauru – SP\n\nA Marcoplan foi responsável pela modernização dos camarotes e da área VIP do SESI Bauru Arena Paulo Skaf, desenvolvendo uma intervenção voltada à valorização dos ambientes, com foco em conforto, funcionalidade e qualidade dos acabamentos.\n\nO projeto contemplou a renovação dos espaços destinados ao público VIP, proporcionando ambientes mais modernos, aconchegantes e alinhados à proposta de excelência da estrutura.\n\nCada detalhe da execução foi pensado para transformar os ambientes, unindo estética, funcionalidade e qualidade construtiva, garantindo um resultado que valoriza a experiência dos usuários.\n\nMais do que modernizar espaços, entregamos ambientes que unem conforto, qualidade e excelência em cada detalhe.\n\nGrupo Marcoplan\nConstruindo qualidade, eficiência e confiança em cada projeto.",
  },
  {
    name: "SESI Leopoldina",
    subtitle: "REAB | Centro Avançado de Reabilitação",
    location: "Leopoldina - SP",
    image: "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.16.jpeg",
    details: "SESI Leopoldina – REAB | Centro Avançado de Reabilitação\n\nA Marcoplan foi responsável pela implantação completa da obra do SESI Leopoldina – REAB (Centro Avançado de Reabilitação), conduzindo todas as etapas do empreendimento, desde os serviços de demolição até a entrega final do mobiliário.\n\nO projeto contemplou a transformação dos espaços em um ambiente moderno, funcional e acolhedor, planejado para atender às necessidades dos pacientes e profissionais, proporcionando uma estrutura adequada às atividades de reabilitação.\n\nCom atuação integrada em todas as fases da execução, a Marcoplan coordenou os processos necessários para a implantação do empreendimento, assegurando planejamento, precisão e qualidade em cada etapa.\n\nGrupo Marcoplan\nConstruindo qualidade, eficiência e confiança em cada projeto.",
  },
  {
    name: "Comitê Paralímpico Brasileiro",
    subtitle: "Reformas e melhorias nas instalações",
    location: "São Paulo - SP",
    image: "/assets/projetos/Comite Paralimpico Brasileiro/WhatsApp-Image-2018-02-05-at-16.26.07.jpeg",
    details: "Comitê Paralímpico Brasileiro | São Paulo - SP\n\nParticipação em licitação para execução de reformas e melhorias nas instalações do Comitê Paralímpico Brasileiro.\n\nUm espaço de grande importância para o esporte nacional, que representa inclusão, superação e conquistas, motivo de orgulho para todos os brasileiros.\n\nMarcoplan Engenharia | Compromisso com a excelência em cada projeto.",
  },
  {
    name: "Roof Top | Algar Tech",
    subtitle: "Uberlândia - MG",
    location: "Uberlândia - MG",
    image: "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.19.jpeg",
    details: "Roof Top | Algar Tech - Uberlândia, MG\n\nUm ambiente externo projetado para proporcionar conforto, funcionalidade e integração com a natureza.\n\nServiços executados:\n• Deck em madeira\n• Pergolado em madeira\n• Mobiliário em pallets\n• Mobiliário e paisagismo com grama para o jardim\n• Fechamento vertical em bambu\n• Pintura e acabamento\n\nMais um projeto que une soluções construtivas, estética e aproveitamento inteligente dos espaços.\n\nMarcoplan Engenharia | Transformando espaços em ambientes que inspiram.",
  },
  {
    name: "Instituto Nutrapele", subtitle: "Implantação do Instituto", location: "Alto de Pinheiros - São Paulo - SP",
    image: "/assets/projetos/nutrapele/d985f9_5b66c9407c3f416abd57be05e9c1b9c5~mv2.avif",
    details: "INSTITUTO NUTRAPELE - Alto de Pinheiros, São Paulo SP\n\nObra: Implantação de Instituto de ensino de estética avançada\nPeríodo: Ago/2021 a Set/2021\n\nExecução de obra para o Instituto Nutrapele, uma empresa voltada ao ensino para profissionais de saúde na área de estética avançada. O instituto precisando de mais espaço para atender a demanda de novos cursos, e atender a expectativa de seus alunos, mudou-se para este novo espaço, bem mais amplo com uma grande recepção, espaço para eventos e convivência, 3 salas de aula teóricas e 2 salas para aulas práticas, que são o diferencial de seus cursos.\n\nNeste projeto, a Marcoplan Engenharia teve o privilégio de além da execução da obra, fazer o projeto conceitual de arquitetura e o gerenciamento dos serviços até a decoração e mobiliário.\n\nNeste processo foram executados serviços de instalações hidráulicas, instalações elétricas gerais, iluminação, divisórias, drywall, revestimentos, caixilharia, pintura e toda a decoração.",
  },
];

const clients = [
  ["SESC", "1sesc.jfif"], ["SESI", "1sesi.png"], ["SENAC", "1senac.png"], ["SENAI", "1senai.png"], ["JBS", "Logotipo_da_JBS_(2023).png"], ["Subsea 7", "8_SUBSEA7-1.png"], ["Questto Nó", "questtono-logo.png"], ["Buscapé", "Buscapé_Logo.png"], ["Instituto Nutrapele", "instituto_nutrapele_logo.jfif"], ["Arco Educação", "ARCO-EDU.png"], ["Iguatemi", "IGUATEMI_SAO_PAULO_removebg_preview_f930a74b8f.png"], ["McDonald's", "McDonalds-Logo.png"], ["PUC Campinas", "puc campinas.png"], ["Algar", "Logo_Algar-1.png"], ["Meu Doutor", "Meu-Doutor.png"], ["SAE Digital", "sae-digital.png"], ["Caixa", "marca-caixa.avif"], ["World Animal Protection", "World_Animal_Protection_logo.svg_.png"], ["Tatuapé", "alugue-on-shopping-tatuape.png"], ["Bozza", "bozza.png"], ["Bravo", "Bravo-Logo-sem-frase-2.png"], ["I-Tech", "i-tech.png"], ["Inova TS", "inova_ts_fundo-removebg-preview-1.png"], ["Pioneiro", "logo-nova-marca-Pioneiro2.png"], ["HTB", "791d31cc863fb88c5e74528936da4cd6.png"], ["Noc Un", "VHnPpdopcM1mvhuxzmWyj2h5H8.png"], ["RED House", "organizations_27713_original_logo_1754342859.png"], ["Pioneiro", "br-saobr-saobr-logo-l-39878.png"]
];

const teamPhotos = [
  "WhatsApp Image 2026-11-30 at 14.58.567.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.54.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.58.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.555.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.566.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.55.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.555235.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.5555.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.55555.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.56.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.56767.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.5676767.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.567676767.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.57.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.577.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.5777.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.57777.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.577777.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.588.jpeg",
  "WhatsApp Image 2026-11-30 at 14.58.5888.jpeg",
];

const partnerLogos = [
  ["Araujo Engenharia", "arte-logotipo-araujo.jpg"], ["Edo Rocha Arquiteturas", "logotipo-edo-rocha-arquiteturas.png"], ["Studio Dlux", "dlux_logo_vertical_RGB_positivo.png"], ["L12", "l12.png"], ["Dionisio Anderson", "dionisio anderson.jfif"]
];

function projectGallery(project: (typeof projects)[number]): string[] {
  const galleries: Record<string, string[]> = {
    "JBS": [project.image, "/assets/projetos/jbs/WhatsApp Image 2026-11-25 at 13.59.05.jpeg", "/assets/projetos/jbs/d985f9_4caf37f8d5f2433b9ae76bd0dbd017e2~mv2_d_3264_2448_s_4_2.avif", "/assets/projetos/jbs/WhatsApp Image 2026-11-25 at 13.59.05444.jpeg", "/assets/projetos/jbs/WhatsApp Image 2026-11-25 at 13.59.055.jpeg"],
    "Subsea 7": [project.image, "/assets/projetos/subsea 7/d985f9_a82b56c411134dc68a5c12caaa253e44~mv2_d_4032_3024_s_4_2.avif", "/assets/projetos/subsea 7/d985f9_87b78d8266234f6da4d30046349daff3~mv2_d_3024_4032_s_4_2.avif"],
    "Renaissance": [project.image, "/assets/projetos/renaissance/saobr-lounge-bar-2346-hor-clsc.avif", "/assets/projetos/renaissance/saobr-guestroom-8933-hor-clsc.avif"],
    "Shopping Praia de Belas": [project.image, "/assets/projetos/shopping praia bela/d985f9_98000e1585194cee9cd671fc65e65ba9~mv2.avif", "/assets/projetos/shopping praia bela/219_Praia_de_Belas_Infra_Fev2019.jpg"],
    "Questto Nó": [project.image, "/assets/projetos/questto no/d985f9_70bcf3ea8fbf41e9a9e106bedf7f3cbb~mv2.avif", "/assets/projetos/questto no/d985f9_b579aad283a747d0a0812379a7396ac2~mv2.avif"],
    "SENAI Santo André": [project.image, "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.52.jpeg", "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.511431.jpeg", "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.522.jpeg", "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.53.jpeg", "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.533.jpeg", "/assets/projetos/SENAI Santo Andre/WhatsApp Image 2026-11-27 at 18.22.5333.jpeg"],
    "SESI Bauru": [project.image, "/assets/projetos/SESI Bauru/32134142141.jpeg", "/assets/projetos/SESI Bauru/5154412512.jpeg", "/assets/projetos/SESI Bauru/WhatsApp Image 2026-11-27 at 18.36.19.jpeg"],
    "SESI Leopoldina": [project.image, "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.14.jpeg", "/assets/projetos/SESI Leopoldina/135125.jpeg", "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.15.jpeg", "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.155.jpeg", "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.1555.jpeg", "/assets/projetos/SESI Leopoldina/WhatsApp Image 2026-11-27 at 18.17.166.jpeg"],
    "Comitê Paralímpico Brasileiro": [project.image, "/assets/projetos/Comite Paralimpico Brasileiro/WhatsApp Image 2026-11-30 at 14.39.0643141.jpeg", "/assets/projetos/Comite Paralimpico Brasileiro/WhatsApp Image 2026-11-30 at 14.39.06.jpeg", "/assets/projetos/Comite Paralimpico Brasileiro/WhatsApp Image 2026-11-30 at 14.39.066.jpeg"],
    "Roof Top | Algar Tech": [project.image, "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 3141414.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.18.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.188.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.199.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.19999.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.199999.jpeg", "/assets/projetos/Roof Top Algar Tech/WhatsApp Image 2026-11-30 at 14.41.20.jpeg"],
    "Instituto Nutrapele": [project.image, "/assets/projetos/nutrapele/d985f9_3e7528a03816412e8d6121960f01ec4d~mv2.avif", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.24.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.244.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.2444.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.24444.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.25.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.255.jpeg", "/assets/projetos/nutrapele/WhatsApp Image 2026-11-30 at 14.35.2555.jpeg"],
  };
  return galleries[project.name] ?? [project.image];
}

function LogoCarousel({ title, items, folder }: { title: string; items: string[][]; folder: string }) {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) => track.current?.scrollBy({ left: direction * 260, behavior: "smooth" });
  return (
    <div className="logo-carousel">
      <div className="carousel-heading">
        <h3>{title}</h3>
        {title === "Clientes" && (
          <div>
            <button type="button" onClick={() => move(-1)} aria-label="Clientes anteriores">‹</button>
            <button type="button" onClick={() => move(1)} aria-label="Próximos clientes">›</button>
          </div>
        )}
      </div>
      <div className="logo-track" ref={track}>
        {items.map(([name, file]) => <div className="logo-slide" key={`${name}-${file}`} title={name}><img src={`/assets/${folder}/${encodeURI(file)}`} alt={name} /></div>)}
      </div>
    </div>
  );
}

export default function MarcoplanSections() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    setGalleryIndex(0);
    return () => { document.body.style.overflow = ""; };
  }, [selectedProject]);

  return <>
    <header className="site-header"><a className="header-logo" href="#inicio"><img src="/assets/marcoplan-logo.png" alt="Marcoplan Engenharia" /></a><nav className="nav" aria-label="Navegação principal"><a href="#inicio">Início</a><a href="#clientes-parceiros">Clientes e Parceiros</a><a href="#quem-somos">Quem Somos</a><a href="#servicos">Serviços</a><a href="#gerenciamento">Gerenciamento de Obras</a><a href="#projetos">Projetos</a><a href="#equipe-em-acao">Equipe em ação</a></nav><a className="header-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Fale pelo WhatsApp</a></header>
    <main>
      <section className="hero-scroll" id="inicio"><div className="hero"><div className="hero-media"><video ref={videoRef} className="hero-video" muted playsInline preload="metadata" poster="/assets/marcoplan-hero-placeholder.png" loop><source src="/assets/marcoplan-hero.mp4" type="video/mp4" /></video><div className="hero-placeholder" /></div><div className="hero-overlay" /><div className="hero-content"><img className="hero-logo" src="/assets/marcoplan-logo.png" alt="Marcoplan Engenharia" /><h1>Engenharia que constrói resultados.</h1><p>ENGENHARIA, PROJETOS, CONSTRUÇÃO, PLANEJAMENTO E GERENCIAMENTO</p></div><a className="scroll-indicator" href="#quem-somos"><span /></a></div></section>

      <section className="partners section" id="clientes-parceiros"><LogoCarousel title="Clientes" items={clients} folder="clientes" /><LogoCarousel title="Parceiros" items={partnerLogos} folder="parceiros" /></section>

      <section className="about section" id="quem-somos"><div className="section-heading"><span>Quem Somos</span><h2>Experiência que traz tranquilidade e segurança.</h2></div><div className="about-grid"><div className="about-image"><img src="/assets/quem-somos.png" alt="Átrio moderno com jardim tropical e lounge" /></div><div className="about-copy"><p>Fundada em 2006 como 4 Eng Obras, hoje a Marcoplan Engenharia Ltda dá continuidade a sua atuação no ramo de engenharia com foco na construção civil e ampla expertise em planejamento, gerenciamento e execução de obras comerciais, residenciais, industriais, escolares e varejo.</p><p>Em seus 15 anos de atividade, a Marcoplan adquiriu experiência que, somada a mais de 34 anos de atuação na área da construção civil de seu fundador, o Engenheiro Marcos Roberto da Costa, traz aos seus clientes tranquilidade e segurança para realização de seus projetos e obras.</p><p>Além da experiência, a Marcoplan Engenharia Ltda alavancou parcerias com grandes arquitetos, projetistas, decoradores e calculistas, que permitem uma assessoria ao cliente em todas as etapas da obra.</p><strong>A missão Marcoplan Engenharia: Fazer de cada cliente um novo parceiro</strong></div></div></section>

      <section className="leadership section" aria-label="Sócio-proprietário">
        <div className="leadership-profile">
          <div className="leadership-photo"><img src="/assets/marcos.jpeg" alt="Marcos Roberto da Costa" /></div>
          <h2>Marcos Roberto da Costa</h2>
          <p className="leadership-role">Sócio-proprietário | Marcoplan</p>
          <p className="leadership-summary">40 anos de experiência transformando desafios de engenharia em grandes realizações.</p>
        </div>
        <div className="leadership-metrics">
          <div><strong>40</strong><span>Anos de experiência</span></div>
          <div><strong>100 mil+</strong><span>m² corporativos implantados</span></div>
          <div><strong>50+</strong><span>Agências e instituições financeiras</span></div>
          <div><strong>Multissetorial</strong><span>Experiência em diferentes segmentos</span></div>
        </div>
      </section>

      <section className="leadership-story section">
        <h3>Experiência que constrói confiança. Gestão que entrega resultados.</h3>
        <p>Engenheiro Civil e sócio-proprietário da Marcoplan Engenharia Ltda., Marcos Roberto da Costa reúne 40 anos de experiência no setor da Construção Civil, com uma trajetória marcada pela atuação em projetos de médio e grande porte nos segmentos comercial, industrial, corporativo, residencial, educacional, hospitalar e de infraestrutura.</p>
        <p>Sua carreira teve início com a formação técnica em Edificações pelo Liceu de Artes e Ofícios de São Paulo, base que contribuiu para uma visão abrangente dos processos construtivos, desde a execução até o planejamento e gerenciamento de empreendimentos complexos.</p>
        <p>Ao longo de sua trajetória, consolidou experiência em gerenciamento e acompanhamento de obras, planejamento físico-financeiro, análise de empreendimentos e estudos de viabilidade técnica e financeira.</p>
        <p>Sua atuação é pautada pelo comprometimento, dinamismo, capacidade de liderança e relacionamento próximo com clientes, parceiros, fornecedores e equipes multidisciplinares.</p>

        <h4>Uma trajetória construída em grandes projetos</h4>
        <div className="leadership-projects">
          <article><h5>Shopping Centers e Centros Comerciais</h5><p>Expansão e implantação de empreendimentos como Praia de Belas (Grupo Iguatemi), Ribeirão Shopping (Multiplan), Shopping Metrô Tatuapé (AD Shopping) e Unique, em Açailândia (MA).</p></article>
          <article><h5>Ambientes Corporativos e Empresariais</h5><p>Mais de 100 mil m² de áreas corporativas implantadas, em projetos para empresas como JBS, Oracle, Solvay, H.Stern, PepsiCo, Bradesco, Unibanco, McDonald's, Banco Fator e Telefônica, entre outras.</p></article>
          <article><h5>Indústria e Infraestrutura</h5><p>Implantação de unidades fabris para empresas como JBS e Mangels, além de obras em rodovias e praças de pedágio, incluindo trechos da Rodovia dos Bandeirantes.</p></article>
          <article><h5>Varejo, Instituições Financeiras e Entretenimento</h5><p>Implantação e reforma de mais de 50 agências e instituições financeiras, além de projetos para marcas como Cinemark, Cine TAM, Playarte, Riachuelo, Louis Vuitton e Volkswagen.</p></article>
          <article><h5>Saúde e Educação</h5><p>Ampliações e intervenções em unidades hospitalares e de saúde, incluindo Hospital São Luiz e Fleury, além de reformas e adequações em instituições educacionais como SESI, SENAI, SENAC, Colégio Pioneiro, Red House e Arco Educação.</p></article>
          <article><h5>Residencial e Condomínios</h5><p>Experiência na construção de edifícios residenciais e comerciais de médio e alto padrão, residências de alto padrão e grandes reformas condominiais, envolvendo impermeabilização, pintura de fachadas e revitalizações completas.</p></article>
        </div>

        <h4>Gestão, técnica e relacionamento</h4>
        <p>Ao longo de sua carreira, também desenvolveu sólida experiência na gestão de contratos e no relacionamento com importantes escritórios de arquitetura, entre eles Edo Rocha, Athié Wohnrath, Dante Dellamanna, Königsberger Vannucchi e RAF.</p>
        <p>Mais recentemente, ampliou sua atuação em projetos de obras, reformas e retrofit para instituições como SESI, SENAI e SENAC, além de empreendimentos corporativos como a Torre Z.</p>
        <p className="leadership-conclusion"><strong>Na Marcoplan, essa experiência se traduz em uma gestão que integra conhecimento técnico, planejamento estratégico e excelência na execução, com foco em soluções eficientes e resultados consistentes para cada empreendimento.</strong></p>
      </section>

      <section className="services section" id="servicos"><div className="section-heading light"><span>Serviços</span><h2>Planejamento preciso. Execução responsável.</h2></div><div className="services-grid">{services.map(service => <article className="service-card" key={service.title}><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p></article>)}</div></section>

      <section className="management section" id="gerenciamento">
        <div className="section-heading"><span>Gerenciamento</span><h2>Gerenciamento de Obras</h2></div>
        <div className="management-video"><video src="/assets/projetos/marcoplan-projetos.mp4" controls autoPlay loop playsInline preload="metadata" aria-label="Vídeo de gerenciamento de obras da Marcoplan" /></div>
        <div className="management-copy">
          <h3>Sua obra exige mais do que execução. Exige estratégia, planejamento e gestão de excelência.</h3>
          <div className="management-text">
            <p>A Marcoplan Engenharia oferece soluções completas em gerenciamento de obras, atuando de forma estratégica em todas as etapas do empreendimento, desde o planejamento inicial até a entrega final.</p>
            <p>Com uma gestão integrada e acompanhamento técnico especializado, coordenamos prazos, custos, equipes, recursos e processos, garantindo maior controle operacional, eficiência na execução e qualidade nos resultados.</p>
            <p>Nossa atuação permite antecipar desafios, minimizar riscos, otimizar investimentos e assegurar que cada etapa esteja alinhada aos objetivos do projeto.</p>
            <p>Seja em empreendimentos comerciais, corporativos, industriais ou residenciais, a Marcoplan transforma complexidade em gestão, planejamento em eficiência e projetos em resultados.</p>
            <strong>Gerencie sua obra com quem entende de engenharia, planejamento e resultados.</strong>
          </div>
        </div>
      </section>

      <section className="projects section" id="projetos"><div className="section-heading"><span>Projetos</span><h2>Principais projetos</h2></div><div className="projects-video"><video src="/assets/projetos/marcoplan-principais-projetos.mp4" controls autoPlay loop playsInline preload="metadata" aria-label="Vídeo dos principais projetos da Marcoplan" /></div><div className="projects-grid">{projects.map(project => <button className="project-card" key={project.name} type="button" onClick={() => setSelectedProject(project)}><div className="project-image"><img src={project.image} alt={project.name} /></div><div className="project-caption"><p>{project.location}</p><h3>{project.name}</h3><span>{project.subtitle}</span></div></button>)}</div><a className="portfolio-link" href="https://www.marcoplanengenharia.com.br/_files/ugd/d985f9_cf917fe8c4ec4187a361cc9f09ba4cd6.pdf" target="_blank" rel="noopener noreferrer">Para mais projetos, acesse nosso portfólio</a></section>

      <section className="team section" id="equipe-em-acao">
        <div className="section-heading"><span>Equipe</span><h2>Equipe em ação</h2></div>
        <div className="team-gallery" aria-label="Fotos da equipe em ação">
          {teamPhotos.map((photo) => <img key={photo} src={`/assets/equipe-em-acao/${encodeURI(photo)}`} alt="Equipe Marcoplan em ação" />)}
        </div>
      </section>

    </main>

    {selectedProject && (() => { const gallery = projectGallery(selectedProject); const currentImage = gallery[galleryIndex]; return <div className="project-modal" role="dialog" aria-modal="true" aria-label={selectedProject.name} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null); }}><article><button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Fechar">×</button><div className="modal-image"><img src={currentImage} alt={`${selectedProject.name} - foto ${galleryIndex + 1}`} />{gallery.length > 1 && <><button className="gallery-arrow gallery-prev" type="button" onClick={() => setGalleryIndex((galleryIndex - 1 + gallery.length) % gallery.length)} aria-label="Foto anterior">‹</button><button className="gallery-arrow gallery-next" type="button" onClick={() => setGalleryIndex((galleryIndex + 1) % gallery.length)} aria-label="Próxima foto">›</button><div className="gallery-count">{galleryIndex + 1} / {gallery.length}</div></>}</div><div className="modal-copy"><span>{selectedProject.location}</span><h2>{selectedProject.name}</h2>{selectedProject.details.split("\n").map((line, index) => line ? <p key={index}>{line}</p> : <br key={index} />)}</div></article></div>; })()}

    <footer className="footer"><div className="footer-brand"><img src="/assets/marcoplan-logo.png" alt="Marcoplan Engenharia" /><p>Planejamento, gerenciamento e execução de obras.</p></div><div className="footer-contact"><span>Contato</span><a href="tel:+551126051953">+55 (11) 2605 1953</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">+55 (11) 98882-1243</a><p>Rua da Mooca, 4179 - Mooca<br />São Paulo - SP</p></div><div className="footer-social"><span>Redes sociais</span><a href="https://www.facebook.com/MarcoplanEngenhariaLtda/" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.linkedin.com/company/marcoplan-engenharia/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/marcoplanengenharia/" target="_blank" rel="noopener noreferrer">Instagram</a></div><div className="footer-bottom"><p>© 2024 por Marcoplan Engenharia</p></div></footer>
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3A12.92 12.92 0 0 0 5.1 22.2L3.3 29l7-1.84A12.98 12.98 0 1 0 16.04 3Zm0 23.61a10.5 10.5 0 0 1-5.36-1.47l-.38-.23-4.15 1.09 1.1-4.05-.25-.42A10.62 10.62 0 1 1 16.04 26.61Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.88-1.78-2.2-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.62 0 1.55 1.13 3.05 1.29 3.26.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" /></svg></a>
  </>;
}
