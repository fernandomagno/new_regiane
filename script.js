const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

function showTab(tabName, updateHash = true) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  pages.forEach((page) => {
    page.classList.toggle("active", page.id === tabName);
  });

  if (updateHash) {
    window.location.hash = tabName;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));

  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const currentIndex = Array.from(tabs).indexOf(tab);
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    tabs[nextIndex].focus();
    showTab(tabs[nextIndex].dataset.tab);
  });
});

document.querySelectorAll("[data-go-to]").forEach((button) => {
  button.addEventListener("click", () => showTab(button.dataset.goTo));
});

function handleRoute() {
  const hash = window.location.hash.slice(1);
  if (hash.startsWith("artigo/")) {
    openArticle(hash.replace("artigo/", ""));
  } else if (["inicio", "artigos", "contato"].includes(hash)) {
    showTab(hash, false);
    if (hash === "artigos") {
      showArticlesList();
    }
  }
}

window.addEventListener("hashchange", handleRoute);

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector(".form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const honeypot = form.elements.website.value.trim();
  if (honeypot) {
    formStatus.textContent = "Não foi possível enviar a mensagem.";
    return;
  }

  formStatus.textContent = "Mensagem enviada com sucesso.";
  form.reset();
});

document.querySelector("#privacy-link").addEventListener("click", () => {
  document.querySelector("#privacidade").open = true;
});

