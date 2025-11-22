import { dom } from './domElements.js';

export function initializeCopyButton() {
    dom.copyBtn.addEventListener('click', async () => {
        const text = dom.cssCodeElement.textContent;
        await navigator.clipboard.writeText(text);
        dom.copyBtn.textContent = 'Copied!';
        dom.copyBtn.classList.add('copied');
        setTimeout(() => {
            dom.copyBtn.textContent = 'Copy CSS';
            dom.copyBtn.classList.remove('copied');
        }, 2000);
    });
}

