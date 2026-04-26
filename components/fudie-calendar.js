import { html, render } from 'https://cdn.jsdelivr.net/npm/lit-html@3/lit-html.js';
import { repeat } from 'https://cdn.jsdelivr.net/npm/lit-html@3/directives/repeat.js';

export class FudieCalendar extends HTMLElement {
  #shadow;
  #currentDate = new Date();
  #selectedDate = null;
  #disposables = [];

  constructor() {
    super();
    this.#shadow = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    if (!this.hasAttribute('tabindex')) {
      this.setAttribute('tabindex', '0');
    }

    const onKeyDown = event => {
      if (event.key === 'ArrowLeft') {
        this.#changeMonth(-1);
      }

      if (event.key === 'ArrowRight') {
        this.#changeMonth(1);
      }
    };

    this.addEventListener('keydown', onKeyDown);
    this.#disposables.push(() => this.removeEventListener('keydown', onKeyDown));

    this.#render();
  }

  disconnectedCallback() {
    this.#disposables.forEach(dispose => dispose());
    this.#disposables = [];
  }

  #changeMonth(offset) {
    this.#currentDate = new Date(
      this.#currentDate.getFullYear(),
      this.#currentDate.getMonth() + offset,
      1
    );
    this.#render();
  }

  #selectDate(date) {
    this.#selectedDate = date;

    this.dispatchEvent(new CustomEvent('date-selected', {
      bubbles: true,
      composed: true,
      detail: {
        date: this.#formatDate(date)
      }
    }));

    this.#render();
  }

  #formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  #getCalendarCells() {
    const year = this.#currentDate.getFullYear();
    const month = this.#currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const totalDays = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;
    const cells = [];

    for (let index = 0; index < startOffset; index += 1) {
      cells.push({
        key: `empty-start-${index}`,
        date: null
      });
    }

    for (let day = 1; day <= totalDays; day += 1) {
      const date = new Date(year, month, day);
      cells.push({
        key: this.#formatDate(date),
        date
      });
    }

    while (cells.length % 7 !== 0) {
      cells.push({
        key: `empty-end-${cells.length}`,
        date: null
      });
    }

    return cells;
  }

  #template() {
    const monthName = this.#currentDate.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric'
    });

    const cells = this.#getCalendarCells();

    return html`
      <style>
        :host {
          display: block;
          font-family: system-ui, sans-serif;
          outline: none;
        }

        :host(:focus-visible) .calendar {
          box-shadow: 0 0 0 3px rgba(37, 99, 235, .2);
        }

        .calendar {
          border: 1px solid #dbe3ef;
          border-radius: 14px;
          padding: 1rem;
          max-width: 360px;
          background: #ffffff;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: .5rem;
          margin-bottom: 1rem;
        }

        .month {
          text-transform: capitalize;
          font-weight: 700;
          color: #0f172a;
        }

        .weekdays,
        .grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: .35rem;
        }

        .weekdays {
          margin-bottom: .35rem;
          color: #64748b;
          font-size: .8rem;
          text-align: center;
        }

        button {
          cursor: pointer;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
          border-radius: 8px;
          padding: .45rem;
        }

        button:hover {
          background: #f1f5f9;
        }

        .day[selected] {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
          font-weight: 700;
        }

        .empty-cell {
          min-height: 2.25rem;
        }

        .hint {
          margin-top: .75rem;
          color: #64748b;
          font-size: .8rem;
          text-align: center;
        }
      </style>

      <section class="calendar">
        <div class="header">
          <button type="button" @click=${() => this.#changeMonth(-1)}>Anterior</button>
          <span class="month">${monthName}</span>
          <button type="button" @click=${() => this.#changeMonth(1)}>Siguiente</button>
        </div>

        <div class="weekdays">
          <span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>

        <div class="grid">
          ${repeat(
            cells,
            cell => cell.key,
            cell => {
              if (!cell.date) {
                return html`<span class="empty-cell" aria-hidden="true"></span>`;
              }

              const selected =
                this.#selectedDate &&
                this.#formatDate(cell.date) === this.#formatDate(this.#selectedDate);

              return html`
                <button
                  type="button"
                  class="day"
                  ?selected=${selected}
                  @click=${() => this.#selectDate(cell.date)}
                >
                  ${cell.date.getDate()}
                </button>
              `;
            }
          )}
        </div>

        <div class="hint">Usa las flechas izquierda y derecha para cambiar de mes.</div>
      </section>
    `;
  }

  #render() {
    render(this.#template(), this.#shadow);
  }
}

customElements.define('fudie-calendar', FudieCalendar);