const articles = [
  {
    slug: "rotina-com-equilibrio",
    title: "Como criar uma rotina com mais equilíbrio",
    category: "Bem-estar",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Folhas verdes em um jardim",
    summary: "Pequenas mudanças podem transformar a forma como você vive seus dias.",
    content: [
      "Equilíbrio não exige uma rotina perfeita. Ele nasce das escolhas possíveis, feitas com atenção ao que precisa de cuidado naquele momento.",
      "Comece reduzindo a quantidade de compromissos simultâneos e reservando espaços reais para descanso, alimentação, trabalho e pausas.",
      "Uma prática simples é terminar o dia anotando três prioridades para o seguinte. Isso ajuda a descansar com mais tranquilidade e começa o próximo dia com direção.",
      "A ideia não é controlar cada minuto, mas construir uma rotina que ofereça apoio, flexibilidade e espaço para o que surpreende."
    ]
  },
  {
    slug: "habito-que-estimula-ideias",
    title: "O hábito simples que estimula novas ideias",
    category: "Criatividade",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Flores delicadas em um jardim",
    summary: "Uma prática leve para fazer a inspiração entrar na sua rotina.",
    content: [
      "Ideias raramente aparecem quando estamos tentando forçá-las. Elas surgem com frequência quando criamos condições silenciosas para observar.",
      "Reserve alguns minutos por dia para registrar perguntas, cenas, frases ou descobertas sem avaliar se serão úteis.",
      "Esse hábito mantém o olhar ativo e acumula referências que podem se conectar em momentos inesperados.",
      "No fim da semana, releia as notas e escolha uma ideia para explorar com uma ação pequena."
    ]
  },
  {
    slug: "menos-distracoes-mais-presenca",
    title: "Menos distrações, mais presença",
    category: "Produtividade",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Paisagem tranquila ao redor de um lago",
    summary: "Estratégias práticas para recuperar atenção em um mundo cheio de estímulos.",
    content: [
      "Presença começa pela forma como definimos o início de uma tarefa. Pequenos rituais ajudam o cérebro a reconhecer que aquele momento tem uma intenção clara.",
      "Silencie notificações não essenciais, mantenha apenas o necessário à vista e combine intervalos de foco com pausas conscientes.",
      "Em vez de buscar concentração absoluta, procure reduzir uma distração por vez.",
      "A presença não é uma habilidade rígida. Ela se fortalece por meio de ajustes simples e consistentes."
    ]
  },
  {
    slug: "importancia-contato-natureza",
    title: "A importância de estar em contato com a natureza",
    category: "Natureza e bem-estar",
    readTime: "1 min",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Raios de sol atravessando uma floresta verde",
    summary: "Pequenas experiências ao ar livre ajudam a desacelerar e apreciar o cotidiano.",
    content: [
      "A natureza tem uma maneira especial de nos proporcionar momentos de tranquilidade. Seja em uma caminhada pelo parque, observando o movimento das árvores ou simplesmente apreciando o nascer do sol, pequenas experiências podem transformar nosso dia.",
      "Estar em contato com ambientes naturais é uma oportunidade de desacelerar, observar o mundo ao nosso redor e aproveitar momentos longe da correria cotidiana.",
      "Árvores, flores, rios e paisagens naturais também nos lembram da importância de preservar o meio ambiente. Cada atitude, por menor que pareça, pode contribuir para um planeta mais equilibrado.",
      "Reservar alguns minutos para estar ao ar livre, cuidar de um jardim ou conhecer um novo lugar pode ser uma maneira agradável de incorporar a natureza à rotina.",
      "Afinal, muitas vezes, são os momentos mais simples que proporcionam as melhores experiências."
    ]
  },
  {
    slug: "pequenos-habitos-transformam-dia",
    title: "Pequenos hábitos que podem transformar o dia",
    category: "Qualidade de vida",
    readTime: "1 min",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Plantas de jardim iluminadas pela luz da manhã",
    summary: "Pequenas atitudes, repetidas com consistência, podem tornar a rotina mais leve e equilibrada.",
    content: [
      "Uma rotina mais agradável não depende necessariamente de grandes mudanças. Muitas vezes, são os pequenos hábitos que fazem diferença na maneira como organizamos nossos dias.",
      "Começar a manhã com tranquilidade, manter os ambientes organizados, dedicar alguns minutos à leitura e reservar um tempo para atividades prazerosas são atitudes simples que podem contribuir para uma rotina mais equilibrada.",
      "Outro hábito importante é aprender a respeitar os próprios momentos de descanso. A produtividade não precisa ocupar todos os espaços do dia.",
      "Também vale experimentar novas atividades, conhecer lugares diferentes e manter a curiosidade sobre o mundo.",
      "Criar bons hábitos é um processo gradual. Não existe necessidade de transformar tudo de uma vez. Pequenas atitudes, repetidas com consistência, podem tornar o cotidiano mais leve e interessante."
    ]
  },
  {
    slug: "cinco-curiosidades-mundo-natural",
    title: "Cinco curiosidades sobre o mundo natural",
    category: "Curiosidades",
    readTime: "2 min",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Paisagem natural com montanhas, água e floresta",
    summary: "Fenômenos surpreendentes da natureza revelam a complexidade da vida no planeta.",
    content: [
      "O mundo natural está cheio de fenômenos surpreendentes. Mesmo em ambientes que parecem familiares, existem detalhes que revelam a complexidade da vida no planeta.",
      "1. As árvores respondem ao ambiente. Plantas podem liberar substâncias químicas em resposta a ameaças e interagir com organismos presentes ao redor.",
      "2. Os oceanos ajudam a regular o clima. Além de abrigarem grande diversidade de espécies, absorvem e distribuem calor pelo planeta.",
      "3. Algumas sementes permanecem dormentes. Dependendo da espécie e das condições ambientais, podem permanecer viáveis por longos períodos antes de germinar.",
      "4. As abelhas são importantes polinizadoras. Sua atividade contribui para a reprodução de muitas plantas e para a produção de alimentos.",
      "5. As florestas protegem os recursos hídricos. A vegetação contribui para a infiltração da água no solo e para a proteção de nascentes.",
      "Conhecer essas curiosidades amplia nossa compreensão sobre a natureza e reforça a importância de preservar o patrimônio natural."
    ]
  },
  {
    slug: "arte-apreciar-momentos-simples",
    title: "A arte de apreciar os momentos simples",
    category: "Reflexões e cotidiano",
    readTime: "1 min",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Luz suave do amanhecer sobre uma paisagem natural",
    summary: "Perceber os pequenos momentos pode trazer mais significado e tranquilidade ao cotidiano.",
    content: [
      "Em uma rotina cada vez mais acelerada, nem sempre percebemos a importância dos pequenos momentos. Um café preparado com calma, uma conversa agradável, uma caminhada ao ar livre ou uma tarde tranquila podem proporcionar experiências especiais.",
      "A valorização das coisas simples não significa deixar de ter objetivos ou buscar novas conquistas. Significa também reconhecer aquilo que já faz parte da nossa vida.",
      "Desenvolver esse olhar exige atenção. Muitas vezes, estamos tão concentrados no próximo compromisso que deixamos de aproveitar o momento presente.",
      "Criar pequenos espaços de tranquilidade durante o dia pode ajudar a tornar a rotina mais agradável.",
      "A vida também é feita desses detalhes que, embora pareçam pequenos, dão significado às nossas experiências."
    ]
  },
  {
    slug: "por-que-conhecer-novos-lugares",
    title: "Por que conhecer novos lugares faz tão bem?",
    category: "Viagens e experiências",
    readTime: "2 min",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Paisagem natural tranquila para uma viagem",
    summary: "Descobrir novos lugares amplia horizontes, desperta a curiosidade e cria boas lembranças.",
    content: [
      "Conhecer novos lugares é uma maneira interessante de ampliar horizontes e descobrir diferentes formas de viver.",
      "Uma viagem não precisa necessariamente envolver grandes distâncias ou destinos internacionais. Uma cidade próxima, uma praia desconhecida ou um parque diferente já podem proporcionar experiências enriquecedoras.",
      "Cada lugar apresenta características próprias: paisagens, arquitetura, gastronomia, costumes e histórias. Além da oportunidade de descansar, viajar permite observar novas perspectivas e desenvolver a curiosidade sobre diferentes culturas.",
      "Também é interessante explorar os destinos com atenção aos detalhes. Às vezes, uma pequena rua, um jardim ou uma paisagem inesperada acaba se tornando uma das melhores lembranças da experiência.",
      "O importante é manter a disposição para descobrir, aprender e aproveitar cada oportunidade de conhecer algo novo."
    ]
  },
  {
    slug: "sustentabilidade-pequenas-atitudes",
    title: "Sustentabilidade: pequenas atitudes, grandes contribuições",
    category: "Meio ambiente",
    readTime: "1 min",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Árvores e vegetação em uma floresta preservada",
    summary: "Escolhas cotidianas conscientes também ajudam a cuidar dos recursos naturais e do ambiente.",
    content: [
      "A sustentabilidade está diretamente relacionada à maneira como utilizamos os recursos naturais e cuidamos do ambiente em que vivemos.",
      "Embora os desafios ambientais sejam amplos, existem atitudes cotidianas que podem contribuir para hábitos de consumo mais conscientes.",
      "Reduzir o desperdício de água, evitar o descarte inadequado de resíduos, reutilizar materiais e escolher produtos com menor impacto ambiental são exemplos de práticas acessíveis.",
      "Outra atitude importante é valorizar áreas verdes, respeitar a fauna e a flora e apoiar iniciativas de preservação ambiental.",
      "A educação também desempenha um papel fundamental. Quanto mais conhecemos os impactos das nossas escolhas, melhores condições temos de tomar decisões responsáveis.",
      "A sustentabilidade não depende apenas de grandes projetos. Ela também começa nas escolhas que fazemos todos os dias."
    ]
  }
];

