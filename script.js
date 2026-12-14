console.log("TecnoGestión JotaPe cargado correctamente");
// Referencia al botón de volver arriba
const backToTopBtn = document.getElementById("scroll-to-top");
const ipDialog = document.getElementById("ip-dialog");
document.getElementById("footer-link-ip").addEventListener("click", () => ipDialog.showModal());
document.getElementById("ip-close").addEventListener("click", () => ipDialog.close());
ipDialog.addEventListener("click", (event) => {
  if (event.target === ipDialog) ipDialog.close();
});
// Control del scroll unificado (Header + Botón)
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  // 1. Lógica del Header (Tus animaciones existentes)
  if (window.scrollY > 50) {
    header.style.background = "rgba(3, 8, 18, 0.9)";
    header.style.padding = window.innerWidth <= 600 ? "12px 16px" : "10px 80px";
  } else {
    header.style.background = "transparent";
    header.style.padding = window.innerWidth <= 600 ? "12px 16px" : "20px 80px";
  }
  // 2. Lógica del Botón Volver Arriba
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});
/* ===================================== */
/* MENÚ HAMBURGUESA */
/* ===================================== */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    mobileMenu.classList.toggle("open");
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
    });
  });
  document.addEventListener("pointerdown", (event) => {
    const clickDentroDelMenu = mobileMenu.contains(event.target);
    const clickEnBoton = menuToggle.contains(event.target);
    if (!clickDentroDelMenu && !clickEnBoton) {
      mobileMenu.classList.remove("open");
    }
  });
}
const translations = {
  es: {
    home: "Inicio",
    status: "Estado de reparación",
    services: "Servicios",
    software: "Software",
    about: "Sobre mí",
    contact: "Contacto",
    heroTagline: "TECNOLOGÍA QUE SIMPLIFICA TU TRABAJO",
    heroTitle: "Soluciones <span>tecnológicas</span> que impulsan tu negocio",
    heroDescription:
      "Soporte IT, redes, desarrollo de <span>software a medida</span> y automatización de procesos para particulares, profesionales y empresas.",
    btnMeeting: "Agendar reunión",
    btnRepair: "Consultar reparación",
    btnServices: "Ver servicios",
    otTagline: "CONSULTA ONLINE",
    otTitle: "¿Tu equipo está en reparación?",
    otDescription:
      "Consultá el estado de tu Orden de Trabajo en cualquier momento. Nuestro sistema te permite verificar avances, observaciones técnicas y el estado actual de la reparación.",
    otBenefit1: "Seguimiento online",
    otBenefit2: "Actualizaciones en tiempo real",
    otBenefit3: "Disponible las 24 horas",
    otNote:
      "Para ingresar deberás utilizar el DNI o CUIT informado al momento de registrar la reparación.",
    otButton: "Consultar estado de mi equipo",
    servicesTagline: "LO QUE HACEMOS",
    servicesTitle: "Soluciones a la medida de tus <span>necesidades</span>",
    serviceTitle1: "Soporte Técnico & IT",
    serviceDesc1:
      "Asistencia integral presencial y remota para particulares, empresas y profesionales. Mantenimiento preventivo, optimización de sistemas y resolución rápida de fallas críticas.",
    serviceTitle2: "Desarrollo a Medida",
    serviceDesc2:
      "Diseño y programación de software adaptado 100% a tus procesos. Automatización de tareas, gestión de datos en planillas inteligentes y optimización de flujos de trabajo.",
    serviceTitle3: "Redes y Conectividad",
    serviceDesc3:
      "Instalación, configuración y mantenimiento de redes comerciales y del hogar. Soluciones de conectividad estables, seguras y optimizadas para un alto rendimiento.",
    serviceTitle4: "Recuperación de Equipos",
    serviceDesc4:
      "No descartes tus equipos antiguos o lentos. Les damos una segunda vida instalando y configurando sistemas operativos Linux livianos, logrando fluidez, estabilidad y seguridad total.",
    serviceTitle5: "Automatización y Control",
    serviceDesc5:
      "Optimización de procesos mediante lógica programada y sistemas de control inteligentes. Soluciones concretas para mejorar la eficiencia y el rendimiento de tus equipos.",
    serviceTitle6: "Recuperación de Datos",
    serviceDesc6:
      "Protocolos de emergencia para el salvamento y extracción de información valiosa desde discos rígidos, SSD's o memorias dañadas. Tu tranquilidad es prioridad.",
    swTagline: `TecnoGestión JotaPe + <a href="https://ujautomatizaciones.com.ar" target="_blank" rel="noopener noreferrer">UJ Automatizaciones</a>`,
    swTitle: "Sistemas a medida y automatización de procesos<br><span>en Rafaela y la región</span>",
    swDesc: `<p class="sw-intro">Somos Juan Pablo y Ulises, un equipo local que trabaja de manera conjunta desde TecnoGestión JotaPe y UJ Automatizaciones. Acompañamos a comercios, consultorios, instituciones... todo tipo de empresas que necesiten ordenar información, reducir tareas manuales o mejorar el seguimiento de su trabajo. El trato es directo: conversamos con las personas responsables del área que usará cada solución y seguimos muy de cerca la puesta en marcha, la capacitación y los ajustes que surgen en el uso diario.</p><div class="sw-method"><h3>Nuestro método</h3><ol class="sw-method-list"><li><strong>Relevamiento:</strong> analizamos cómo trabaja su equipo y dónde se pierde tiempo.</li><li><strong>Diseño y desarrollo:</strong> construimos una solución adaptada a esos procesos, sin forzarlos a usar un sistema genérico.</li><li><strong>Implementación y soporte:</strong> ponemos en marcha el sistema, capacitamos al personal y damos seguimiento posterior.</li></ol></div><p class="sw-ai-note">Incorporamos inteligencia artificial solo cuando aporta una mejora concreta y medible.</p><div class="sw-contact"><strong>Hablemos de su proyecto</strong><a class="sw-contact-link whatsapp" href="https://wa.me/5493492664153?text=Hola%2C%20quiero%20conversar%20sobre%20un%20proyecto." data-whatsapp-link target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a><a class="sw-contact-link meeting" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0GheDChQ-KvepslWkY7w5EiXNtGLU957lTiqtzMfBZ4tQxPuvzPEIRSxZU7AQ4qORJe2WmrFwT?gv=true" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Agendar reunión</a></div>`,
    swAppsTitle: "Algunos de nuestros desarrollos",
    swEducationTitle: "Software para instituciones educativas",
    swBusinessTitle: "Software para empresas o comercios",
    appName1: "Sistema de Órdenes de Trabajo",
    appBadge1: "Talleres de reparación",
    appDesc1:
      "Órdenes de trabajo, seguimiento del taller y consulta de estado para clientes.",
    appBtn1a: "Panel Taller",
    appBtn1b: "Portal Cliente",
    appName2: "Control de Vencimientos",
    appBadge2: "Farmacias",
    appDesc2:
      "Control de vencimientos y alertas para evitar pérdidas en farmacias.",
    appBtn2: "Ver demo",
    appName3: "Cartelería Digital para Farmacias",
    appBadge3: "Farmacia Marconetti · Bella Italia",
    appDesc3:
      "Promociones programadas en pantalla con contenido de demostración.",
    appBtn3: "Ver DEMO",
    appName4: "S.I.M.E.\nSistema de Inscripción a Mesas de Examen",
    appBadge4: "Escuelas secundarias",
    appDesc4:
      "Inscripción a mesas de examen con gestión simple para cada escuela.",
    appBtn4: "Ver demo",
    appName5: "Si.R.A.\nSistema de Registro de Asistencia",
    appBadge5: "Instituciones educativas",
    appDesc5:
      "Registro de asistencia por curso e informes para la institución.",
    appBtn5: "Ver demo",
    appName6: "Si.G.D.\nSistema de Gestión Docente",
    appBadge6: "Docentes e instituciones educativas",
    appDesc6: "Cursos, grupos, horarios, asistencia y calificaciones con datos de prueba.",
    appBtn6: "Ver DEMO",
    feature1: "Años de<br>experiencia",
    feature2: "Atención personalizada",
    feature3Title: "Software",
    feature3: "Desarrollo a medida",
    feature4Title: "Redes",
    feature4: "Conectividad profesional",
    feature5Title: "Soporte",
    feature5: "Asistencia integral IT",
    aboutTagline: "SOBRE MÍ",
    aboutTitle: "+ de 20 años transformando tecnología en soluciones",
    aboutText1:
      "Soy Juan Pablo, Técnico Electrónico, Técnico en Informática de Gestión y Docente, con más de 20 años de trayectoria dedicados a la tecnología, la reparación de equipos informáticos y el desarrollo de soluciones para particulares, profesionales y empresas.",
    aboutText2:
      "A lo largo de mi carrera he trabajado en soporte técnico, infraestructura, redes, programación, automatización y control, participando en proyectos que combinan experiencia técnica, innovación y resolución práctica de problemas. Mi objetivo siempre ha sido transformar la tecnología en una herramienta útil, accesible y orientada a resultados.",
    aboutText3:
      "Actualmente combino mi actividad profesional con la docencia, compartiendo conocimientos mientras continúo desarrollando soluciones basadas en Inteligencia Artificial, Automatización de Procesos, Arduino y Software a Medida. Creo firmemente en la capacitación continua y en la mejora constante como pilares fundamentales para ofrecer servicios modernos, eficientes y adaptados a las necesidades reales de cada cliente.",
    aboutBadge1: "⚡ +20 años de experiencia",
    aboutBadge2: "⚙️ Automatización y Control",
    aboutBadge3: "💻 Desarrollo de Software",
    aboutBadge4: "🔧 Soporte Técnico IT",
    aboutBadge5: "📚 Docencia y Capacitación",
    contactTagline: "CONTACTO",
    contactTitle: "¿Necesitas ayuda con tecnología?",
    contactDescription:
      "Estoy disponible para ayudarte con soporte técnico, desarrollo de software, automatización de procesos, redes, conectividad y asesoramiento tecnológico. Elegí el medio de contacto que prefieras.",
    contactCardTitle1: "WhatsApp",
    contactCardDesc1: "Consulta rápida y personalizada",
    contactCardTitle2: "Agendar reunión",
    contactCardDesc2: "Elegí fecha y horario disponible",
    contactCardTitle3: "Email",
    contactCardTitle4: "Instagram",
    footerDescription:
      "Soluciones tecnológicas para personas, profesionales y empresas.",
    footerLinkHome: "Inicio",
    footerLinkServices: "Servicios",
    footerLinkSoftware: "Software",
    footerLinkAbout: "Sobre mí",
    footerLinkContact: "Contacto",
    footerLinkIP: "Acerca de…",
    footerCopy: "© 2026 TecnoGestión JotaPe · Rafaela · Santa Fe · Argentina",
    ipTitle: "Acerca de TecnoGestión JotaPe",
    ipClose: "Cerrar",
    ipText1: "El contenido original de este sitio y el software desarrollado por TecnoGestión JotaPe pertenecen a su titular, salvo que se indique expresamente otra titularidad.",
    ipText2: "Las marcas y recursos de terceros pertenecen a sus respectivos titulares. Las demostraciones son ilustrativas; las condiciones de uso de cada producto se acuerdan por separado.",
    footerSlogan: "+ de 20 años transformando tecnología en soluciones.",
  },
  en: {
    home: "Home",
    status: "Repair Status",
    services: "Services",
    software: "Software",
    about: "About Me",
    contact: "Contact",
    heroTagline: "TECHNOLOGY THAT SIMPLIFIES YOUR WORK",
    heroTitle: "Technology <span>solutions</span> that boost your business",
    heroDescription:
      "IT support, networks, <span>custom software</span> development and process automation for individuals, professionals and business.",
    btnMeeting: "Schedule meeting",
    btnRepair: "Repair Status",
    btnServices: "View services",
    otTagline: "ONLINE INQUIRY",
    otTitle: "Is your equipment under repair?",
    otDescription:
      "Check the status of your Work Order at any time. Our system allows you to verify progress, technical notes and the current repair status.",
    otBenefit1: "Online tracking",
    otBenefit2: "Real-time updates",
    otBenefit3: "Available 24 hours a day",
    otNote:
      "To access, you must use the ID provided when the repair was registered.",
    otButton: "Check my equipment status",
    servicesTagline: "WHAT WE DO",
    servicesTitle: "Solutions tailored to your <span>needs</span>",
    serviceTitle1: "Technical Support & IT",
    serviceDesc1:
      "Comprehensive on-site and remote assistance for individuals, business and professionals. Preventive maintenance, system optimization and rapid resolution of critical failures.",
    serviceTitle2: "Custom Development",
    serviceDesc2:
      "Design and development of software fully adapted to your processes. Task automation, intelligent data management and workflow optimization.",
    serviceTitle3: "Networks & Connectivity",
    serviceDesc3:
      "Installation, configuration and maintenance of home and business networks. Stable, secure and optimized connectivity solutions for maximum performance.",
    serviceTitle4: "Equipment Recovery",
    serviceDesc4:
      "Don't discard old or slow equipment. We give it a second life by installing lightweight Linux operating systems, achieving speed, stability and security.",
    serviceTitle5: "Automation & Control",
    serviceDesc5:
      "Process optimization through programmed logic and intelligent control systems. Practical solutions to improve efficiency and performance.",
    serviceTitle6: "Data Recovery",
    serviceDesc6:
      "Emergency procedures for recovering valuable information from hard drives, SSDs and damaged storage devices. Your peace of mind is our priority.",
    swTagline: `TecnoGestión JotaPe + <a href="https://ujautomatizaciones.com.ar" target="_blank" rel="noopener noreferrer">UJ Automatizaciones</a>`,
    swTitle: "Custom systems and process automation<br><span>in Rafaela and the region</span>",
    swDesc: `<p class="sw-intro">We are Juan Pablo and Ulises, a local team working together through TecnoGestión JotaPe and UJ Automatizaciones. We support shops, clinics, institutions, and businesses of all kinds that need to organize information, reduce manual tasks, or improve work tracking. We work directly with the people responsible for the area that will use each solution, and stay closely involved in its launch, staff training, and the adjustments that arise in daily use.</p><div class="sw-method"><h3>Our approach</h3><ol class="sw-method-list"><li><strong>Discovery:</strong> we look at how your team works and where time is being lost.</li><li><strong>Design and development:</strong> we build a solution around those workflows instead of forcing a generic system on your team.</li><li><strong>Implementation and support:</strong> we set up the system, train your staff and provide follow-up support.</li></ol></div><p class="sw-ai-note">We use artificial intelligence only when it provides a concrete, measurable improvement.</p><div class="sw-contact"><strong>Let’s talk about your project</strong><a class="sw-contact-link whatsapp" href="https://wa.me/5493492664153?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a><a class="sw-contact-link meeting" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0GheDChQ-KvepslWkY7w5EiXNtGLU957lTiqtzMfBZ4tQxPuvzPEIRSxZU7AQ4qORJe2WmrFwT?gv=true" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Schedule a meeting</a></div>`,
    swAppsTitle: "Some of our developments",
    swEducationTitle: "Software for educational institutions",
    swBusinessTitle: "Software for businesses and shops",
    appName1: "Work Order Management System",
    appBadge1: "Repair workshops",
    appDesc1:
      "Track work orders, workshop progress and repair status for customers.",
    appBtn1a: "Workshop Panel",
    appBtn1b: "Customer Portal",
    appName2: "Expiration Control",
    appBadge2: "Pharmacies",
    appDesc2:
      "Monitor expirations and get alerts to prevent losses in pharmacies.",
    appBtn2: "View Demo",
    appName3: "Digital Signage for Pharmacies",
    appBadge3: "Farmacia Marconetti · Bella Italia",
    appDesc3:
      "Schedule promotions on screens with fictional, temporary demo content.",
    appBtn3: "View DEMO",
    appName4: "E.R.S.\nExamination Registration System",
    appBadge4: "High Schools",
    appDesc4:
      "Simplify exam registration and management for each school.",
    appBtn4: "View Demo",
    appName5: "A.R.S.\nAttendance Recording System",
    appBadge5: "Educational institutions",
    appDesc5:
      "Record class attendance and prepare clear institutional reports.",
    appBtn5: "View Demo",
    appName6: "T.M.S.\nTeacher Management System",
    appBadge6: "Teachers and educational institutions",
    appDesc6: "Organize courses, groups, schedules, attendance and grades with demo data.",
    appBtn6: "View DEMO",
    feature1: "Years of<br>experience",
    feature2: "Personalized service",
    feature3Title: "Software",
    feature3: "Custom development",
    feature4Title: "Networks",
    feature4: "Professional connectivity",
    feature5Title: "Support",
    feature5: "Comprehensive IT support",
    aboutTagline: "ABOUT ME",
    aboutTitle: "20+ years transforming technology into solutions",
    aboutText1:
      "I am Juan Pablo, Electronics Technician, IT Management Technician and Teacher, with more than 20 years of experience dedicated to technology, computer repair and the development of solutions for individuals, professionals and business.",
    aboutText2:
      "Throughout my career I have worked in technical support, infrastructure, networking, programming, automation and control, participating in projects that combine technical expertise, innovation and practical problem solving. My goal has always been to transform technology into a useful, accessible and results-oriented tool.",
    aboutText3:
      "I currently combine my professional activity with teaching, sharing knowledge while continuing to develop solutions based on Artificial Intelligence, Process Automation, Arduino and Custom Software. I strongly believe in continuous learning and constant improvement as key pillars for delivering modern, efficient services adapted to real customer needs.",
    aboutBadge1: "⚡ 20+ years of experience",
    aboutBadge2: "⚙️ Automation & Control",
    aboutBadge3: "💻 Software Development",
    aboutBadge4: "🔧 IT Technical Support",
    aboutBadge5: "📚 Teaching & Training",
    contactTagline: "CONTACT",
    contactTitle: "Need help with technology?",
    contactDescription:
      "I'm available to help you with technical support, software development, process automation, networking, connectivity and technology consulting. Choose the most convenient contact method.",
    contactCardTitle1: "WhatsApp",
    contactCardDesc1: "Fast and personalized assistance",
    contactCardTitle2: "Schedule Meeting",
    contactCardDesc2: "Choose an available date and time",
    contactCardTitle3: "Email",
    contactCardTitle4: "Instagram",
    footerDescription:
      "Technology solutions for individuals, professionals and business.",
    footerLinkHome: "Home",
    footerLinkServices: "Services",
    footerLinkSoftware: "Software",
    footerLinkAbout: "About Me",
    footerLinkContact: "Contact",
    footerLinkIP: "About…",
    footerCopy: "© 2026 TecnoGestión JotaPe · Rafaela · Santa Fe · Argentina",
    ipTitle: "About TecnoGestión JotaPe",
    ipClose: "Close",
    ipText1: "The original content on this website and software developed by TecnoGestión JotaPe belong to their owner unless another ownership is expressly stated.",
    ipText2: "Third-party names, trademarks and resources belong to their respective owners. Demonstrations are illustrative; each product's terms of use are agreed separately.",
    footerSlogan: "20+ years transforming technology into solutions.",
  },
  pt: {
    home: "Início",
    status: "Status do Reparo",
    services: "Serviços",
    software: "Software",
    about: "Sobre Mim",
    contact: "Contato",
    heroTagline: "TECNOLOGIA QUE SIMPLIFICA SEU TRABALHO",
    heroTitle: "Soluções <span>tecnológicas</span> que impulsionam seu negócio",
    heroDescription:
      "Suporte de TI, redes, desenvolvimento de <span>software sob medida</span> e automação de processos para particulares, profissionais e empresas.",
    btnMeeting: "Agendar reunião",
    btnRepair: "Consultar reparo",
    btnServices: "Ver serviços",
    otTagline: "CONSULTA ONLINE",
    otTitle: "Seu equipamento está em reparo?",
    otDescription:
      "Consulte o status da sua Ordem de Serviço a qualquer momento. Nosso sistema permite verificar o andamento, observações técnicas e o status atual do reparo.",
    otBenefit1: "Acompanhamento online",
    otBenefit2: "Atualizações em tempo real",
    otBenefit3: "Disponível 24 horas por dia",
    otNote:
      "Para acessar, você deverá utilizar o documento informado no momento do registro do reparo.",
    otButton: "Consultar status do equipamento",
    servicesTagline: "O QUE FAZEMOS",
    servicesTitle: "Soluções sob medida para suas <span>necessidades</span>",
    serviceTitle1: "Suporte Técnico & TI",
    serviceDesc1:
      "Assistência completa presencial e remota a particulares, empresas e profissionais. Manutenção preventiva, otimização de sistemas e resolução rápida de avarias críticas.",
    serviceTitle2: "Desenvolvimento Sob Medida",
    serviceDesc2:
      "Projeto e desenvolvimento de software totalmente adaptado aos seus processos. Automação de tarefas, gestão inteligente de dados e otimização de fluxos de trabalho.",
    serviceTitle3: "Redes e Conectividade",
    serviceDesc3:
      "Instalação, configuração e manutenção de redes residenciais e empresariais. Soluções estáveis, seguras e otimizadas para alto desempenho.",
    serviceTitle4: "Recuperação de Equipamentos",
    serviceDesc4:
      "Não descarte equipamentos antigos ou lentos. Damos uma segunda vida instalando sistemas Linux leves, alcançando fluidez, estabilidade e segurança.",
    serviceTitle5: "Automação e Controle",
    serviceDesc5:
      "Otimização de processos através de lógica programada e sistemas inteligentes de controle. Soluções práticas para aumentar a eficiência e o desempenho.",
    serviceTitle6: "Recuperação de Dados",
    serviceDesc6:
      "Procedimentos de emergência para recuperar informações valiosas de HDs, SSDs e dispositivos danificados. Sua tranquilidade é nossa prioridade.",
    swTagline: `TecnoGestión JotaPe + <a href="https://ujautomatizaciones.com.ar" target="_blank" rel="noopener noreferrer">UJ Automatizaciones</a>`,
    swTitle: "Sistemas sob medida e automação de processos<br><span>em Rafaela e na região</span>",
    swDesc: `<p class="sw-intro">Somos Juan Pablo e Ulises, uma equipe local que trabalha em conjunto pela TecnoGestión JotaPe e pela UJ Automatizaciones. Acompanhamos comércios, consultórios, instituições e empresas de todos os tipos que precisam organizar informações, reduzir tarefas manuais ou melhorar o acompanhamento do trabalho. Trabalhamos diretamente com as pessoas responsáveis pela área que usará cada solução e acompanhamos de perto a implantação, a capacitação da equipe e os ajustes que surgem no uso diário.</p><div class="sw-method"><h3>Nosso método</h3><ol class="sw-method-list"><li><strong>Levantamento:</strong> analisamos como sua equipe trabalha e onde há perda de tempo.</li><li><strong>Projeto e desenvolvimento:</strong> criamos uma solução adaptada a esses processos, sem forçar o uso de um sistema genérico.</li><li><strong>Implementação e suporte:</strong> colocamos o sistema em funcionamento, capacitamos a equipe e fazemos o acompanhamento posterior.</li></ol></div><p class="sw-ai-note">Usamos inteligência artificial somente quando ela traz uma melhoria concreta e mensurável.</p><div class="sw-contact"><strong>Vamos conversar sobre seu projeto</strong><a class="sw-contact-link whatsapp" href="https://wa.me/5493492664153?text=Ol%C3%A1%2C%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a><a class="sw-contact-link meeting" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0GheDChQ-KvepslWkY7w5EiXNtGLU957lTiqtzMfBZ4tQxPuvzPEIRSxZU7AQ4qORJe2WmrFwT?gv=true" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> Agendar reunião</a></div>`,
    swAppsTitle: "Alguns dos nossos desenvolvimentos",
    swEducationTitle: "Software para instituições de ensino",
    swBusinessTitle: "Software para empresas ou comércios",
    appName1: "Sistema de Ordens de Serviço",
    appBadge1: "Oficinas de reparo",
    appDesc1:
      "Gerencie ordens de serviço, andamento da oficina e status para clientes.",
    appBtn1a: "Painel da Oficina",
    appBtn1b: "Portal do Cliente",
    appName2: "Controle de Validades",
    appBadge2: "Farmácias",
    appDesc2:
      "Acompanhe validades e receba alertas para evitar perdas nas farmácias.",
    appBtn2: "Ver demonstração",
    appName3: "Sinalização Digital para Farmácias",
    appBadge3: "Farmacia Marconetti · Bella Italia",
    appDesc3:
      "Programe promoções na tela com conteúdo demonstrativo e temporário.",
    appBtn3: "Ver DEMO",
    appName4: "S.I.P.E.\nSistema de Inscrição para Exames",
    appBadge4: "Escolas Secundárias",
    appDesc4:
      "Simplifique a inscrição em exames e a gestão para cada escola.",
    appBtn4: "Ver demonstração",
    appName5: "S.R.F.\nSistema de Registro de Frequência",
    appBadge5: "Instituições de ensino",
    appDesc5:
      "Registre presença por turma e gere relatórios para a instituição.",
    appBtn5: "Ver demonstração",
    appName6: "S.G.D.\nSistema de Gestão Docente",
    appBadge6: "Docentes e instituições de ensino",
    appDesc6: "Organize cursos, grupos, horários, presença e notas com dados de demonstração.",
    appBtn6: "Ver DEMO",
    feature1: "Anos de<br>experiência",
    feature2: "Atendimento personalizado",
    feature3Title: "Software",
    feature3: "Desenvolvimento sob medida",
    feature4Title: "Redes",
    feature4: "Conectividade profissional",
    feature5Title: "Suporte",
    feature5: "Assistência completa de TI",
    aboutTagline: "SOBRE MIM",
    aboutTitle: "Mais de 20 anos transformando tecnologia em soluções",
    aboutText1:
      "Sou Juan Pablo, Técnico em Eletrônica, Técnico em Informática de Gestão e Professor, com mais de 20 anos de experiência dedicados à tecnologia, reparação de equipamentos informáticos e desenvolvimento de soluções para pessoas, profissionais e empresas.",
    aboutText2:
      "Ao longo da minha carreira trabalhei com suporte técnico, infraestrutura, redes, programação, automação e controle, participando de projetos que combinam experiência técnica, inovação e resolução prática de problemas. Meu objetivo sempre foi transformar a tecnologia em uma ferramenta útil, acessível e orientada para resultados.",
    aboutText3:
      "Atualmente combino minha atividade profissional com a docência, compartilhando conhecimento enquanto continuo desenvolvendo soluções baseadas em Inteligência Artificial, Automação de Processos, Arduino e Software Sob Medida. Acredito firmemente na capacitação contínua e na melhoria constante como pilares fundamentais para oferecer serviços modernos, eficientes e adaptados às necessidades reais de cada cliente.",
    aboutBadge1: "⚡ Mais de 20 anos de experiência",
    aboutBadge2: "⚙️ Automação e Controle",
    aboutBadge3: "💻 Desenvolvimento de Software",
    aboutBadge4: "🔧 Suporte Técnico de TI",
    aboutBadge5: "📚 Ensino e Capacitação",
    contactTagline: "CONTATO",
    contactTitle: "Precisa de ajuda com tecnologia?",
    contactDescription:
      "Estou disponível para ajudar com suporte técnico, desenvolvimento de software, automação de processos, redes, conectividade e consultoria tecnológica. Escolha o meio de contato que preferir.",
    contactCardTitle1: "WhatsApp",
    contactCardDesc1: "Atendimento rápido e personalizado",
    contactCardTitle2: "Agendar reunião",
    contactCardDesc2: "Escolha uma data e horário disponíveis",
    contactCardTitle3: "Email",
    contactCardTitle4: "Instagram",
    footerDescription:
      "Soluções tecnológicas para pessoas, profissionais e empresas.",
    footerLinkHome: "Início",
    footerLinkServices: "Serviços",
    footerLinkSoftware: "Software",
    footerLinkAbout: "Sobre Mim",
    footerLinkContact: "Contato",
    footerLinkIP: "Sobre…",
    footerCopy: "© 2026 TecnoGestión JotaPe · Rafaela · Santa Fe · Argentina",
    ipTitle: "Sobre a TecnoGestión JotaPe",
    ipClose: "Fechar",
    ipText1: "O conteúdo original deste site e o software desenvolvido pela TecnoGestión JotaPe pertencem ao seu titular, salvo indicação expressa de outra titularidade.",
    ipText2: "Nomes, marcas e recursos de terceiros pertencem aos respectivos titulares. As demonstrações são ilustrativas; as condições de uso de cada produto são acordadas separadamente.",
    footerSlogan: "Mais de 20 anos transformando tecnologia em soluções.",
  },
};

