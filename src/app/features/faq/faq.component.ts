import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb">
          <a routerLink="/">Accueil</a>
          <i class="fas fa-chevron-right"></i>
          <span class="current">FAQ</span>
        </nav>
      </div>
    </div>
    
    <div class="container section-padding" style="max-width: 800px;">
      <h1 class="section-title text-center">Questions Fréquentes</h1>
      <p class="text-center" style="margin-bottom: 3rem; color: var(--text-secondary);">
        Retrouvez les réponses aux questions les plus posées par nos clients.
      </p>
      
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <div style="background: white; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-question-circle" style="color: var(--primary);"></i> Quels sont vos délais de livraison ?
          </h3>
          <p style="color: var(--text-secondary); margin: 0; font-size: 0.95rem;">
            Nous livrons généralement sous 24 à 48 heures à Abidjan. Pour l'intérieur du pays, les délais peuvent varier de 2 à 4 jours ouvrés.
          </p>
        </div>

        <div style="background: white; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-question-circle" style="color: var(--primary);"></i> Comment puis-je payer ma commande ?
          </h3>
          <p style="color: var(--text-secondary); margin: 0; font-size: 0.95rem;">
            Nous acceptons les paiements via Mobile Money (Orange, MTN, Wave, Moov) ainsi que le paiement en espèces à la livraison.
          </p>
        </div>

        <div style="background: white; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-question-circle" style="color: var(--primary);"></i> Les produits sont-ils adaptés aux peaux sensibles ?
          </h3>
          <p style="color: var(--text-secondary); margin: 0; font-size: 0.95rem;">
            Oui, nos gammes comme MOYAH sont formulées pour respecter tous les types de peaux. Si vous avez une condition particulière, n'hésitez pas à nous consulter avant achat.
          </p>
        </div>

        <div style="background: white; border: 1px solid var(--border-light); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.1rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-question-circle" style="color: var(--primary);"></i> Puis-je retourner un produit ?
          </h3>
          <p style="color: var(--text-secondary); margin: 0; font-size: 0.95rem;">
            Par mesure d'hygiène, nous n'acceptons les retours que pour les produits défectueux à la livraison ou ne correspondant pas à votre commande. Contactez le service client sous 24h.
          </p>
        </div>

      </div>

      <div class="text-center mt-5">
        <p>Vous ne trouvez pas la réponse à votre question ?</p>
        <a routerLink="/contact" class="btn btn-outline-primary">Contactez-nous</a>
      </div>
    </div>
  `
})
export class FaqComponent {}