const articlesGrid = document.querySelector("#articles-grid");
const articleSearch = document.querySelector("#article-search");
const articleCount = document.querySelector("#article-count");
const emptyResults = document.querySelector("#empty-results");
const articlesList = document.querySelector("#articles-list");
const articleDetail = document.querySelector("#article-detail");
let activeCategory = "Todos";

function articleCard(article) {
  return `
    <article class="article-card">
      <a class="article-visual" href="#artigo/${article.slug}" aria-label="Ler ${article.title}">
        <img src="${article.image}" alt="${article.imageAlt}" loading="lazy" />
      </a>
      <div class="article-body">
        <div class="article-meta">
          <span>${article.category}</span>
          <span>${article.readTime} de leitura</span>
        </div>
        <h2><a href="#artigo/${article.slug}">${article.title}</a></h2>
        <p>${article.summary}</p>
        <a class="text-button" href="#artigo/${article.slug}">Ler artigo <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `;
}

function renderArticles() {
  const query = articleSearch.value.trim().toLowerCase();
  const filtered = articles.filter((article) => {
    const matchesCategory = activeCategory === "Todos" || article.category === activeCategory;
    const searchable = `${article.title} ${article.category} ${article.summary} ${article.content.join(" ")}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  articlesGrid.innerHTML = filtered.map(articleCard).join("");
  articleCount.textContent = `${filtered.length} ${filtered.length === 1 ? "artigo" : "artigos"}`;
  emptyResults.hidden = filtered.length !== 0;
}

function relatedArticles(current) {
  const related = articles.filter((article) => article.slug !== current.slug);
  const sameCategory = related.filter((article) => article.category === current.category);
  return (sameCategory.length ? sameCategory : related).slice(0, 2);
}

function openArticle(slug) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    showArticlesList();
    return;
  }

  showTab("artigos", false);
  articlesList.hidden = true;
  articleDetail.hidden = false;
  articleDetail.innerHTML = `
    <a class="back-to-articles" href="#artigos">← Todos os artigos</a>
    <header class="article-detail-header">
      <p class="article-meta">
        <span>${article.category}</span>
        <span>${article.readTime} de leitura</span>
      </p>
      <h1>${article.title}</h1>
      <p class="article-lead">${article.summary}</p>
    </header>
    <figure class="article-detail-image">
      <img src="${article.image}" alt="${article.imageAlt}" />
    </figure>
    <div class="article-content">
      ${article.content.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </div>
    <div class="share-actions" aria-label="Compartilhar artigo">
      <span>Compartilhar</span>
      <button type="button" data-share="native">Compartilhar</button>
      <button type="button" data-share="copy">Copiar link</button>
    </div>
    <aside class="related-articles">
      <p class="eyebrow">Artigos relacionados</p>
      <div class="related-grid">
        ${relatedArticles(article).map((item) => `
          <a href="#artigo/${item.slug}">
            <span>${item.category}</span>
            <strong>${item.title}</strong>
          </a>
        `).join("")}
      </div>
    </aside>
  `;

  articleDetail.querySelector('[data-share="native"]').addEventListener("click", async () => {
    if (navigator.share) {
      await navigator.share({ title: article.title, text: article.summary, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  });

  articleDetail.querySelector('[data-share="copy"]').addEventListener("click", async (event) => {
    await navigator.clipboard.writeText(window.location.href);
    event.currentTarget.textContent = "Link copiado";
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showArticlesList() {
  articlesList.hidden = false;
  articleDetail.hidden = true;
  renderArticles();
}

articleSearch.addEventListener("input", renderArticles);
document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".category").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderArticles();
  });
});

renderArticles();
handleRoute();
