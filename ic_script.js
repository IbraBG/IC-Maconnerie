document.addEventListener('DOMContentLoaded', () => {

    // --- Fonction de Tracking GA4 ---
    // Cette fonction vérifie si gtag existe et envoie l'événement
    function trackEvent(eventName, eventParams = {}) {
        if (typeof gtag === 'function') {
            gtag('event', eventName, eventParams);
            console.log(`GA4 Event Sent: ${eventName}`, eventParams); // Pour le débogage
        }
    }


    // =======================================================
    // 1. Tracking des Clics sur les CTA primaires
    // =======================================================
    
    // Suivi des boutons "Devis" (CTA principal)
    const devisButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .cta-finale-section .link');
    devisButtons.forEach(button => {
        // Exclut le bouton "Envoyer" du formulaire pour le traiter séparément à la soumission
        if (!button.classList.contains('btn-submit')) {
            button.addEventListener('click', (e) => {
                trackEvent('cta_devis_click', {
                    cta_location: e.target.closest('section') ? e.target.closest('section').className : 'header',
                    cta_text: e.target.textContent.trim().substring(0, 50)
                });
            });
        }
    });


    // =======================================================
    // 2. Tracking et Capture de la Soumission de Formulaire (Le plus important)
    // =======================================================
    
    const devisForm = document.querySelector('.devis-form');

    if (devisForm) {
        devisForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Empêche la soumission normale pour la simulation/tracking

            // ----------------------------------------------------------------
            // 🚨 SIMULATION DE LA VALIDATION DU FORMULAIRE 🚨
            // Dans un environnement réel, le code de soumission au serveur (fetch/AJAX)
            // irait ici. Si le serveur renvoie SUCCÈS, on envoie le tracking.
            // ----------------------------------------------------------------
            
            // 1. Récupération des données du formulaire
            const formData = new FormData(this);
            const email = formData.get('email');
            const projectType = formData.get('type-projet');

            // 2. Envoi de l'événement de Conversion à GA4
            trackEvent('lead_form_submit', {
                form_name: 'devis_principal',
                project_type: projectType,
                // NE PAS ENVOYER L'EMAIL DIRECTEMENT À GA4 (RGPD) !
                // On peut envoyer un hash de l'email pour le matching si nécessaire,
                // mais pour le tracking simple, on utilise d'autres paramètres.
            });
            
            // 3. Enregistrement de l'Email dans un Système CRM/Marketing (Optionnel, mais vital)
            // Vous devriez envoyer l'email et les autres données à un endpoint (votre serveur ou outil CRM) ici.
            // Exemple (conceptuel) :
            // sendToCrm(formData); 
            
            // 4. Affichage d'un message de succès et nettoyage
            alert("Votre demande de devis a été envoyée avec succès !");
            this.reset(); // Réinitialise le formulaire
            
            // 5. Redirection ou action post-soumission
            // window.location.href = "/merci.html"; // Décommenter pour une page de remerciement dédiée
        });
    }
    // Dans script.js:
    function trackEvent(eventName, eventParams = {}) {
    if (typeof gtag === 'function') {
        gtag('event', eventName, eventParams);
    }
    // 👇 CONSOLE LOG TRÈS IMPORTANT POUR LE DÉBOGAGE LOCAL
    console.log(`GA4 Event Sent: ${eventName}`, eventParams); 
     }
    /**
     * Fonction pour initialiser un carrousel par défilement (scroll).
     * @param {string} selectorGrid - Sélecteur CSS du conteneur défilable (e.g., '.realisations-grid').
     * @param {string} selectorPrev - Sélecteur CSS du bouton 'précédent'.
     * @param {string} selectorNext - Sélecteur CSS du bouton 'suivant'.
     */
    function setupCarousel(selectorGrid, selectorPrev, selectorNext) {
        const grid = document.querySelector(selectorGrid);
        const prevButton = document.querySelector(selectorPrev);
        const nextButton = document.querySelector(selectorNext);

        if (!grid || !prevButton || !nextButton) {
            // console.warn(`Carrousel non trouvé avec les sélecteurs: ${selectorGrid}`);
            return;
        }

        const scrollStep = 20; // Le 'gap' CSS

        prevButton.addEventListener('click', () => {
            const firstItem = grid.querySelector(':scope > *');
            if (firstItem) {
                // Calcule la largeur d'une carte + le gap
                const scrollAmount = firstItem.offsetWidth + scrollStep; 
                grid.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            }
        });

        nextButton.addEventListener('click', () => {
            const firstItem = grid.querySelector(':scope > *');
            if (firstItem) {
                // Calcule la largeur d'une carte + le gap
                const scrollAmount = firstItem.offsetWidth + scrollStep;
                grid.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }
        });
    }

    // --- Initialisation des Carrousels de la page principale (index.html) ---
    setupCarousel(
        '.realisations-section .realisations-grid',
        '.realisations-section .prev-realisations',
        '.realisations-section .next-realisations'
    );

    setupCarousel(
        '.avis-clients-section .testimonial-card-wrapper',
        '.avis-clients-section .prev-avis',
        '.avis-clients-section .next-avis'
    );

    // --- Initialisation des Carrousels de la page Réalisations (realisations.html) ---
    // Projet 1 Galerie
    setupCarousel(
        '#projet-facade .projet-gallery',
        '#projet-facade .prev-galerie-1',
        '#projet-facade .next-galerie-1'
    );

    // Projet 2 Galerie
    setupCarousel(
        '#projet-terrasse .projet-gallery',
        '#projet-terrasse .prev-galerie-2',
        '#projet-terrasse .next-galerie-2'
    );


    // =======================================================
    // 2. Gestion du Menu de Navigation Mobile (Inchangé)
    // =======================================================

    const menuButton = document.querySelector('.menu-button');
    const mainNav = document.querySelector('.main-nav');

    if (menuButton && mainNav) {
        menuButton.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuButton.textContent = mainNav.classList.contains('active') ? 'Fermer' : 'Menu';
        });

        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    menuButton.textContent = 'Menu';
                }
            });
        });
    }

});