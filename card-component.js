/**
 * Reusable Card Component
 * Creates attractive pricing cards with customizable content
 */
class PricingCard {
    constructor(options) {
        this.title = options.title || 'Plan';
        this.price = options.price || '$0';
        this.period = options.period || 'per month';
        this.features = options.features || [];
        this.buttonText = options.buttonText || 'Get Started';
        this.buttonColor = options.buttonColor || 'gradient';
        this.accentColor = options.accentColor || '#667eea';
    }

    render() {
        return `
            <div class="card" style="--accent-color: ${this.accentColor}">
                <h2 class="card-title">${this.title}</h2>
                <div class="card-price">${this.price}</div>
                <div class="card-period">${this.period}</div>
                
                <ul class="card-features">
                    ${this.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                
                <button class="card-button ${this.buttonColor}">${this.buttonText}</button>
            </div>
        `;
    }

    // Static method to create multiple cards
    static createCardGrid(cards, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const gridHTML = cards.map(card => {
            const cardInstance = new PricingCard(card);
            return cardInstance.render();
        }).join('');

        container.innerHTML = gridHTML;
    }
}

// Example usage and demo
document.addEventListener('DOMContentLoaded', function() {
    // Example card data
    const cardData = [
        {
            title: 'Basic Plan',
            price: '$9.99',
            period: 'per month',
            features: [
                '1 GB Storage',
                'Basic Support',
                'All Core Features',
                'Email Notifications'
            ],
            buttonText: 'Start Trial',
            accentColor: '#667eea'
        },
        {
            title: 'Pro Plan',
            price: '$19.99',
            period: 'per month',
            features: [
                '10 GB Storage',
                'Priority Support',
                'Advanced Features',
                'API Access',
                'Custom Integrations'
            ],
            buttonText: 'Go Pro',
            accentColor: '#48bb78'
        },
        {
            title: 'Enterprise',
            price: '$49.99',
            period: 'per month',
            features: [
                'Unlimited Storage',
                '24/7 Support',
                'All Features',
                'Custom Solutions',
                'Dedicated Manager'
            ],
            buttonText: 'Contact Sales',
            accentColor: '#ed8936'
        }
    ];

    // Create the card grid
    PricingCard.createCardGrid(cardData, 'card-container');
});
