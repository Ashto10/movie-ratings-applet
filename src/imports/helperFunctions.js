export function buildElement(tag, className, options) {
  const el = document.createElement(tag);

  if (className) el.className = className;

  if (options) {
    const { innerHTML, attributes, dataset } = options;
    if (innerHTML) el.innerHTML = innerHTML;

    if (attributes) {
      for (const [key, value] of Object.entries(attributes)) {
        el.setAttribute(key, value);
      }
    }

    if (dataset) {
      for (const [key, value] of Object.entries(dataset)) {
        el.dataset[key] = value;
      }
    }
  }

  return el;
}
