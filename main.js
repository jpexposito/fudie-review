import './components/fudie-calendar.js';
import './components/fudie-form-control.js';
import './components/fudie-dialog.js';

const output = document.querySelector('#output');
const formControl = document.querySelector('fudie-form-control');
const calendar = document.querySelector('fudie-calendar');
const dialog = document.querySelector('fudie-dialog');

formControl.value = 'Alumno';

formControl.addEventListener('value-change', event => {
  output.textContent = `Texto introducido: ${event.detail.value}`;
});

calendar.addEventListener('date-selected', event => {
  output.textContent = `Fecha seleccionada: ${event.detail.date}`;
});

dialog.addEventListener('dialog-opened', () => {
  output.textContent = 'Diálogo abierto';
});

dialog.addEventListener('dialog-closed', () => {
  output.textContent = 'Diálogo cerrado';
});
