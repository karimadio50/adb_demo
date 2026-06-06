import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb">
          <a routerLink="/">Accueil</a>
          <i class="fas fa-chevron-right"></i>
          <span class="current">Le Mag'</span>
        </nav>
      </div>
    </div>
    
    <div class="container section-padding">
      <h1 class="section-title text-center">Le Mag' Beauté</h1>
      <p class="text-center" style="margin-bottom: 3rem; color: var(--text-secondary);">
        Astuces, conseils et tendances pour sublimer votre peau au quotidien.
      </p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem;">
        
        <article style="background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-light); overflow: hidden;">
          <div style="height: 200px; background: #eee;">
            <img src="assets/images/blog1.jpg" alt="Blog" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNlZWVlZWUiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBJbmRpc3BvbmlibGU8L3RleHQ+PC9zdmc+'">
          </div>
          <div style="padding: 1.5rem;">
            <span style="font-size: 0.75rem; color: var(--primary); font-weight: 700; text-transform: uppercase;">Conseils Beauté</span>
            <h3 style="font-size: 1.1rem; margin: 0.5rem 0;">Comment bien exfolier sa peau ?</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">
              L'exfoliation est une étape cruciale pour une peau éclatante. Découvrez notre guide pour utiliser nos savons gommants.
            </p>
            <a href="#" style="color: var(--dark); font-weight: 600; text-decoration: none; font-size: 0.875rem;">Lire la suite <i class="fas fa-arrow-right" style="font-size: 0.75rem; margin-left: 0.25rem;"></i></a>
          </div>
        </article>

        <article style="background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-light); overflow: hidden;">
          <div style="height: 200px; background: #eee;">
             <img src="assets/images/blog2.jpg" alt="Blog" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNlZWVlZWUiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBJbmRpc3BvbmlibGU8L3RleHQ+PC9zdmc+'">
          </div>
          <div style="padding: 1.5rem;">
            <span style="font-size: 0.75rem; color: var(--primary); font-weight: 700; text-transform: uppercase;">Nouveautés</span>
            <h3 style="font-size: 1.1rem; margin: 0.5rem 0;">Découvrez la gamme MOYAH</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 1rem;">
              Une présentation détaillée des ingrédients et des bienfaits de notre gamme phare pour hydrater et unifier le teint.
            </p>
            <a href="#" style="color: var(--dark); font-weight: 600; text-decoration: none; font-size: 0.875rem;">Lire la suite <i class="fas fa-arrow-right" style="font-size: 0.75rem; margin-left: 0.25rem;"></i></a>
          </div>
        </article>

      </div>
    </div>
  `
})
export class BlogComponent {}
