import { html, render } from 'https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js';

export class FudieFormControl extends HTMLElement {
  #shadow;
  #value = '';
  #focused = false;
  #disposables = [];

  constructor() {
    super();
    this.#shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['label', 'placeholder', 'disabled'];
  }

  connectedCallback() {
    const onFocusIn = () => {
      this.#focused = true;
      this.#render();
    };

    const onFocusOut = () => {
      this.#focused = false;
      this.#render();
    };

    this.#shadow.addEventListener('focusin', onFocusIn);
    this.#shadow.addEventListener('focusout', onFocusOut);
    this.#disposables.push(() => this.#shadow.removeEventListener('focusin', onFocusIn));
    this.#disposables.push(() => this.#shadow.removeEventListener('focusout', onFocusOut));

    this.#render();
  }

  disconnectedCallback() {
    this.#disposables.forEach(dispose => dispose());
    this.#disposables = [];
  }

  attributeChangedCallback() {
    this.#render();
  }

  get value() {
    return this.#value;
  }

  set value(value) {
    this.#value = value ?? '';
    this.#render();
  }

  get label() {
    return this.getAttribute('label') ?? 'Campo';
  }

  get placeholder() {
    return this.getAttribute('placeholder') ?? '';
  }

  get disabled() {
    return this.hasAttribute('disabled');
  }

  #handleInput(event) {
    this.#value = event.target.value;

    this.dispatchEvent(new CustomEvent('value-change', {
      bubbles: true,
      composed: true,
      detail: {
        value: this.#value
      }
    }));

    this.#render();
  }

  #template() {
    return html`
      <style>
        :host {
          display: block;
          font-family: system-ui, sans-serif;
          max-width: 360px;
        }

        .field {
          display: grid;
          gap: .45rem;
        }

        label {
          font-weight: 700;
          color: #0f172a;
        }

        input {
          width: 100%;
          box-sizing: border-box;
          padding: .7rem .8rem;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          font: inherit;
        }

        input:focus {
          outline: 2px solid #93c5fd;
          border-color: #2563eb;
        }

        input:disabled {
          background: #f1f5f9;
          color: #94a3b8;
          cursor: not-allowed;
        }

        small {
          color: #64748b;
        }

        small[active] {
          color: #2563eb;
          font-weight: 600;
        }
      </style>

      <div class="field">
        <label>${this.label}</label>

        <input
          .value=${this.#value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          @input=${event => this.#handleInput(event)}
        >

        <small ?active=${this.#focused}>${this.#value.length} caracteres</small>
      </div>
    `;
  }

  #render() {
    render(this.#template(), this.#shadow);
  }
}

customElements.define('fudie-form-control', FudieFormControl);
