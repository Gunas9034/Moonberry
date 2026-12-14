const productChoice = document.getElementById('product-choice');
productChoice.addEventListener('change', () => {
  const url = new URL(productChoice.dataset.url, window.location.href);
  if (productChoice.value !== '__new__') url.searchParams.set('edit', productChoice.value);
  window.location.assign(url);
});

document.querySelectorAll('[data-new-field]').forEach(select => {
  const input = document.getElementById(select.dataset.newField);
  const group = document.getElementById(`${select.dataset.newField}_group`);
  const update = () => {
    const show = [...select.selectedOptions].some(option => option.value === '__new__');
    group.hidden = !show;
    input.required = show;
  };
  select.addEventListener('change', update);
  update();
});

document.querySelectorAll('select[data-searchable]').forEach(select => {
  const required = select.required;
  const label = document.querySelector(`label[for="${select.id}"]`);
  const wrapper = document.createElement('div');
  const chips = document.createElement('div');
  const input = document.createElement('input');
  const list = document.createElement('div');
  const status = document.createElement('div');
  const inputId = `${select.id}-search`;
  const listId = `${select.id}-options`;
  let matches = [];
  let active = -1;
  let dirty = false;

  wrapper.className = 'product-combobox';
  chips.className = 'product-combobox__selected';
  input.id = inputId;
  input.className = 'form-control form-select';
  input.type = 'text';
  input.placeholder = select.multiple ? 'Search and select filter IDs' : 'Click to search or select';
  input.autocomplete = 'off';
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', listId);
  if (required) input.setAttribute('aria-required', 'true');
  list.id = listId;
  list.className = 'product-combobox__list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', label.textContent.trim());
  if (select.multiple) list.setAttribute('aria-multiselectable', 'true');
  list.hidden = true;
  status.className = 'form-text';
  status.setAttribute('role', 'status');
  wrapper.append(chips, input, list, status);
  select.after(wrapper);
  label.htmlFor = inputId;
  select.required = false;
  select.style.display = 'none';

  function validate() {
    const empty = select.multiple ? !select.selectedOptions.length : !select.value;
    input.setCustomValidity(dirty ? 'Choose an option from the list.' : required && empty ? 'Choose an option.' : '');
  }

  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    status.textContent = '';
    active = -1;
  }

  function updateChips() {
    chips.replaceChildren();
    if (!select.multiple) return;
    for (const option of select.selectedOptions) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'product-combobox__chip';
      chip.textContent = `${option.textContent} ×`;
      chip.setAttribute('aria-label', `Remove ${option.textContent}`);
      chip.addEventListener('click', () => {
        option.selected = false;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        dirty = false;
        input.value = '';
        updateChips();
        validate();
        input.focus();
        render('');
      });
      chips.append(chip);
    }
  }

  function markActive() {
    const items = [...list.querySelectorAll('[role="option"]')];
    items.forEach((item, index) => item.classList.toggle('is-active', index === active));
    if (active >= 0 && items[active]) {
      input.setAttribute('aria-activedescendant', items[active].id);
      items[active].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function choose(option) {
    if (select.multiple) option.selected = !option.selected;
    else select.value = option.value;
    dirty = false;
    input.value = select.multiple ? '' : option.textContent;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    updateChips();
    validate();
    if (option.value === '__new__' && option.selected && select.dataset.newField) {
      close();
      document.getElementById(select.dataset.newField).focus();
    } else if (select.multiple) {
      render('');
    } else {
      close();
    }
  }

  function render(query) {
    const term = query.trim().toLocaleLowerCase();
    matches = [...select.options].filter(option => option.value === '__new__' || option.textContent.toLocaleLowerCase().includes(term));
    list.replaceChildren();
    matches.forEach((option, index) => {
      const item = document.createElement('div');
      item.id = `${listId}-${index}`;
      item.className = 'product-combobox__option';
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(option.selected));
      item.textContent = `${select.multiple && option.selected ? '✓ ' : ''}${option.textContent}`;
      item.addEventListener('mousedown', event => event.preventDefault());
      item.addEventListener('click', () => choose(option));
      list.append(item);
    });
    status.textContent = term && !matches.some(option => option.value !== '__new__') ? 'No matching options. Choose New to add one.' : '';
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    active = -1;
    input.removeAttribute('aria-activedescendant');
  }

  input.addEventListener('focus', () => {
    if (!select.multiple) input.select();
    render(dirty ? input.value : '');
  });
  input.addEventListener('click', () => {
    if (list.hidden) render(dirty ? input.value : '');
  });
  input.addEventListener('input', () => {
    dirty = select.multiple ? input.value.trim() !== '' : input.value !== (select.selectedOptions[0]?.textContent || '');
    validate();
    render(input.value);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (list.hidden) render(dirty ? input.value : '');
      if (matches.length) {
        active = event.key === 'ArrowDown' ? Math.min(active + 1, matches.length - 1) : active <= 0 ? matches.length - 1 : active - 1;
        markActive();
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (!list.hidden && active >= 0) choose(matches[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      dirty = false;
      input.value = select.multiple ? '' : (select.selectedOptions[0]?.textContent || '');
      status.textContent = '';
      validate();
      close();
    }
  });
  wrapper.addEventListener('focusout', event => {
    if (!wrapper.contains(event.relatedTarget)) close();
  });
  input.value = select.multiple ? '' : (select.selectedOptions[0]?.textContent || '');
  updateChips();
  validate();
});