// Copy actualizado con foco en claridad, atención local y casos reales.
Object.assign(translations.es, {
  heroTagline: "SOPORTE TÉCNICO · SOFTWARE · AUTOMATIZACIÓN EN RAFAELA",
  heroTitle: "Tecnología para <span>resolver problemas reales</span>",
  heroDescription: "Reparación y puesta a punto de computadoras para hogares y comercios. Software y automatización para que tu organización trabaje mejor.",
  btnMeeting: "Contame qué necesitás",
  btnRepair: "Ya dejé mi equipo: ver estado",
  btnServices: "Elegir qué necesito",
  otNote: "El acceso real usa el DNI o CUIT informado al registrar la reparación. Para probar el recorrido, usá la demo con datos ficticios.",
  serviceTitle1: "Reparación y soporte para tu computadora",
  serviceDesc1: "Diagnóstico, reparación y mantenimiento de PC y notebooks. Te explico qué encontré y cuáles son las opciones antes de avanzar.",
  serviceTitle2: "Software a medida para tu trabajo",
  serviceDesc2: "Sistemas y automatizaciones para organizar información, reducir tareas repetidas y seguir mejor el trabajo de tu equipo.",
  serviceTitle3: "Redes y conectividad",
  serviceDesc3: "Instalación y puesta a punto de redes para hogares y comercios, con ayuda para resolver problemas de conexión y cobertura.",
  serviceTitle4: "Dale otra oportunidad a tu PC con Linux",
  serviceDesc4: "Si tu computadora está lenta, revisamos si Linux puede ser una buena alternativa. Es un sistema gratuito para navegar, estudiar y trabajar; antes comprobamos tus programas y te explicamos las diferencias con Windows.",
  serviceTitle5: "Automatización y control de equipos",
  serviceDesc5: "Diseño y ajuste de soluciones electrónicas y automatismos para tareas concretas. Del problema al prototipo, con una explicación clara de lo que hace cada parte.",
  serviceTitle6: "Recuperación de datos",
  serviceDesc6: "Evaluamos discos y dispositivos con fallas para determinar si es posible recuperar archivos. Revisamos cada caso antes de prometer un resultado.",
  appName2: "Control de Vencimientos",
  appBadge2: "Farmacia Marconetti · Vila",
  appDesc2: "Un registro consultable para cargar, buscar y revisar las fechas de vencimiento de los medicamentos.",
  appBtn2: "Probar demo",
  appName3: "Cartelería digital para farmacias",
  appDesc3: "Promociones programadas en pantalla y administración desde celular o computadora.",
  feature2: "Atención en Rafaela y zona",
  feature2Title: "Rafaela y zona",
  feature3Title: "Trato directo",
  feature3: "Hablás con quien resuelve",
  aboutTitle: "Tecnología útil, con atención directa",
  aboutText1: "Soy Juan Pablo, Técnico Electrónico, Técnico en Informática de Gestión y docente. Hace más de 20 años trabajo con tecnología: desde reparar una computadora hasta crear sistemas que simplifican tareas en comercios e instituciones.",
  aboutText2: "Mi forma de trabajar es directa: primero escucho qué problema hay, después explico las opciones y recién entonces definimos una solución. Me interesa que la tecnología sea útil y que quien la usa entienda cómo le ayuda.",
  aboutText3: "Hoy esa mirada se refleja en proyectos concretos: turnos y torneos para Boulevard Pádel, control de vencimientos para una farmacia y cartelería digital para otra. También sigo dando clases y aprendiendo para resolver nuevos desafíos.",
  aboutBadge1: "⚡ +20 años de experiencia",
  contactTitle: "¿Qué te gustaría resolver?",
  contactDescription: "Contame qué necesita tu computadora, comercio o institución. Te respondo personalmente y vemos juntos cuál es el próximo paso.",
  footerDescription: "Soporte técnico en Rafaela y soluciones de software para negocios e instituciones.",
  footerLinkPrivacy: "Privacidad",
  footerSlogan: "Atención directa en Rafaela · Soluciones para problemas reales",
});
Object.assign(translations.en, {
  heroTagline: "IT SUPPORT · SOFTWARE · AUTOMATION IN RAFAELA, ARGENTINA",
  heroTitle: "Technology that <span>solves real problems</span>",
  heroDescription: "Computer repair and tune-ups for homes and shops. Custom software and automation to help organizations work better.",
  btnMeeting: "Tell me what you need",
  btnRepair: "I left my device: check status",
  btnServices: "Choose what you need",
  otNote: "The live portal uses the ID provided when the repair was registered. Try the demo with fictional data to preview the process.",
  serviceTitle1: "Computer repair and IT support",
  serviceDesc1: "Diagnosis, repair and maintenance for PCs and laptops. I explain what I find and the available options before moving ahead.",
  serviceTitle2: "Custom software for your work",
  serviceDesc2: "Systems and automations to organize information, reduce repetitive tasks and keep track of your team's work.",
  serviceTitle3: "Networks and connectivity",
  serviceDesc3: "Network setup and maintenance for homes and shops, with help to solve connection and coverage issues.",
  serviceTitle4: "Give your slow PC another chance with Linux",
  serviceDesc4: "If your computer is slow, we can check whether Linux is a good fit. It is a free operating system for browsing, studying and everyday work. We first check your apps and explain how it differs from Windows.",
  serviceTitle5: "Equipment automation and control",
  serviceDesc5: "Design and tuning of electronic solutions and automation for specific tasks, from the problem to a working prototype.",
  serviceTitle6: "Data recovery assessment",
  serviceDesc6: "We assess faulty drives and devices to determine whether files can be recovered. Each case is reviewed before promising an outcome.",
  appBadge2: "Farmacia Marconetti · Vila",
  appDesc2: "A searchable register to enter, find and review medicine expiration dates.",
  appBtn2: "Try demo",
  appDesc3: "Schedule promotions on a screen and manage them from a phone or computer.",
  feature2: "Rafaela and nearby areas",
  feature2Title: "Rafaela and nearby areas",
  feature3Title: "Direct support",
  feature3: "Talk to the person solving it",
  aboutTitle: "Useful technology, with direct support",
  aboutText1: "I am Juan Pablo, an Electronics Technician, IT Management Technician and teacher. For more than 20 years, I have worked with technology, from computer repair to systems that simplify daily tasks for businesses and institutions.",
  aboutText2: "My approach is direct: I first listen to the problem, explain the options, and then we decide on a solution. Technology should be useful, and the people using it should understand how it helps them.",
  aboutText3: "That approach is reflected in real projects: online booking and tournaments for Boulevard Pádel, expiration tracking for one pharmacy, and digital signage for another. I also teach and keep learning to take on new challenges.",
  aboutBadge1: "⚡ 20+ years of experience",
  contactTitle: "What would you like to solve?",
  contactDescription: "Tell me what your computer, business or institution needs. I will reply personally and we can decide on the next step together.",
  footerDescription: "IT support in Rafaela and software solutions for businesses and institutions.",
  footerLinkPrivacy: "Privacy",
  footerSlogan: "Direct support in Rafaela · Solutions for real problems",
});
Object.assign(translations.pt, {
  heroTagline: "SUPORTE TÉCNICO · SOFTWARE · AUTOMAÇÃO EM RAFAELA, ARGENTINA",
  heroTitle: "Tecnologia para <span>resolver problemas reais</span>",
  heroDescription: "Reparação e manutenção de computadores para casas e comércios. Software e automação para ajudar sua organização a trabalhar melhor.",
  btnMeeting: "Conte o que você precisa",
  btnRepair: "Deixei meu equipamento: consultar",
  btnServices: "Escolher o que preciso",
  otNote: "O portal real usa o documento informado ao registrar o reparo. Para conhecer o processo, use a demonstração com dados fictícios.",
  serviceTitle1: "Reparação e suporte para seu computador",
  serviceDesc1: "Diagnóstico, reparação e manutenção de PCs e notebooks. Explico o problema e as opções antes de avançar.",
  serviceTitle2: "Software sob medida para seu trabalho",
  serviceDesc2: "Sistemas e automações para organizar informações, reduzir tarefas repetitivas e acompanhar melhor o trabalho da equipe.",
  serviceTitle3: "Redes e conectividade",
  serviceDesc3: "Instalação e manutenção de redes para casas e comércios, com ajuda para resolver falhas de conexão e cobertura.",
  serviceTitle4: "Dê outra chance ao seu PC com Linux",
  serviceDesc4: "Se o computador está lento, verificamos se o Linux pode ser uma boa alternativa. É um sistema gratuito para navegar, estudar e trabalhar; antes conferimos seus programas e explicamos as diferenças em relação ao Windows.",
  serviceTitle5: "Automação e controle de equipamentos",
  serviceDesc5: "Projeto e ajuste de soluções eletrônicas e automatismos para tarefas específicas, do problema ao protótipo.",
  serviceTitle6: "Avaliação para recuperação de dados",
  serviceDesc6: "Avaliamos discos e dispositivos com falhas para determinar se é possível recuperar arquivos. Cada caso é analisado antes de prometer um resultado.",
  appBadge2: "Farmacia Marconetti · Vila",
  appDesc2: "Um registro pesquisável para cadastrar, localizar e consultar as datas de validade dos medicamentos.",
  appBtn2: "Testar demonstração",
  appDesc3: "Promoções programadas na tela, com administração pelo celular ou computador.",
  feature2: "Rafaela e região",
  feature2Title: "Rafaela e região",
  feature3Title: "Atendimento direto",
  feature3: "Você fala com quem resolve",
  aboutTitle: "Tecnologia útil, com atendimento direto",
  aboutText1: "Sou Juan Pablo, Técnico em Eletrônica, Técnico em Informática de Gestão e professor. Há mais de 20 anos trabalho com tecnologia: da reparação de computadores a sistemas que simplificam tarefas em comércios e instituições.",
  aboutText2: "Meu jeito de trabalhar é direto: primeiro escuto o problema, depois explico as opções e então definimos uma solução. A tecnologia deve ser útil e quem a usa precisa entender como ela ajuda.",
  aboutText3: "Essa forma de trabalhar aparece em projetos reais: reservas e torneios para Boulevard Pádel, controle de vencimentos para uma farmácia e carteleria digital para outra. Também dou aulas e sigo aprendendo para resolver novos desafios.",
  aboutBadge1: "⚡ Mais de 20 anos de experiência",
  contactTitle: "O que você gostaria de resolver?",
  contactDescription: "Conte o que seu computador, comércio ou instituição precisa. Responderei pessoalmente e veremos juntos o próximo passo.",
  footerDescription: "Suporte técnico em Rafaela e soluções de software para empresas e instituições.",
  footerLinkPrivacy: "Privacidade",
  footerSlogan: "Atendimento direto em Rafaela · Soluções para problemas reais",
});

