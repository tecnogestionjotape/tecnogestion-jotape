(() => {
  const copy = {
    es:{brand:'DEMO · SEGUIMIENTO DE REPARACIONES<small>Consultá un estado de ejemplo con un DNI ficticio</small>',back:'Volver al sitio',otherDemo:'Demo de vencimientos',demoTitle:'Entorno de demostración',demoNotice:'Este recorrido usa datos ficticios y no consulta el sistema real ni ninguna planilla.',kicker:'Seguimiento online',title:'¿En qué estado está mi equipo?',subtitle:'Ingresá el identificador de prueba para ver cómo se presenta el seguimiento de una reparación. No uses tu DNI o CUIT real.',idLabel:'DNI ficticio de prueba',sampleHint:'DNI de demostración:',lookup:'Consultar',fillSample:'Completar dato de prueba',caseKicker:'Información para clientes',processTitle:'El seguimiento es solo una parte del servicio',processText:'Si necesitás reparar un equipo, escribime para coordinar la recepción y contame qué sucede. El estado real se consulta en el portal de clientes.',contact:'Consultar por WhatsApp',realPortal:'Ir al acceso real',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe',privacy:'Privacidad',empty:'No encontramos una orden de demostración con ese identificador. Usá el DNI ficticio que aparece arriba.',cardTitle:'Orden de trabajo de demostración',order:'Orden',device:'Equipo',status:'Estado actual',updated:'Última actualización',observation:'Observación',deviceValue:'Notebook · equipo de ejemplo',statusValue:'En diagnóstico',observationValue:'Estamos realizando las comprobaciones iniciales. Este mensaje es ficticio y no corresponde a una reparación real.',steps:['Recibido','En diagnóstico','Finalizado'],warning:'Esta pantalla no modifica ni consulta el portal real. No ingreses información personal.',date:(d)=>new Intl.DateTimeFormat('es-AR',{dateStyle:'long'}).format(d)},
    en:{brand:'DEMO · REPAIR TRACKING<small>View a sample status using a fictional ID</small>',back:'Back to website',otherDemo:'Expiration control demo',demoTitle:'Demo environment',demoNotice:'This walkthrough uses fictional data. It does not access the live system or any spreadsheet.',kicker:'Online tracking',title:'What is the status of my device?',subtitle:'Enter the sample ID to see how repair tracking is displayed. Do not enter your real ID or tax number.',idLabel:'Fictional sample ID',sampleHint:'Demo ID:',lookup:'Check status',fillSample:'Fill sample ID',caseKicker:'Customer information',processTitle:'Tracking is one part of the service',processText:'If you need a repair, message me to arrange drop-off and describe the issue. Live repair status is available through the customer portal.',contact:'Ask on WhatsApp',realPortal:'Open live portal',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe, Argentina',privacy:'Privacy',empty:'No demo order matches that ID. Use the fictional ID shown above.',cardTitle:'Sample work order',order:'Order',device:'Device',status:'Current status',updated:'Last updated',observation:'Note',deviceValue:'Laptop · sample device',statusValue:'Under diagnosis',observationValue:'Initial checks are in progress. This is fictional text and is not about a real repair.',steps:['Received','Under diagnosis','Completed'],warning:'This page does not access or change the live portal. Do not enter personal information.',date:(d)=>new Intl.DateTimeFormat('en-US',{dateStyle:'long'}).format(d)},
    pt:{brand:'DEMO · ACOMPANHAMENTO DE REPAROS<small>Consulte um status de exemplo com um documento fictício</small>',back:'Voltar ao site',otherDemo:'Demo de validades',demoTitle:'Ambiente de demonstração',demoNotice:'Este percurso usa dados fictícios e não consulta o sistema real nem nenhuma planilha.',kicker:'Acompanhamento online',title:'Qual é o status do meu equipamento?',subtitle:'Digite o identificador de teste para ver como o acompanhamento de um reparo é exibido. Não use seu documento real.',idLabel:'Documento fictício de teste',sampleHint:'Documento de demonstração:',lookup:'Consultar',fillSample:'Preencher dado de teste',caseKicker:'Informação para clientes',processTitle:'O acompanhamento é apenas uma parte do serviço',processText:'Se precisa reparar um equipamento, escreva para combinar a entrega e conte o que está acontecendo. O status real é consultado no portal do cliente.',contact:'Consultar pelo WhatsApp',realPortal:'Acessar o portal real',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe, Argentina',privacy:'Privacidade',empty:'Não encontramos uma ordem de demonstração com esse identificador. Use o documento fictício acima.',cardTitle:'Ordem de serviço de demonstração',order:'Ordem',device:'Equipamento',status:'Status atual',updated:'Última atualização',observation:'Observação',deviceValue:'Notebook · equipamento de exemplo',statusValue:'Em diagnóstico',observationValue:'Estamos realizando as verificações iniciais. Esta mensagem é fictícia e não corresponde a um reparo real.',steps:['Recebido','Em diagnóstico','Concluído'],warning:'Esta tela não altera nem consulta o portal real. Não informe dados pessoais.',date:(d)=>new Intl.DateTimeFormat('pt-BR',{dateStyle:'long'}).format(d)}
  };
  const $ = (id) => document.getElementById(id);
  let language = localStorage.getItem('tgjp-demo-language') || 'es';
  const sampleId = '00000000';
  function setLanguage(next){
    language = copy[next] ? next : 'es';
    localStorage.setItem('tgjp-demo-language',language);
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element)=>{
      const value=copy[language][element.dataset.i18n];
      if(value!==undefined) element.innerHTML=value;
    });
    document.querySelectorAll('[data-lang]').forEach((button)=>{
      button.classList.toggle('active',button.dataset.lang===language);
      button.setAttribute('aria-pressed',String(button.dataset.lang===language));
    });
    if(!$('results').hidden) renderResult();
    if(!$('lookup-message').hidden) $('lookup-message').textContent=copy[language].warning;
  }
  function renderResult(){
    const result=$('results'); result.replaceChildren();
    const data=copy[language];
    const card=document.createElement('article'); card.className='status-card';
    const heading=document.createElement('h3'); heading.textContent=data.cardTitle; card.append(heading);
    const lines=[[data.order,'DEMO-2026-014'],[data.device,data.deviceValue],[data.status,data.statusValue],[data.updated,data.date(new Date())]];
    lines.forEach(([label,value])=>{const p=document.createElement('p');p.className='status-line';const strong=document.createElement('strong');strong.textContent=label+': ';p.append(strong,document.createTextNode(value));card.append(p);});
    const progress=document.createElement('div');progress.className='progress';
    data.steps.forEach((label,index)=>{const step=document.createElement('div');step.className='step'+(index<2?' done':'')+(index===1?' current':'');step.textContent=label;progress.append(step);});
    card.append(progress);
    const note=document.createElement('p');note.className='muted';const strong=document.createElement('strong');strong.textContent=data.observation+': ';note.append(strong,document.createTextNode(data.observationValue));card.append(note);
    result.append(card);
  }
  $('fill-sample').addEventListener('click',()=>{ $('demo-id').value=sampleId; $('demo-id').focus(); });
  $('lookup-form').addEventListener('submit',(event)=>{
    event.preventDefault();
    const value=$('demo-id').value.replace(/\D/g,'');
    $('lookup-message').hidden=true;
    if(value===sampleId){$('results').hidden=false;renderResult();}
    else{$('results').hidden=true;$('lookup-message').textContent=copy[language].empty;$('lookup-message').hidden=false;}
  });
  $('demo-id').addEventListener('input',()=>{$('results').hidden=true;$('lookup-message').hidden=true;});
  document.querySelectorAll('[data-lang]').forEach((button)=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
  setLanguage(language);
})();
