/**
 * PricingCard — builds one pricing card from a plan object.
 *
 * Required plan fields: title, price, features
 * Optional plan fields: currency, period, buttonText, onClick
 *
 * Example:
 *   new PricingCard({
 *     title: 'Basic Plan',
 *     price: 9.99,
 *     features: ['1 GB Storage', 'Basic Support'],
 *   }).mount('#pricing-cards');
 */
class PricingCard {
  static instanceCount = 0;

  constructor(plan) {
    this.validatePlan(plan);

    this.title = plan.title;
    this.price = plan.price;
    this.currency = plan.currency ?? '$';
    this.period = plan.period ?? 'per month';
    this.features = plan.features;
    this.buttonText = plan.buttonText ?? 'Start Trial';
    this.onClick = plan.onClick;
    this.id = `pricing-card-${PricingCard.instanceCount += 1}`;
  }

  /** Make sure the plan object has the required data. */
  validatePlan(plan) {
    if (!plan?.title) {
      throw new Error('PricingCard requires a title.');
    }

    if (plan.price === undefined || plan.price === null) {
      throw new Error('PricingCard requires a price.');
    }

    if (!Array.isArray(plan.features) || plan.features.length === 0) {
      throw new Error('PricingCard requires at least one feature.');
    }
  }

  /** Format the price for display (example: 9.99 -> "$9.99"). */
  formatPrice() {
    if (typeof this.price === 'number') {
      return `${this.currency}${this.price.toFixed(2)}`;
    }

    const value = String(this.price);
    return value.startsWith(this.currency) ? value : `${this.currency}${value}`;
  }

  /** Create the plan title heading. */
  createTitle() {
    const title = document.createElement('h2');
    title.id = `${this.id}-title`;
    title.className = 'pricing-card__title';
    title.textContent = this.title;
    return title;
  }

  /** Create the price line. */
  createPrice() {
    const price = document.createElement('p');
    price.className = 'pricing-card__price';

    const label = document.createElement('span');
    label.className = 'visually-hidden';
    label.textContent = 'Price: ';

    const slash = document.createElement('span');
    slash.setAttribute('aria-hidden', 'true');
    slash.textContent = ' / ';

    const period = document.createElement('span');
    period.className = 'pricing-card__period';
    period.textContent = this.period;

    price.append(label, this.formatPrice(), slash, period);
    return price;
  }

  /** Create the feature list. */
  createFeaturesList() {
    const heading = document.createElement('h3');
    heading.className = 'visually-hidden';
    heading.textContent = 'Included features';

    const list = document.createElement('ul');
    list.className = 'pricing-card__features';

    this.features.forEach((feature) => {
      const item = document.createElement('li');
      item.className = 'pricing-card__feature';
      item.textContent = feature;
      list.appendChild(item);
    });

    return { heading, list };
  }

  /** Create the action button. */
  createButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pricing-card__button';
    button.textContent = this.buttonText;
    button.setAttribute('aria-label', `${this.buttonText} for ${this.title}`);

    if (typeof this.onClick === 'function') {
      button.addEventListener('click', this.onClick);
    }

    return button;
  }

  /** Build the full card element. */
  render() {
    const card = document.createElement('section');
    card.className = 'pricing-card';
    card.setAttribute('aria-labelledby', `${this.id}-title`);

    const { heading, list } = this.createFeaturesList();

    card.append(
      this.createTitle(),
      this.createPrice(),
      heading,
      list,
      this.createButton(),
    );

    return card;
  }

  /**
   * Add the card to the page.
   * @param {string|Element} target - CSS selector or DOM element
   */
  mount(target) {
    const container = typeof target === 'string'
      ? document.querySelector(target)
      : target;

    if (!container) {
      throw new Error('PricingCard mount target not found.');
    }

    container.appendChild(this.render());
    return this;
  }
}

window.PricingCard = PricingCard;