const addedCopy = {
  es: {
    pathwaysKicker:"DOS FORMAS DE AYUDARTE", pathwaysTitle:"¿Qué necesitás resolver?",
    pathSupportAudience:"Para tu casa o comercio", pathSupportTitle:"Tu computadora necesita una puesta a punto", pathSupportText:"Reparación, mantenimiento y una explicación clara de qué le pasa y qué conviene hacer.", pathSupportLink:"Conocer soporte técnico",
    pathSoftwareAudience:"Para tu negocio o institución", pathSoftwareTitle:"Hay tareas que podrían llevarte menos tiempo", pathSoftwareText:"Software y automatizaciones pensados alrededor de tu forma de trabajar.", pathSoftwareLink:"Ver soluciones y casos",
    benefit1:"Te explico en lenguaje claro", benefit2:"Evaluamos antes de cambiar o comprar", benefit3:"Soluciones con acompañamiento",
    linuxKicker:"¿NUNCA USASTE LINUX?", linuxTitle:"No hace falta saber de tecnología para empezar", linuxText:"Linux es otro sistema operativo, como Windows: permite usar la computadora para tareas habituales con programas gratuitos. No todos los programas de Windows funcionan igual; por eso primero revisamos qué usás y si tu equipo es compatible.", linuxCta:"Consultar por mi PC", linuxMore:"Cómo funciona",
    otDemoButton:"Probar demo con datos ficticios", casesKicker:"PROYECTOS EN FUNCIONAMIENTO", casesTitle:"Tecnología aplicada a negocios reales", casesIntro:"Cada solución parte de una necesidad concreta. Estos proyectos muestran cómo la tecnología puede ordenar el trabajo cotidiano.",
    caseLabel1:"PÁDEL · RAFAELA", caseTitle1:"Boulevard Pádel", caseDesc1:"Un solo sitio reúne la información del club, las reservas de cancha online y la gestión pública de torneos.", caseLink1:"Conocer el sitio",
    caseLabel2:"FARMACIA · VILA", caseTitle2:"Farmacia Marconetti · Vila", caseDesc2:"Un registro consultable para cargar, buscar y revisar las fechas de vencimiento de los medicamentos.", caseLink2:"Probar demo con datos ficticios",
    caseLabel3:"CARTELERÍA DIGITAL · BELLA ITALIA", caseTitle3:"Promociones visibles en el local", caseDesc3:"Farmacia Marconetti difunde sus productos en pantalla con promociones programadas y administración desde celular o computadora.", caseLink3:"Ver demo de cartelería",
    faqKicker:"ANTES DE EMPEZAR", faqTitle:"Preguntas frecuentes", faqQ1:"¿Cómo empezamos?", faqA1:"Me escribís por WhatsApp y me contás qué necesitás. Revisamos el problema, coordinamos el próximo paso y te explico las opciones.", faqQ2:"¿Me avisás el presupuesto antes de avanzar?", faqA2:"Sí. Primero revisamos el caso y conversamos el diagnóstico y el presupuesto antes de realizar el trabajo.", faqQ3:"¿Linux es adecuado para cualquier computadora?", faqA3:"No siempre. Revisamos el equipo y los programas que usás; después te digo si Linux es una alternativa conveniente y qué cambios implica.", faqQ4:"¿Las demos tienen datos reales?", faqA4:"No. Las demostraciones usan información ficticia y no están conectadas a datos de clientes ni a las bases de los sistemas reales.",
  },
  en: {
    pathwaysKicker:"TWO WAYS WE CAN HELP", pathwaysTitle:"What would you like to solve?",
    pathSupportAudience:"For your home or shop", pathSupportTitle:"Your computer needs a tune-up", pathSupportText:"Repair, maintenance and a clear explanation of the problem and your options.", pathSupportLink:"Explore IT support",
    pathSoftwareAudience:"For your business or institution", pathSoftwareTitle:"Some tasks could take less time", pathSoftwareText:"Software and automations shaped around the way you work.", pathSoftwareLink:"Explore solutions and projects",
    benefit1:"Clear, plain-language advice", benefit2:"We assess before replacing or buying", benefit3:"Support throughout the process",
    linuxKicker:"NEW TO LINUX?", linuxTitle:"You don't need to be a tech expert to start", linuxText:"Linux is another operating system, like Windows. It runs everyday tasks with free software. Some Windows apps work differently or are unavailable, so we first check what you use and whether your computer is compatible.", linuxCta:"Ask about my PC", linuxMore:"How it works",
    otDemoButton:"Try the demo with fictional data", casesKicker:"PROJECTS IN USE", casesTitle:"Technology at work in real businesses", casesIntro:"Every solution starts with a specific need. These projects show how technology can make everyday work easier to manage.",
    caseLabel1:"PADEL · RAFAELA", caseTitle1:"Boulevard Pádel", caseDesc1:"One website brings together club information, online court bookings and public tournament management.", caseLink1:"Visit the website",
    caseLabel2:"PHARMACY · VILA", caseTitle2:"Farmacia Marconetti · Vila", caseDesc2:"A searchable register to enter, find and review medicine expiration dates.", caseLink2:"Try demo with fictional data",
    caseLabel3:"DIGITAL SIGNAGE · BELLA ITALIA", caseTitle3:"Promotions on the shop screen", caseDesc3:"Farmacia Marconetti displays products and scheduled promotions, managed from a phone or computer.", caseLink3:"View signage demo",
    faqKicker:"BEFORE WE START", faqTitle:"Frequently asked questions", faqQ1:"How do we get started?", faqA1:"Send me a WhatsApp message and tell me what you need. We review the issue, agree on the next step and go through your options.", faqQ2:"Will you share the quote before starting?", faqA2:"Yes. We review the case and discuss the diagnosis and quote before doing the work.", faqQ3:"Is Linux right for every computer?", faqA3:"Not always. We check your computer and the apps you use, then explain whether Linux is a good option and what would change.", faqQ4:"Do the demos use real data?", faqA4:"No. They use fictional information and are not connected to customer data or the databases of live systems.",
  },
  pt: {
    pathwaysKicker:"DUAS FORMAS DE AJUDAR", pathwaysTitle:"O que você precisa resolver?",
    pathSupportAudience:"Para sua casa ou comércio", pathSupportTitle:"Seu computador precisa de manutenção", pathSupportText:"Reparação, manutenção e uma explicação clara do problema e das opções.", pathSupportLink:"Conhecer o suporte técnico",
    pathSoftwareAudience:"Para sua empresa ou instituição", pathSoftwareTitle:"Algumas tarefas podem levar menos tempo", pathSoftwareText:"Software e automações pensados para o seu jeito de trabalhar.", pathSoftwareLink:"Ver soluções e projetos",
    benefit1:"Explicação em linguagem clara", benefit2:"Avaliamos antes de trocar ou comprar", benefit3:"Acompanhamento durante o processo",
    linuxKicker:"NUNCA USOU LINUX?", linuxTitle:"Você não precisa entender de tecnologia para começar", linuxText:"Linux é outro sistema operacional, como o Windows. Ele permite realizar tarefas do dia a dia com programas gratuitos. Alguns programas do Windows funcionam de outra forma ou não estão disponíveis; primeiro verificamos o que você usa e a compatibilidade do computador.", linuxCta:"Consultar sobre meu PC", linuxMore:"Como funciona",
    otDemoButton:"Testar demo com dados fictícios", casesKicker:"PROJETOS EM FUNCIONAMENTO", casesTitle:"Tecnologia aplicada a negócios reais", casesIntro:"Cada solução começa com uma necessidade concreta. Estes projetos mostram como a tecnologia pode organizar o trabalho cotidiano.",
    caseLabel1:"PÁDEL · RAFAELA", caseTitle1:"Boulevard Pádel", caseDesc1:"Um único site reúne informações do clube, reservas online de quadra e gestão pública de torneios.", caseLink1:"Conhecer o site",
    caseLabel2:"FARMÁCIA · VILA", caseTitle2:"Farmacia Marconetti · Vila", caseDesc2:"Um registro consultável para cadastrar, localizar e consultar as datas de validade dos medicamentos.", caseLink2:"Testar demo com dados fictícios",
    caseLabel3:"CARTELARIA DIGITAL · BELLA ITALIA", caseTitle3:"Promoções visíveis na farmácia", caseDesc3:"A Farmacia Marconetti divulga produtos em tela com promoções programadas e administração pelo celular ou computador.", caseLink3:"Ver demo da carteleria",
    faqKicker:"ANTES DE COMEÇAR", faqTitle:"Perguntas frequentes", faqQ1:"Como começamos?", faqA1:"Envie uma mensagem pelo WhatsApp e conte do que precisa. Avaliamos o problema, combinamos o próximo passo e explico as opções.", faqQ2:"Você informa o orçamento antes de começar?", faqA2:"Sim. Primeiro avaliamos o caso e conversamos sobre o diagnóstico e o orçamento antes de realizar o serviço.", faqQ3:"Linux é adequado para qualquer computador?", faqA3:"Nem sempre. Verificamos o equipamento e os programas que você usa; depois explico se o Linux é uma boa alternativa e o que mudaria.", faqQ4:"As demonstrações usam dados reais?", faqA4:"Não. Elas usam informações fictícias e não estão conectadas a dados de clientes nem às bases dos sistemas reais.",
  }
};

