/*
 * Accordion Block (Universal Editor instrumented)
 * Based on https://www.hlx.live/developer/block-collection/accordion
 * Preserves data-aue-* instrumentation so items stay editable in the Universal Editor.
 */

import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  [...block.children].forEach((row) => {
    // row = one accordion item (cell 0 = title/label, cell 1 = body)
    const label = row.children[0];
    const body = row.children[1];

    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...label.childNodes);

    if (body) body.className = 'accordion-item-body';

    const details = document.createElement('details');
    details.className = 'accordion-item';

    // Carry the authoring instrumentation from the original row onto the new element,
    // so the item remains visible in the content tree and editable in the Universal Editor.
    moveInstrumentation(row, details);

    details.append(summary);
    if (body) details.append(body);
    row.replaceWith(details);
  });
}
