import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb">
          <a href="/">Accueil</a>
          <i class="fas fa-chevron-right"></i>
          <span class="current">Contact</span>
        </nav>
      </div>
    </div>
    <div class="container section-padding">
      <h1 class="section-title">Contactez-nous</h1>
      <p class="text-center" style="max-width:600px; margin:0 auto 3rem;">
        Nous sommes là pour vous aider ! Vous avez une question sur un produit ou une commande ? N'hésitez pas à nous écrire.
      </p>
      
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 3rem; max-width: 900px; margin: 0 auto;">
        <div>
          <h3>Nos Coordonnées</h3>
          <ul style="list-style:none; padding:0; margin-top:1.5rem; display:flex; flex-direction:column; gap:1rem;">
            <li><i class="fas fa-map-marker-alt" style="color:var(--primary); width:24px;"></i> Abidjan, Côte d'Ivoire</li>
            <li><i class="fas fa-phone" style="color:var(--primary); width:24px;"></i> +225 07 00 00 00 00</li>
            <li><i class="fas fa-envelope" style="color:var(--primary); width:24px;"></i> contact&#64;adbservices.ci</li>
            <li><i class="fab fa-whatsapp" style="color:var(--success); width:24px;"></i> Assistance WhatsApp 24/7</li>
          </ul>
        </div>
        
        <form style="display:flex; flex-direction:column; gap:1rem;">
          <div>
            <label class="form-label">Nom complet</label>
            <input type="text" class="form-control" placeholder="Votre nom">
          </div>
          <div>
            <label class="form-label">Email</label>
            <input type="email" class="form-control" placeholder="votre@email.com">
          </div>
          <div>
            <label class="form-label">Message</label>
            <textarea class="form-control" rows="5" placeholder="Comment pouvons-nous vous aider ?"></textarea>
          </div>
          <button type="button" class="btn btn-primary mt-2">Envoyer le message</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-label { display:block; margin-bottom:0.5rem; font-weight:600; font-size:0.875rem; }
  `]
})
export class ContactComponent {}