function applyAddedCopy(lang) {
  const ids = {
    "pathways-kicker":"pathwaysKicker", "pathways-title":"pathwaysTitle",
    "path-support-audience":"pathSupportAudience", "path-support-title":"pathSupportTitle", "path-support-text":"pathSupportText", "path-support-link":"pathSupportLink",
    "path-software-audience":"pathSoftwareAudience", "path-software-title":"pathSoftwareTitle", "path-software-text":"pathSoftwareText", "path-software-link":"pathSoftwareLink",
    "benefit-1":"benefit1", "benefit-2":"benefit2", "benefit-3":"benefit3",
    "linux-kicker":"linuxKicker", "linux-title":"linuxTitle", "linux-text":"linuxText", "linux-cta":"linuxCta", "linux-more":"linuxMore",
    "ot-demo-button":"otDemoButton", "cases-kicker":"casesKicker", "cases-title":"casesTitle", "cases-intro":"casesIntro",
    "case-label-1":"caseLabel1", "case-title-1":"caseTitle1", "case-desc-1":"caseDesc1", "case-link-1":"caseLink1",
    "case-label-2":"caseLabel2", "case-title-2":"caseTitle2", "case-desc-2":"caseDesc2", "case-link-2":"caseLink2",
    "case-label-3":"caseLabel3", "case-title-3":"caseTitle3", "case-desc-3":"caseDesc3", "case-link-3":"caseLink3",
    "faq-kicker":"faqKicker", "faq-title":"faqTitle", "faq-q1":"faqQ1", "faq-a1":"faqA1", "faq-q2":"faqQ2", "faq-a2":"faqA2", "faq-q3":"faqQ3", "faq-a3":"faqA3", "faq-q4":"faqQ4", "faq-a4":"faqA4",
    "footer-link-privacy":"footerLinkPrivacy"
  };
  Object.entries(ids).forEach(([id, key]) => {
    const target = document.getElementById(id);
    if (!target) return;
    const value = (addedCopy[lang] || addedCopy.es)[key] || translations[lang][key];
    if (value) target.textContent = value;
  });
}

