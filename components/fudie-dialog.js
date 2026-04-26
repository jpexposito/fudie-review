import { html, render } from 'https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js';

export class FudieDialog extends HTMLElement {
  #shadow;
  #open = false;
  #disposables = [];

  constructor() {
    super();
    this.#shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const onKeyDown = event => {
      if (event.key === 'Escape' && this.#open) {
        this.close();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    this.#disposables.push(() => document.removeEventListener('keydown', onKeyDown));

    this.#render();
  }

  disconnectedCallback() {
    this.#disposables.forEach(dispose => dispose());
    this.#disposables = [];
  }

  open() {
    this.#open = true;
    this.#render();

    this.dispatchEvent(new CustomEvent('dialog-opened', {
      bubbles: true,
      composed: true
    }));
  }

  close() {
    this.#open = false;
    this.#render();

    this.dispatchEvent(new CustomEvent('dialog-closed', {
      bubbles: true,
      composed: true
    }));
  }

  #template() {
    return html`
      <style>
        :host {
          font-family: system-ui, sans-serif;
        }

        .trigger {
          cursor: pointer;
          border: 0;
          background: #2563eb;
          color: white;
          border-radius: 10px;
          padding: .7rem 1rem;
          font: inherit;
          font-weight: 700;
        }

        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, .55);
          display: grid;
          place-items: center;
          z-index: 1000;
        }

        .dialog {
          background: white;
          color: #0f172a;
          padding: 1rem;
          border-radius: 16px;
          min-width: 320px;
          max-width: 520px;
          box-shadow: 0 20px 50px rgba(15, 23, 42, .35);
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .title {
          font-weight: 800;
          font-size: 1.1rem;
        }

        .close {
          cursor: pointer;
          border: 1px solid #cbd5e1;
          background: white;
          border-radius: 8px;
          padding: .4rem .65rem;
        }

        [hidden] {
          display: none;
        }
      </style>

      <button type="button" class="trigger" @click=${() => this.open()}>
        <slot name="trigger">Abrir diálogo</slot>
      </button>

      <div class="backdrop" ?hidden=${!this.#open} @click=${() => this.close()}>
        <section
          class="dialog"
          role="dialog"
          aria-modal="true"
          @click=${event => event.stopPropagation()}
        >
          <div class="header">
            <span class="title"><slot name="title">Título</slot></span>
            <button type="button" class="close" @click=${() => this.close()}>
              Cerrar
            </button>
          </div>

          <div class="content">
            <slot></slot>
          </div>
        </section>
      </div>
    `;
  }

  #render() {
    render(this.#template(), this.#shadow);
  }
}

customElements.define('fudie-dialog', FudieDialog);
