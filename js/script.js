const posts = [
  {
    title: "Guia Completo para Cultivar Suculentas",
    excerpt:
      "Aprenda tudo sobre o cultivo de suculentas: da escolha do vaso até os cuidados diários para manter suas plantas saudáveis.",
    category: "Suculentas",
    readTime: "5 min",
    image: "imgs/colorful-succulent-plants-in-terracotta-pots.jpg",
    slug: "guia-suculentas",
  },
  {
    title: "As Melhores Plantas para Ambientes Internos",
    excerpt: "Descubra quais plantas se adaptam melhor a ambientes com pouca luz e como cuidar delas dentro de casa.",
    category: "Folhagens",
    readTime: "7 min",
    image: "imgs/lush-indoor-houseplants-in-modern-interior.jpg",
    slug: "plantas-internas",
  },
  {
    title: "Como Criar um Jardim Vertical em Casa",
    excerpt:
      "Transforme paredes vazias em jardins suspensos. Veja o passo a passo completo para criar seu próprio jardim vertical.",
    category: "Decoração",
    readTime: "6 min",
    image: "imgs/vertical-garden-wall-with-green-plants.jpg",
    slug: "jardim-vertical",
  },
  {
    title: "Rega Inteligente: Quando e Como Regar",
    excerpt: "Entenda as necessidades hídricas de cada tipo de planta e evite os erros mais comuns na hora da rega.",
    category: "Cuidados",
    readTime: "4 min",
    image: "imgs/watering-plants-with-watering-can-natural-light.jpg",
    slug: "guia-rega",
  },
  {
    title: "Orquídeas: Beleza e Delicadeza no Cultivo",
    excerpt: "Desmistifique o cultivo de orquídeas com dicas práticas para fazer suas flores durarem mais tempo.",
    category: "Flores",
    readTime: "8 min",
    image: "imgs/beautiful-white-orchid-flowers-close-up.jpg",
    slug: "cultivo-orquideas",
  },
  {
    title: "Compostagem Caseira: Adubo Natural",
    excerpt:
      "Aprenda a fazer seu próprio adubo orgânico em casa aproveitando restos de alimentos e materiais naturais.",
    category: "Cuidados",
    readTime: "6 min",
    image: "imgs/composting-bin-with-organic-materials-soil.jpg",
    slug: "compostagem-caseira",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const blogPostsContainer = document.querySelector(".blog-posts");
  const categoryFilterContainer = document.querySelector(".category-filter");

  function renderPosts(postsToRender) {
    blogPostsContainer.innerHTML = "";
    postsToRender.forEach((post) => {
      const postCard = `
        <a href="/post/${post.slug}" class="post-card">
          <div class="post-image">
            <img src="${post.image}" alt="${post.title}" />
          </div>
          <div class="post-content">
            <div class="post-meta">
              <span class="category">${post.category}</span>
              <span class="separator">·</span>
              <div class="read-time">
                <img src="imgs/clock.svg" alt="clock icon" />
                <span>${post.readTime}</span>
              </div>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
          </div>
        </a>
      `;
      blogPostsContainer.innerHTML += postCard;
    });
  }

  function renderCategoryFilters() {
    const categories = ["Todos", ...new Set(posts.map((post) => post.category))];
    categoryFilterContainer.innerHTML = categories
      .map(
        (category) =>
          `<button class="category-button">${category}</button>`
      )
      .join("");

    const categoryButtons = document.querySelectorAll(".category-button");
    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.textContent;
        const filteredPosts =        selectedCategory === "Todos"
            ? posts
            : posts.filter((post) => post.category === selectedCategory);
        renderPosts(filteredPosts);
      });
    });
  }

  renderPosts(posts);
  renderCategoryFilters();
});