function setLanguage(lang) {
  lang = translations[lang] ? lang : "es";
  document.getElementById("nav-home").textContent = translations[lang].home;
  document.getElementById("nav-status").textContent = translations[lang].status;
  document.getElementById("nav-services").textContent =
    translations[lang].services;
  document.getElementById("nav-software").textContent =
    translations[lang].software;
  document.getElementById("nav-about").textContent = translations[lang].about;
  document.getElementById("nav-contact").textContent =
    translations[lang].contact;
  document.getElementById("m-nav-home").textContent = translations[lang].home;
  document.getElementById("m-nav-status").textContent =
    translations[lang].status;
  document.getElementById("m-nav-services").textContent =
    translations[lang].services;
  document.getElementById("m-nav-software").textContent =
    translations[lang].software;
  document.getElementById("m-nav-about").textContent = translations[lang].about;
  document.getElementById("m-nav-contact").textContent =
    translations[lang].contact;
  document.getElementById("hero-tagline").textContent =
    translations[lang].heroTagline;
  document.getElementById("hero-title").innerHTML =
    translations[lang].heroTitle;
  document.getElementById("hero-description").innerHTML =
    translations[lang].heroDescription;
  document.getElementById("btn-meeting").textContent =
    translations[lang].btnMeeting;
  document.getElementById("btn-repair").textContent =
    translations[lang].btnRepair;
  document.getElementById("btn-services").textContent =
    translations[lang].btnServices;

  document.getElementById("ot-tagline").textContent =
    translations[lang].otTagline;
  document.getElementById("ot-title").textContent = translations[lang].otTitle;
  document.getElementById("ot-description").textContent =
    translations[lang].otDescription;
  document.getElementById("ot-benefit-1").textContent =
    translations[lang].otBenefit1;
  document.getElementById("ot-benefit-2").textContent =
    translations[lang].otBenefit2;
  document.getElementById("ot-benefit-3").textContent =
    translations[lang].otBenefit3;
  document.getElementById("ot-note").textContent = translations[lang].otNote;
  document.getElementById("ot-button").textContent =
    translations[lang].otButton;
  document.getElementById("services-tagline").textContent =
    translations[lang].servicesTagline;
  document.getElementById("services-title").innerHTML =
    translations[lang].servicesTitle;
  document.getElementById("service-title-1").textContent =
    translations[lang].serviceTitle1;
  document.getElementById("service-desc-1").textContent =
    translations[lang].serviceDesc1;
  document.getElementById("service-title-2").textContent =
    translations[lang].serviceTitle2;
  document.getElementById("service-desc-2").textContent =
    translations[lang].serviceDesc2;
  document.getElementById("service-title-3").textContent =
    translations[lang].serviceTitle3;
  document.getElementById("service-desc-3").textContent =
    translations[lang].serviceDesc3;
  document.getElementById("service-title-4").textContent =
    translations[lang].serviceTitle4;
  document.getElementById("service-desc-4").textContent =
    translations[lang].serviceDesc4;
  document.getElementById("service-title-5").textContent =
    translations[lang].serviceTitle5;
  document.getElementById("service-desc-5").textContent =
    translations[lang].serviceDesc5;
  document.getElementById("service-title-6").textContent =
    translations[lang].serviceTitle6;
  document.getElementById("service-desc-6").textContent =
    translations[lang].serviceDesc6;
  document.getElementById("sw-tagline").innerHTML =
    translations[lang].swTagline;
  document.getElementById("sw-title").innerHTML = translations[lang].swTitle;
  document.getElementById("sw-desc").innerHTML = translations[lang].swDesc;
  document.getElementById("sw-apps-title").textContent =
    translations[lang].swAppsTitle;
  document.getElementById("sw-education-title").textContent =
    translations[lang].swEducationTitle;
  document.getElementById("sw-business-title").textContent =
    translations[lang].swBusinessTitle;
  document.getElementById("app-name-1").textContent =
    translations[lang].appName1;
  document.getElementById("app-badge-1").textContent =
    translations[lang].appBadge1;
  document.getElementById("app-desc-1").textContent =
    translations[lang].appDesc1;
  document.getElementById("app-btn-1a").textContent =
    translations[lang].appBtn1a;
  document.getElementById("app-btn-1b").textContent =
    translations[lang].appBtn1b;
  document.getElementById("app-name-2").textContent =
    translations[lang].appName2;
  document.getElementById("app-badge-2").textContent =
    translations[lang].appBadge2;
  document.getElementById("app-desc-2").textContent =
    translations[lang].appDesc2;
  document.getElementById("app-btn-2").textContent =
    translations[lang].appBtn2;
  document.getElementById("app-name-3").textContent =
    translations[lang].appName3;
  document.getElementById("app-badge-3").textContent =
    translations[lang].appBadge3;
  document.getElementById("app-desc-3").textContent =
    translations[lang].appDesc3;
  document.getElementById("app-btn-3").textContent = translations[lang].appBtn3;
  document.getElementById("footer-link-ip").textContent = translations[lang].footerLinkIP;
  document.getElementById("footer-copy").textContent = translations[lang].footerCopy;
  document.getElementById("ip-title").textContent = translations[lang].ipTitle;
  document.getElementById("ip-close").setAttribute("aria-label", translations[lang].ipClose);
  document.getElementById("ip-text-1").textContent = translations[lang].ipText1;
  document.getElementById("ip-text-2").textContent = translations[lang].ipText2;
  document.getElementById("app-name-4").textContent =
    translations[lang].appName4;
  document.getElementById("app-badge-4").textContent =
    translations[lang].appBadge4;
  document.getElementById("app-desc-4").textContent =
    translations[lang].appDesc4;
  document.getElementById("app-btn-4").textContent = translations[lang].appBtn4;
  document.getElementById("app-name-5").textContent =
    translations[lang].appName5;
  document.getElementById("app-badge-5").textContent =
    translations[lang].appBadge5;
  document.getElementById("app-desc-5").textContent =
    translations[lang].appDesc5;
  document.getElementById("app-btn-5").textContent =
    translations[lang].appBtn5;
  document.getElementById("app-name-6").textContent =
    translations[lang].appName6;
  document.getElementById("app-badge-6").textContent =
    translations[lang].appBadge6;
  document.getElementById("app-desc-6").textContent =
    translations[lang].appDesc6;
  document.getElementById("app-btn-6").textContent =
    translations[lang].appBtn6;
  document.getElementById("feature-1").innerHTML = translations[lang].feature1;
  document.getElementById("feature-2").textContent =
    translations[lang].feature2;
  document.getElementById("feature-2-title").textContent =
    translations[lang].feature2Title;
  document.getElementById("feature-3-title").textContent =
    translations[lang].feature3Title;
  document.getElementById("feature-3").textContent =
    translations[lang].feature3;
  document.getElementById("about-tagline").textContent =
    translations[lang].aboutTagline;
  document.getElementById("about-title").textContent =
    translations[lang].aboutTitle;
  document.getElementById("about-text-1").textContent =
    translations[lang].aboutText1;
  document.getElementById("about-text-2").textContent =
    translations[lang].aboutText2;
  document.getElementById("about-text-3").textContent =
    translations[lang].aboutText3;
  document.getElementById("about-badge-1").textContent =
    translations[lang].aboutBadge1;
  document.getElementById("about-badge-2").textContent =
    translations[lang].aboutBadge2;
  document.getElementById("about-badge-3").textContent =
    translations[lang].aboutBadge3;
  document.getElementById("about-badge-4").textContent =
    translations[lang].aboutBadge4;
  document.getElementById("about-badge-5").textContent =
    translations[lang].aboutBadge5;
  document.getElementById("contact-tagline").textContent =
    translations[lang].contactTagline;
  document.getElementById("contact-title").textContent =
    translations[lang].contactTitle;
  document.getElementById("contact-description").textContent =
    translations[lang].contactDescription;
  document.getElementById("contact-card-title-1").textContent =
    translations[lang].contactCardTitle1;
  document.getElementById("contact-card-desc-1").textContent =
    translations[lang].contactCardDesc1;
  document.getElementById("contact-card-title-2").textContent =
    translations[lang].contactCardTitle2;
  document.getElementById("contact-card-desc-2").textContent =
    translations[lang].contactCardDesc2;
  document.getElementById("contact-card-title-3").textContent =
    translations[lang].contactCardTitle3;
  document.getElementById("contact-card-title-4").textContent =
    translations[lang].contactCardTitle4;
  document.getElementById("footer-description").textContent =
    translations[lang].footerDescription;
  document.getElementById("footer-link-home").textContent =
    translations[lang].footerLinkHome;
  document.getElementById("footer-link-services").textContent =
    translations[lang].footerLinkServices;
  document.getElementById("footer-link-software").textContent =
    translations[lang].footerLinkSoftware;
  document.getElementById("footer-link-about").textContent =
    translations[lang].footerLinkAbout;
  document.getElementById("footer-link-contact").textContent =
    translations[lang].footerLinkContact;
  document.getElementById("footer-slogan").textContent =
    translations[lang].footerSlogan;
  const serviceMarqueeItems = {
    es: [
      ["fa-computer", "Reparación de PC's y Notebooks"],
      ["fa-print", "Impresoras"],
      ["fa-graduation-cap", "Capacitaciones"],
      ["fa-lightbulb", "Asesoramiento Tecnológico"],
      ["fa-network-wired", "Redes y Conectividad"],
      ["fa-gears", "Automatización de Procesos"],
      ["fa-code", "Software a Medida"],
      ["fa-database", "Recuperación de Datos"],
      ["fa-headset", "Soporte IT"],
    ],
    en: [
      ["fa-computer", "PC & Notebook Repair"],
      ["fa-print", "Printers"],
      ["fa-graduation-cap", "Training"],
      ["fa-lightbulb", "Technology Consulting"],
      ["fa-network-wired", "Networks & Connectivity"],
      ["fa-gears", "Process Automation"],
      ["fa-code", "Custom Software"],
      ["fa-database", "Data Recovery"],
      ["fa-headset", "IT Support"],
    ],
    pt: [
      ["fa-computer", "Reparo de PCs e Notebooks"],
      ["fa-print", "Impressoras"],
      ["fa-graduation-cap", "Capacitações"],
      ["fa-lightbulb", "Consultoria Tecnológica"],
      ["fa-network-wired", "Redes e Conectividade"],
      ["fa-gears", "Automação de Processos"],
      ["fa-code", "Software Sob Medida"],
      ["fa-database", "Recuperação de Dados"],
      ["fa-headset", "Suporte de TI"],
    ],
  };
  const servicesTrack = document.getElementById("services-track");
  if (servicesTrack) {
    const repeatedItems = [
      ...serviceMarqueeItems[lang],
      ...serviceMarqueeItems[lang],
      ...serviceMarqueeItems[lang],
    ];
    servicesTrack.innerHTML = repeatedItems
      .map(
        (item) => `
        <span><i class="fa-solid ${item[0]}"></i> ${item[1]}</span>
        <span><i class="fa-solid fa-circle"></i></span>
    `,
      )
      .join("");
  }
  applyAddedCopy(lang);
  const seo = {
    es: ["Soporte técnico y software en Rafaela | TecnoGestión JotaPe", "Reparación y soporte técnico para computadoras en Rafaela y la región. Software a medida y automatización para comercios, profesionales e instituciones."],
    en: ["IT Support and Custom Software in Rafaela | TecnoGestión JotaPe", "Computer repair and IT support in Rafaela, Argentina. Custom software and automation for businesses and institutions."],
    pt: ["Suporte técnico e software em Rafaela | TecnoGestión JotaPe", "Reparação e suporte técnico para computadores em Rafaela, Argentina. Software sob medida e automação para empresas e instituições."]
  }[lang] || ["Soporte técnico y software en Rafaela | TecnoGestión JotaPe", "Reparación y soporte técnico para computadoras en Rafaela y la región. Software a medida y automatización para comercios, profesionales e instituciones."];
  document.title = seo[0];
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = seo[1];
  document.documentElement.lang = lang;
  localStorage.setItem("language", lang);
}
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.remove("active");
    });
    document.querySelectorAll(`[data-lang="${lang}"]`).forEach((b) => {
      b.classList.add("active");
    });
    setLanguage(lang);
  });
});
const savedLanguage = localStorage.getItem("language") || "es";
setLanguage(savedLanguage);
document.querySelectorAll(`[data-lang="${savedLanguage}"]`).forEach((b) => {
  b.classList.add("active");
});


/* Enlaces WhatsApp: Web directo en computadora; wa.me en dispositivos móviles.
   Los href originales del HTML son el respaldo cuando JavaScript está deshabilitado. */
(function configurarEnlacesWhatsApp() {
  const ua = navigator.userAgent || "";
  const esMovil = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (esMovil) return;

  document.querySelectorAll('a[data-whatsapp-link]').forEach((enlace) => {
    const original = new URL(enlace.href);
    if (original.hostname !== "wa.me") return;
    const numero = original.pathname.replace(/\D/g, "");
    if (!numero) return;
    const destino = new URL("https://web.whatsapp.com/send");
    destino.searchParams.set("phone", numero);
    const mensaje = original.searchParams.get("text");
    if (mensaje !== null) destino.searchParams.set("text", mensaje);
    enlace.href = destino.toString();
  });
})();
