import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb">
          <a routerLink="/">Accueil</a>
          <i class="fas fa-chevron-right"></i>
          <span class="current">À Propos</span>
        </nav>
      </div>
    </div>
    
    <div class="container section-padding" style="max-width: 800px;">
      <h1 class="section-title text-center">À Propos d'ADB Services</h1>
      <p class="text-center" style="font-size: 1.1rem; color: var(--text-secondary); margin-bottom: 3rem;">
        Votre partenaire de confiance pour des soins cosmétiques de qualité en Côte d'Ivoire.
      </p>

      <div style="margin-bottom: 2rem;">
        <h3>Notre Mission</h3>
        <p>ADB Services a été fondée avec une mission claire : rendre accessible des produits de beauté et de soins de la peau exceptionnels. Nous croyons que chaque individu mérite des produits qui respectent sa peau et subliment sa beauté naturelle.</p>
      </div>

      <div style="margin-bottom: 2rem;">
        <h3>La Gamme MOYAH</h3>
        <p>En partenariat exclusif avec la marque MOYAH, nous distribuons une ligne complète de savons gommants, d'huiles hydratantes et de parfums. Ces produits sont formulés pour répondre spécifiquement aux besoins des peaux africaines.</p>
      </div>

      <div style="background: var(--bg-light); padding: 2rem; border-radius: var(--radius-lg); margin-top: 3rem; text-align: center;">
        <h3 style="margin-bottom: 1rem;">Pourquoi nous choisir ?</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; text-align: left; margin-top: 1.5rem;">
          <div>
            <i class="fas fa-gem" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
            <h4 style="font-size: 1rem;">Qualité Premium</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Produits rigoureusement sélectionnés.</p>
          </div>
          <div>
            <i class="fas fa-truck" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
            <h4 style="font-size: 1rem;">Livraison Rapide</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Livraison express à Abidjan et partout en CI.</p>
          </div>
          <div>
            <i class="fas fa-headset" style="color: var(--primary); font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
            <h4 style="font-size: 1rem;">Service Client</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">Une équipe dédiée à votre satisfaction.</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AboutComponent {}
