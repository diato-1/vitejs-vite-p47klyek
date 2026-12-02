import './style.css';

document.querySelector('#app').innerHTML = `
  <header class="header">
    <a class="logo" href="#">VYRO<span>K</span>A</a>
    <nav>
      <a href="#">Accueil</a>
      <a href="#">Explorer</a>
      <a href="#">Vendre</a>
    </nav>
    <div class="header-actions">
      <button class="login">Se connecter</button>
      <button class="signup">Créer un compte</button>
    </div>
  </header>

  <main>
    <section class="hero">
      <p class="tag">LE MARCHÉ QUI VOUS RAPPROCHE</p>
      <h1>Donnez une seconde vie<br>à vos <span>bonnes trouvailles.</span></h1>
      <p class="subtitle">
        Achetez et vendez facilement près de chez vous.
        Découvrez des annonces et trouvez votre bonheur.
      </p>

      <div class="search">
        <input id="searchInput" type="text"
          placeholder="Que recherchez-vous ?">
        <button id="searchButton">Rechercher</button>
      </div>
    </section>

    <section class="categories">
      <h2>Explorer les catégories</h2>
      <div class="category-grid">
        <button class="category">📱<span>Électronique</span></button>
        <button class="category">👕<span>Mode</span></button>
        <button class="category">🏠<span>Maison</span></button>
        <button class="category">🚗<span>Véhicules</span></button>
        <button class="category">⚽<span>Sports</span></button>
        <button class="category">🎮<span>Jeux vidéo</span></button>
      </div>
    </section>

    <section class="listings">
      <div class="section-heading">
        <div>
          <p class="tag">LES BONNES AFFAIRES</p>
          <h2>Annonces récentes</h2>
        </div>
        <button class="see-all">Tout explorer →</button>
      </div>

      <div class="listing-grid">
        <article class="listing">
          <div class="product-image">📱</div>
          <div class="listing-info">
            <span class="product-category">Électronique</span>
            <h3>Smartphone</h3>
            <p class="price">À découvrir</p>
            <p class="location">📍 Dakar</p>
          </div>
        </article>

        <article class="listing">
          <div class="product-image">👟</div>
          <div class="listing-info">
            <span class="product-category">Mode</span>
            <h3>Baskets</h3>
            <p class="price">À découvrir</p>
            <p class="location">📍 Dakar</p>
          </div>
        </article>

        <article class="listing">
          <div class="product-image">🎮</div>
          <div class="listing-info">
            <span class="product-category">Jeux vidéo</span>
            <h3>Console de jeux</h3>
            <p class="price">À découvrir</p>
            <p class="location">📍 Dakar</p>
          </div>
        </article>
      </div>
    </section>
  </main>

  <footer>© 2026 VYROKA — Achetez. Vendez. Échangez.</footer>
`;

document.querySelector('#searchButton').addEventListener('click', () => {
  const value = document.querySelector('#searchInput').value.trim();
  alert(value ? 'Recherche : ' + value : 'Écris ce que tu recherches !');
});

// Bouton Se connecter
document.querySelector('.login').addEventListener('click', () => {
  alert('Connexion VYROKA bientôt disponible !');
});

// Bouton Créer un compte
document.querySelector('.signup').addEventListener('click', () => {
  alert('Inscription VYROKA bientôt disponible !');
});

// Catégories VYROKA
document.querySelectorAll('.category').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.querySelector('span').textContent;
    alert('Catégorie sélectionnée : ' + category);
  });
});

// Bouton Tout explorer
document.querySelector('.see-all').addEventListener('click', () => {
  alert('Toutes les annonces VYROKA arrivent !');
});

import { supabase } from '../supabase.js';

supabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    console.error('Erreur Supabase :', error.message);
  } else {
    console.log('Connexion Supabase OK !', data);
  }
});