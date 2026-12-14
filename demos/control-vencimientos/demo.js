(() => {
  const languageData = {
    es: {
      brand:'DEMO · CONTROL DE VENCIMIENTOS<small>Un ejemplo de seguimiento para farmacias</small>',back:'Volver al sitio',otherDemo:'Demo de reparaciones',demoTitle:'Entorno de demostración',demoNotice:'Todos los productos, códigos y fechas son ficticios. Los cambios quedan solo en este navegador; no se envía ni guarda información en una farmacia real.',kicker:'Farmacias · Control simple',title:'Control de Vencimientos',subtitle:'Registrá un producto y su fecha de vencimiento. Después podés encontrarlo por código, nombre o período, o revisar el listado completo.',tabNew:'Nuevo',tabSearch:'Buscar',tabList:'Listado',barcode:'Código de barras (podés escribirlo)',codePlaceholder:'DEMO-1004',productName:'Nombre del producto',namePlaceholder:'Producto ficticio',expiryDate:'Vencimiento (mes y año)',observations:'Observaciones',observationsPlaceholder:'Opcional',save:'Guardar en esta demo',clear:'Limpiar',searchCode:'Código',searchCodePlaceholder:'Escribí el código',searchName:'Nombre',searchNamePlaceholder:'Escribí el nombre',fromMonth:'Vencimiento desde',toMonth:'Vencimiento hasta',search:'Buscar',clearFilters:'Limpiar filtros',thCode:'Código',thName:'Nombre',thExpiry:'Vencimiento',thNotes:'Observaciones',searchPrompt:'Completá un dato o un período y tocá “Buscar”.',filterList:'Filtrar en el listado',filterPlaceholder:'Código, nombre u observaciones',noResults:'No hay productos que coincidan.',reset:'Restablecer datos de ejemplo',caseKicker:'Caso real · Farmacia Marconetti · Vila',caseTitle:'Un registro pensado para localizar fechas sin revisar planillas a mano.',caseText:'Esta muestra enseña carga, búsqueda y listado. El caso real corresponde a la implementación usada por la farmacia; esta demo no se conecta a sus datos.',contact:'Consultar por una solución similar',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe',privacy:'Privacidad',saved:'Producto agregado solo a esta demo.',required:'Completá el nombre y el vencimiento.',resetDone:'Se restablecieron los productos ficticios de ejemplo.',codePrefix:'Producto de prueba',obs:'Dato de demostración',months:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
    },
    en: {
      brand:'DEMO · EXPIRATION CONTROL<small>A sample tracking workflow for pharmacies</small>',back:'Back to website',otherDemo:'Repair tracking demo',demoTitle:'Demo environment',demoNotice:'All products, codes and dates are fictional. Changes stay in this browser; nothing is sent to or stored by a real pharmacy.',kicker:'Pharmacies · Simple tracking',title:'Expiration Control',subtitle:'Add a product and its expiration date. Find it later by code, name or date range, or review the full list.',tabNew:'New',tabSearch:'Search',tabList:'Full list',barcode:'Barcode (you can type it)',codePlaceholder:'DEMO-1004',productName:'Product name',namePlaceholder:'Fictional product',expiryDate:'Expiration (month and year)',observations:'Notes',observationsPlaceholder:'Optional',save:'Save in this demo',clear:'Clear',searchCode:'Code',searchCodePlaceholder:'Enter a code',searchName:'Name',searchNamePlaceholder:'Enter a name',fromMonth:'Expiration from',toMonth:'Expiration to',search:'Search',clearFilters:'Clear filters',thCode:'Code',thName:'Name',thExpiry:'Expiration',thNotes:'Notes',searchPrompt:'Enter a code, name or date range, then select “Search”.',filterList:'Filter the full list',filterPlaceholder:'Code, name or notes',noResults:'No matching products.',reset:'Restore sample data',caseKicker:'Real project · Farmacia Marconetti · Vila',caseTitle:'A searchable register for checking dates without going through spreadsheets.',caseText:'This sample demonstrates adding, searching and listing items. The real pharmacy uses its own implementation; this demo is not connected to its data.',contact:'Ask about a similar solution',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe, Argentina',privacy:'Privacy',saved:'Product added to this demo only.',required:'Enter a name and expiration date.',resetDone:'Fictional sample products restored.',codePrefix:'Sample product',obs:'Demo information',months:['January','February','March','April','May','June','July','August','September','October','November','December']
    },
    pt: {
      brand:'DEMO · CONTROLE DE VALIDADES<small>Exemplo de acompanhamento para farmácias</small>',back:'Voltar ao site',otherDemo:'Demo de reparos',demoTitle:'Ambiente de demonstração',demoNotice:'Todos os produtos, códigos e datas são fictícios. As alterações ficam somente neste navegador; nada é enviado ou salvo em uma farmácia real.',kicker:'Farmácias · Controle simples',title:'Controle de Validades',subtitle:'Cadastre um produto e sua data de validade. Depois, localize por código, nome ou período, ou consulte a lista completa.',tabNew:'Novo',tabSearch:'Buscar',tabList:'Lista',barcode:'Código de barras (você pode digitar)',codePlaceholder:'DEMO-1004',productName:'Nome do produto',namePlaceholder:'Produto fictício',expiryDate:'Validade (mês e ano)',observations:'Observações',observationsPlaceholder:'Opcional',save:'Salvar nesta demo',clear:'Limpar',searchCode:'Código',searchCodePlaceholder:'Digite um código',searchName:'Nome',searchNamePlaceholder:'Digite um nome',fromMonth:'Validade desde',toMonth:'Validade até',search:'Buscar',clearFilters:'Limpar filtros',thCode:'Código',thName:'Nome',thExpiry:'Validade',thNotes:'Observações',searchPrompt:'Informe um dado ou período e toque em “Buscar”.',filterList:'Filtrar a lista completa',filterPlaceholder:'Código, nome ou observações',noResults:'Nenhum produto encontrado.',reset:'Restaurar dados de exemplo',caseKicker:'Projeto real · Farmacia Marconetti · Vila',caseTitle:'Um registro para localizar datas sem revisar planilhas manualmente.',caseText:'Esta amostra demonstra cadastro, busca e listagem. A farmácia usa sua própria implementação; esta demo não acessa os dados reais.',contact:'Consultar sobre uma solução semelhante',footer:'TecnoGestión JotaPe · Rafaela, Santa Fe, Argentina',privacy:'Privacidade',saved:'Produto adicionado somente a esta demo.',required:'Informe o nome e a validade.',resetDone:'Os produtos fictícios de exemplo foram restaurados.',codePrefix:'Produto de demonstração',obs:'Dado de demonstração',months:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro']
    }
  };
  const storageKey = 'tgjp-demo-control-vencimientos-v1';
  let language = localStorage.getItem('tgjp-demo-language') || 'es';
  let products = loadProducts();
  const $ = (id) => document.getElementById(id);
  function addMonths(monthsAhead) {
    const now = new Date();
    const date = new Date(now.getFullYear(), now.getMonth() + monthsAhead, 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  }
  function seed() {
    return [
      {code:'DEMO-1001', name:'Producto ficticio A', expiry:addMonths(1), notes:'Dato de demostración'},
      {code:'DEMO-1002', name:'Producto ficticio B', expiry:addMonths(5), notes:'Revisar lote de ejemplo'},
      {code:'DEMO-1003', name:'Producto ficticio C', expiry:addMonths(14), notes:'Dato de demostración'}
    ];
  }
  function loadProducts() {
    try { const value = JSON.parse(localStorage.getItem(storageKey)); return Array.isArray(value) ? value : seed(); }
    catch { return seed(); }
  }
  function saveProducts() { localStorage.setItem(storageKey, JSON.stringify(products)); }
  function escapeText(value) { return String(value ?? ''); }
  function formatExpiry(isoMonth) {
    if (!isoMonth || !/^\d{4}-\d{2}$/.test(isoMonth)) return '—';
    const [year, month] = isoMonth.split('-').map(Number);
    return `${languageData[language].months[month - 1]} ${year}`;
  }
  function renderRows(target, rows) {
    target.replaceChildren();
    rows.forEach((product) => {
      const row = document.createElement('tr');
      [product.code, product.name, formatExpiry(product.expiry), product.notes || '—'].forEach((value) => {
        const cell = document.createElement('td'); cell.textContent = escapeText(value); row.append(cell);
      });
      target.append(row);
    });
  }
  function renderList() {
    const term = $('list-filter').value.trim().toLocaleLowerCase();
    const found = products.filter((product) => [product.code, product.name, product.notes].join(' ').toLocaleLowerCase().includes(term));
    renderRows($('list-results'), found);
    $('list-empty').hidden = found.length > 0;
  }
  function runSearch() {
    const code = $('search-code').value.trim().toLocaleLowerCase();
    const name = $('search-name').value.trim().toLocaleLowerCase();
    const from = $('search-from').value;
    const to = $('search-to').value;
    const hasFilter = code || name || from || to;
    const found = hasFilter ? products.filter((product) =>
      (!code || product.code.toLocaleLowerCase().includes(code)) &&
      (!name || product.name.toLocaleLowerCase().includes(name)) &&
      (!from || product.expiry >= from) && (!to || product.expiry <= to)) : [];
    renderRows($('search-results'), found);
    $('search-empty').hidden = found.length > 0;
    $('search-empty').textContent = hasFilter ? (found.length ? '' : languageData[language].noResults) : languageData[language].searchPrompt;
  }
  function setLanguage(next) {
    language = languageData[next] ? next : 'es';
    localStorage.setItem('tgjp-demo-language', language);
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = languageData[language][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const value = languageData[language][element.dataset.i18nPlaceholder];
      if (value !== undefined) element.placeholder = value;
    });
    document.querySelectorAll('[data-lang]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
      button.classList.toggle('active', button.dataset.lang === language);
    });
    renderList(); runSearch();
  }
  const tabNames = ['new','search','list'];
  tabNames.forEach((name) => $('tab-' + name).addEventListener('click', () => {
    tabNames.forEach((other) => {
      const active = name === other;
      $('tab-' + other).setAttribute('aria-selected', String(active));
      $('panel-' + other).hidden = !active;
    });
    if (name === 'list') renderList();
  }));
  $('product-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const expiry = String(form.get('expiry') || '');
    if (!name || !expiry) return showMessage(languageData[language].required);
    const enteredCode = String(form.get('code') || '').trim();
    products.unshift({code: enteredCode || `DEMO-${String(Date.now()).slice(-6)}`, name, expiry, notes:String(form.get('observations') || '').trim()});
    saveProducts(); event.currentTarget.reset(); showMessage(languageData[language].saved); renderList(); runSearch();
  });
  function showMessage(text) { const message = $('form-message'); message.textContent = text; message.hidden = false; window.setTimeout(() => { message.hidden = true; }, 4500); }
  $('search-submit').addEventListener('click', runSearch);
  $('search-clear').addEventListener('click', () => { ['search-code','search-name','search-from','search-to'].forEach((id) => $(id).value = ''); runSearch(); });
  $('list-filter').addEventListener('input', renderList);
  $('reset-demo').addEventListener('click', () => { products = seed(); saveProducts(); $('list-filter').value = ''; renderList(); const message=$('global-message'); message.textContent=languageData[language].resetDone; message.hidden=false; });
  $('product-form').addEventListener('reset', () => { $('form-message').hidden = true; });
  document.querySelectorAll('[data-lang]').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  setLanguage(language);
})();
