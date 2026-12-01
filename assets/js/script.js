(() => {
  "use strict";

  const products = {
    casque: {
      name: "Pro One", category: "Casque sans fil · Série signature", price: 249, image: "assets/images/casque.png",
      description: "Votre musique, sans distraction. Pro One associe une écoute précise à un confort pensé pour vous suivre du premier morceau au dernier.",
      highlights: ["Réduction de bruit active", "Jusqu’à 40 h d’autonomie", "Connexion Bluetooth multipoint"],
      slogan: "Le bruit s’éloigne.", sloganEmphasis: "Vous vous rapprochez.",
      benefit: "Dans le métro, au bureau ou à la maison, Pro One vous laisse choisir ce que vous voulez entendre. Sa réduction de bruit active atténue les distractions pour laisser toute la place à votre musique, vos podcasts et vos idées.",
      features: [["Un son fidèle", "Des basses profondes, des voix claires, des aigus précis. Chaque nuance trouve sa place."], ["Du confort, longtemps", "Des coussinets doux et une forme légère pour oublier que vous le portez."], ["Libre de bouger", "Jusqu’à 40 h d’autonomie et une connexion simple à vos appareils du quotidien."]]
    },
    portable: {
      name: "Move Mini", category: "Enceinte Bluetooth · Collection nomade", price: 129, image: "assets/images/enceinte_portable.png",
      description: "Emportez votre musique avec vous. Move Mini réunit un format compact, une connexion sans fil simple et un son qui accompagne vos journées.",
      highlights: ["Connexion Bluetooth sans fil", "Format compact à emporter", "Commandes accessibles sur l’enceinte"],
      slogan: "La musique suit", sloganEmphasis: "le mouvement.",
      benefit: "À la maison ou en vadrouille, Move Mini trouve sa place sans vous encombrer. Lancez votre playlist depuis votre téléphone et profitez simplement du moment.",
      features: [["Un son généreux", "Une écoute agréable pour vos playlists, vos podcasts et vos moments partagés."], ["Un format nomade", "Compacte et facile à déplacer, elle vous accompagne d’une pièce à l’autre."], ["Simple à connecter", "Associez votre appareil en Bluetooth et retrouvez vos commandes à portée de main."]]
    },
    studio: {
      name: "Studio One", category: "Enceinte studio · Collection signature", price: 349, image: "assets/images/enceinte_salon.png",
      description: "Une enceinte au caractère affirmé, habillée de bois et pensée pour donner une nouvelle place à votre musique dans la pièce.",
      highlights: ["Format enceinte studio", "Finition bois au style intemporel", "Écoute détaillée à la maison"],
      slogan: "La musique prend", sloganEmphasis: "toute sa place.",
      benefit: "Studio One associe une présence sonore généreuse à une finition chaleureuse. Installez-la dans votre espace et laissez vos albums préférés reprendre vie.",
      features: [["Une écoute détaillée", "Chaque instrument trouve sa place pour une restitution ample et agréable."], ["Un style chaleureux", "Une finition bois qui s’intègre naturellement à votre intérieur."], ["Pensée pour la maison", "Une enceinte studio conçue pour profiter de vos écoutes au quotidien."]]
    }
  };
  const storageKey = "probeats-cart";
  const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) => products[item.id] && Number.isInteger(item.quantity) && item.quantity > 0);
    } catch (error) {
      console.error("Impossible de lire le panier Probeats.", error);
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch (error) {
      console.error("Impossible d’enregistrer le panier Probeats.", error);
      showToast("Le panier n’a pas pu être enregistré sur cet appareil.");
      updateCartCount(cart);
      renderOrder(cart);
      return false;
    }
    updateCartCount(cart);
    renderOrder(cart);
    return true;
  }

  function updateCartCount(cart) {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll("[data-cart-count]").forEach((element) => { element.textContent = String(count); });
  }

  function renderProductDetails() {
    if (document.body.dataset.page !== "product") return;
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("produit");
    const product = products[productId] ? products[productId] : products.casque;
    const image = document.querySelector("[data-product-image]");
    const highlights = document.querySelector("[data-product-highlights]");
    const slogan = document.querySelector("[data-product-slogan]");
    const cta = document.querySelector("[data-product-cta]");
    const featureTitles = document.querySelectorAll("[data-feature-title]");
    const featureCopies = document.querySelectorAll("[data-feature-copy]");

    document.title = `${product.name} — ${product.category.split(" · ")[0]} | Probeats`;
    const category = document.querySelector("[data-product-category]");
    const name = document.querySelector("[data-product-name]");
    const description = document.querySelector("[data-product-description]");
    const price = document.querySelector("[data-product-price]");
    if (category) category.textContent = product.category;
    if (name) name.textContent = product.name;
    const breadcrumb = document.querySelector("[data-product-breadcrumb]");
    if (breadcrumb) breadcrumb.textContent = product.name;
    if (description) description.textContent = product.description;
    if (price) price.textContent = euro.format(product.price);
    if (image) {
      image.src = product.image;
      image.alt = `${product.category.split(" · ")[0]} Probeats ${product.name}`;
    }
    if (highlights) {
      highlights.replaceChildren(...product.highlights.map((text) => {
        const item = document.createElement("li");
        const check = document.createElement("span");
        check.textContent = "✓";
        item.append(check, document.createTextNode(` ${text}`));
        return item;
      }));
    }
    if (slogan) {
      slogan.replaceChildren(document.createTextNode(`${product.slogan} `));
      const emphasis = document.createElement("span");
      emphasis.textContent = product.sloganEmphasis;
      slogan.append(emphasis);
    }
    const benefit = document.querySelector("[data-product-benefit]");
    if (benefit) benefit.textContent = product.benefit;
    product.features.forEach(([title, copy], index) => {
      if (featureTitles[index]) featureTitles[index].textContent = title;
      if (featureCopies[index]) featureCopies[index].textContent = copy;
    });
    document.querySelectorAll("[data-add-to-cart]").forEach((button) => { button.dataset.addToCart = productId && products[productId] ? productId : "casque"; });
    if (cta) cta.innerHTML = `Choisir ${product.name} · ${euro.format(product.price)} <span aria-hidden="true">→</span>`;
  }

  let toastTimer;
  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2800);
  }

  function addToCart(id) {
    const product = products[id];
    if (!product) return;
    const cart = readCart();
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, quantity: 1 });
    if (saveCart(cart)) showToast(`${product.name} ajouté au panier.`);
  }

  function renderOrder(cart) {
    const container = document.querySelector("[data-cart-items]");
    if (!container) return;
    const validCart = cart.filter((item) => products[item.id]);
    container.replaceChildren();
    const empty = validCart.length === 0;
    if (empty) {
      const message = document.createElement("p");
      message.className = "cart-empty";
      message.append("Votre panier est encore silencieux. ");
      const link = document.createElement("a");
      link.href = "produit.html";
      link.textContent = "Trouvons votre son.";
      message.append(link);
      container.append(message);
    } else {
      validCart.forEach((item) => {
        const product = products[item.id];
        const row = document.createElement("article");
        row.className = "cart-item";
        const imageWrap = document.createElement("div");
        imageWrap.className = "cart-item-image";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";
        imageWrap.append(image);

        const info = document.createElement("div");
        info.className = "cart-item-info";
        const name = document.createElement("strong");
        name.textContent = product.name;
        const category = document.createElement("small");
        category.textContent = product.category;
        const quantity = document.createElement("div");
        quantity.className = "quantity-control";
        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", `Retirer un ${product.name} du panier`);
        decrease.dataset.qtyChange = "-1";
        decrease.dataset.productId = item.id;
        const quantityValue = document.createElement("span");
        quantityValue.textContent = String(item.quantity);
        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", `Ajouter un ${product.name} au panier`);
        increase.dataset.qtyChange = "1";
        increase.dataset.productId = item.id;
        quantity.append(decrease, quantityValue, increase);
        info.append(name, category, quantity);

        const end = document.createElement("div");
        end.className = "cart-item-end";
        const lineTotal = document.createElement("strong");
        lineTotal.textContent = euro.format(product.price * item.quantity);
        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.type = "button";
        remove.textContent = "Supprimer";
        remove.dataset.removeProduct = item.id;
        end.append(lineTotal, remove);
        row.append(imageWrap, info, end);
        container.append(row);
      });
    }
    const subtotal = validCart.reduce((sum, item) => sum + products[item.id].price * item.quantity, 0);
    const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 7;
    const subtotalElement = document.querySelector("[data-subtotal]");
    const shippingElement = document.querySelector("[data-shipping]");
    const totalElement = document.querySelector("[data-total]");
    const submit = document.querySelector("[data-checkout-submit]");
    if (subtotalElement) subtotalElement.textContent = euro.format(subtotal);
    if (shippingElement) shippingElement.textContent = subtotal === 0 ? "—" : shipping === 0 ? "Offerte" : euro.format(shipping);
    if (totalElement) totalElement.textContent = euro.format(subtotal + shipping);
    if (submit) submit.disabled = empty;
  }

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
      addToCart(addButton.dataset.addToCart);
      return;
    }
    const quantityButton = event.target.closest("[data-qty-change]");
    if (quantityButton) {
      const cart = readCart();
      const item = cart.find((entry) => entry.id === quantityButton.dataset.productId);
      if (!item) return;
      item.quantity += Number(quantityButton.dataset.qtyChange);
      saveCart(cart.filter((entry) => entry.quantity > 0));
      return;
    }
    const removeButton = event.target.closest("[data-remove-product]");
    if (removeButton) {
      saveCart(readCart().filter((item) => item.id !== removeButton.dataset.removeProduct));
      return;
    }
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      const label = menuToggle.querySelector(".sr-only");
      if (label) label.textContent = isOpen ? "Ouvrir le menu" : "Fermer le menu";
      primaryNav.classList.toggle("is-open", !isOpen);
    });
    primaryNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        const label = menuToggle.querySelector(".sr-only");
        if (label) label.textContent = "Ouvrir le menu";
        primaryNav.classList.remove("is-open");
      }
    });
  }

  const accountDialog = document.querySelector("[data-account-dialog]");
  const accountForm = document.querySelector("[data-account-form]");
  const accountToggle = document.querySelector("[data-account-toggle]");
  let creatingAccount = false;
  document.querySelectorAll("[data-account-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (accountDialog && typeof accountDialog.showModal === "function") accountDialog.showModal();
    });
  });
  document.querySelector("[data-account-close]")?.addEventListener("click", () => accountDialog?.close());
  accountDialog?.addEventListener("click", (event) => {
    if (event.target === accountDialog) accountDialog.close();
  });
  accountToggle?.addEventListener("click", () => {
    creatingAccount = !creatingAccount;
    const title = document.querySelector("[data-account-title]");
    const intro = document.querySelector("[data-account-intro]");
    const submit = document.querySelector("[data-account-submit]");
    const password = document.querySelector("#account-password");
    const status = document.querySelector("[data-account-status]");
    if (title) title.textContent = creatingAccount ? "Bienvenue à bord." : "Ravi de vous revoir.";
    if (intro) intro.textContent = creatingAccount ? "Créez votre espace Probeats en quelques secondes." : "Connectez-vous pour retrouver vos commandes.";
    if (submit) submit.innerHTML = creatingAccount ? "Créer mon compte <span aria-hidden=\"true\">→</span>" : "Se connecter <span aria-hidden=\"true\">→</span>";
    if (password) password.autocomplete = creatingAccount ? "new-password" : "current-password";
    if (accountToggle) accountToggle.innerHTML = creatingAccount ? "Déjà un compte ? <strong>Se connecter</strong>" : "Pas encore de compte ? <strong>Créer un compte</strong>";
    if (status) status.textContent = "";
  });
  accountForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("[data-account-status]");
    if (status) status.textContent = creatingAccount ? "Votre compte de démonstration est prêt." : "Connexion de démonstration réussie.";
  });

  const reviewList = [
    { quote: "« J’ai l’impression de redécouvrir mes morceaux préférés. Et je peux le porter toute la journée. »", name: "Camille R.", detail: "Utilisatrice du Pro One · Paris", initial: "C" },
    { quote: "« Un son clair et enveloppant, avec une autonomie qui tient vraiment la distance. »", name: "Mathis L.", detail: "Utilisateur du Pro One · Lyon", initial: "M" },
    { quote: "« Simple à utiliser, agréable à porter et vraiment immersif. Il ne me quitte plus. »", name: "Sarah D.", detail: "Utilisatrice du Pro One · Lille", initial: "S" }
  ];
  let reviewIndex = 0;
  function updateReview() {
    const review = reviewList[reviewIndex];
    const quote = document.querySelector("[data-review-quote]");
    const name = document.querySelector("[data-review-name]");
    const detail = document.querySelector("[data-review-detail]");
    const avatar = document.querySelector(".review-avatar");
    const progress = document.querySelector("[data-review-progress]");
    if (quote) quote.textContent = review.quote;
    if (name) name.textContent = review.name;
    if (detail) detail.textContent = review.detail;
    if (avatar) avatar.textContent = review.initial;
    if (progress) progress.style.transform = `translateX(${reviewIndex * 100}%)`;
  }
  document.querySelector("[data-review-prev]")?.addEventListener("click", () => {
    reviewIndex = (reviewIndex + reviewList.length - 1) % reviewList.length;
    updateReview();
  });
  document.querySelector("[data-review-next]")?.addEventListener("click", () => {
    reviewIndex = (reviewIndex + 1) % reviewList.length;
    updateReview();
  });

  document.querySelector("[data-contact-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("[data-contact-status]");
    if (status) status.textContent = "Démo uniquement : votre message n’a pas été envoyé (aucun service d’envoi n’est connecté).";
    event.currentTarget.reset();
  });

  document.querySelector("[data-checkout-form]")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const cart = readCart();
    const status = document.querySelector("[data-checkout-status]");
    if (!cart.length) {
      if (status) status.textContent = "Votre panier est vide. Ajoutez un produit avant de continuer.";
      return;
    }
    if (status) status.textContent = "Simulation terminée : aucune commande n’a été enregistrée et aucun paiement réel n’a été effectué.";
    saveCart([]);
    event.currentTarget.reset();
  });

  renderProductDetails();
  updateCartCount(readCart());
  renderOrder(readCart());
})();
