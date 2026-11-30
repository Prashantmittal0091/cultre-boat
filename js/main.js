/**
 * Cultre Boat — Main Application Entry Point
 * --------------------------------------------------------------------------
 * Bootstraps shared navigation/modal behavior, scroll animations, and
 * page-specific modules based on DOM presence.
 */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.CultreBoat.initNavigation === 'function') {
    window.CultreBoat.initNavigation();
  }

  if (document.getElementById('roster-grid') && typeof window.CultreBoat.initPortfolio === 'function') {
    window.CultreBoat.initPortfolio();
  }

  if (document.getElementById('design-gallery') && typeof window.CultreBoat.initDesignLightbox === 'function') {
    window.CultreBoat.initDesignLightbox();
  }

  if (typeof window.CultreBoat.initAnimations === 'function') {
    window.CultreBoat.initAnimations();
  }
});
