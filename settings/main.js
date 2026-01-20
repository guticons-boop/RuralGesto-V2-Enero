class FormInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const label = this.getAttribute('label');
    const name = this.getAttribute('name');
    const type = this.getAttribute('type') || 'text';
    this.shadowRoot.innerHTML = `
      <style>
        .form-group {
          display: flex;
          flex-direction: column;
        }
        label {
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          margin-bottom: 6px;
          text-transform: uppercase;
        }
        input {
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        input:focus {
          outline: none;
          border-color: #fb7185;
          box-shadow: 0 0 0 3px rgba(251, 113, 133, 0.2);
        }
      </style>
      <div class="form-group">
        <label for="${name}">${label}</label>
        <input type="${type}" id="${name}" name="${name}">
      </div>
    `;
  }
}

class CompanyInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <fieldset>
        <legend>Información de la Empresa</legend>
        <form-input label="Nombre de la Compañía o Casa" name="company_name"></form-input>
        <form-input label="Nombre S.L. (si aplica)" name="sl_name"></form-input>
        <form-input label="CIF (si aplica)" name="cif"></form-input>
      </fieldset>
    `;
  }
}

class OwnerInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <fieldset>
        <legend>Datos del Titular</legend>
        <form-input label="Nombre del Titular" name="owner_name"></form-input>
        <form-input label="DNI del Titular" name="owner_dni"></form-input>
      </fieldset>
    `;
  }
}

class PropertyInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <fieldset>
        <legend>Detalles de la Propiedad</legend>
        <form-input label="Número de Propiedades" name="property_count" type="number"></form-input>
        <div id="property-names-container"></div>
        <form-input label="Dirección del Alojamiento" name="property_address"></form-input>
        <form-input label="Número de Licencia" name="license_number"></form-input>
      </fieldset>
    `;
  }

  addEventListeners() {
    const propertyCountInput = this.shadowRoot.querySelector('form-input[name="property_count"]');
    if (propertyCountInput && propertyCountInput.shadowRoot) {
      const input = propertyCountInput.shadowRoot.querySelector('input');
      input.addEventListener('input', () => this.generatePropertyFields(input.value));
    }
  }

  generatePropertyFields(count) {
    const container = this.shadowRoot.getElementById('property-names-container');
    container.innerHTML = '';
    for (let i = 1; i <= count; i++) {
      const propertyNameInput = document.createElement('form-input');
      propertyNameInput.setAttribute('label', `Nombre de la Propiedad ${i}`);
      propertyNameInput.setAttribute('name', `property_name_${i}`);
      container.appendChild(propertyNameInput);
    }
  }
}


customElements.define('form-input', FormInput);
customElements.define('company-info', CompanyInfo);
customElements.define('owner-info', OwnerInfo);
customElements.define('property-info', PropertyInfo);

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('settings-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('Datos guardados:', data);
    alert('¡Cambios guardados con éxito!');
  });
});
