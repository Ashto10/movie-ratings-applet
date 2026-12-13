/**
 * Quickly build out an HTML element using passed parameters
 *
 * @param {string} tag - the type of element to build
 * @param {string} className - class to assign to the new element
 * @param {string} options.innerHTML - inner text contents for the element
 * @param {object} options.attributes- key/value pairs to set element attributes to
 * @param {object} options.dataset- key/value pairs to set element dataset to
 * @returns {HTMLElement}
 */
export function buildElement(tag, className, options) {
  const el = document.createElement(tag);

  if (className) el.className = className;

  if (options) {
    const { innerHTML, attributes, dataset } = options;
    if (innerHTML) el.appendChild(document.createTextNode(innerHTML));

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
