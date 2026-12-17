import { createStylingBag } from './bag.js';
import { updateCatalog } from './catalog.js';
import { registerRunwaySection, setRunwayBag } from './runway-section.js';

let bag;

export function initRunway(catalog) {
  updateCatalog(catalog);
  if (!bag) {
    bag = createStylingBag();
    setRunwayBag(bag);
  } else {
    bag.destroy();
  }
  bag.init();
  registerRunwaySection();
  return bag;
}
