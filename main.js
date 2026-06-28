/**
 * Plan data — edit this array to add, remove, or change pricing cards.
 */
const plans = [
  {
    title: 'Basic Plan',
    price: 9.99,
    features: [
      '1 GB Storage',
      'Basic Support',
      'All Core Features',
    ],
    onClick: () => alert('Starting Basic Plan trial'),
  },
  {
    title: 'Pro Plan',
    price: 19.99,
    features: [
      '10 GB Storage',
      'Priority Support',
      'All Core Features',
      'Advanced Analytics',
    ],
    buttonText: 'Get Pro',
  },
];

/**
 * Render every plan as a pricing card inside a container.
 * @param {Array} plans - List of plan objects
 * @param {string} containerSelector - Where to insert the cards
 */
function renderPricingCards(plans, containerSelector) {
  plans.forEach((plan) => {
    new PricingCard(plan).mount(containerSelector);
  });
}

renderPricingCards(plans, '#pricing-cards');
