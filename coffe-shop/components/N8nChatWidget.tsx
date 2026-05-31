'use client';

import { useEffect } from 'react';
import '@n8n/chat/style.css';

const STYLE_ID = 'n8n-chat-overrides';

const overrideCSS = `
  :root {
    --chat--font-family: var(--font-geist-sans, 'Helvetica Neue', sans-serif);

    /* Brand colors */
    --chat--color--primary: #c8813a;
    --chat--color--primary--shade-100: #a36728;
    --chat--color--primary-shade-50: rgba(200,129,58,0.5);
    --chat--color--secondary: #1e1c18;
    --chat--color-dark: #141210;
    --chat--color-light: #f0ebe0;
    --chat--color-light-shade-100: #ede8de;
    --chat--color-light-shade-50: #d8d2c8;
    --chat--color-medium: #7a7268;
    --chat--color-white: #faf7f2;
    --chat--color-disabled: #4a4640;
    --chat--color-typing: #c8813a;
    --chat--color-secondary-shade-50: rgba(30,28,24,0.5);

    /* Body */
    --chat--body--background: #1e1c18;

    /* Header */
    --chat--header--background: #0c0b09;
    --chat--header--color: #f0ebe0;
    --chat--header--border-bottom: 1px solid #2d2b27;
    --chat--header--border-top: none;
    --chat--header--border-left: none;
    --chat--header--border-right: none;
    --chat--header--padding: 16px;
    --chat--heading--font-size: 16px;
    --chat--subtitle--font-size: 12px;
    --chat--subtitle--line-height: 1.5;

    /* Messages */
    --chat--message--bot--background: #252320;
    --chat--message--bot--color: #f0ebe0;
    --chat--message--bot--border: 1px solid #2d2b27;
    --chat--message--user--background: #c8813a;
    --chat--message--user--color: #0c0b09;
    --chat--message--user--border: none;
    --chat--message--border-radius: 4px;
    --chat--message--font-size: 14px;
    --chat--message--line-height: 1.65;
    --chat--message--padding: 8px 12px;
    --chat--message--margin-bottom: 8px;
    --chat--message--pre--background: #141210;
    --chat--message--actions--color: #7a7268;
    --chat--message--actions--hover: #c8813a;
    --chat--messages-list--padding: 16px;

    /* Input */
    --chat--input--background: #252320;
    --chat--input--text-color: #f0ebe0;
    --chat--input--border: 1px solid #2d2b27;
    --chat--input--border-active: 1px solid rgba(200,129,58,0.6);
    --chat--input--border-radius: 4px;
    --chat--input--font-size: 14px;
    --chat--input--line-height: 1.5;
    --chat--input--padding: 8px 12px;
    --chat--input--placeholder--font-size: 14px;
    --chat--input--container--background: #141210;
    --chat--input--container--border: 1px solid #2d2b27;
    --chat--input--container--border-radius: 0;
    --chat--input--container--padding: 12px 16px;
    --chat--textarea--height: 44px;
    --chat--textarea--max-height: 140px;

    /* Send button */
    --chat--input--send--button--background: transparent;
    --chat--input--send--button--background-hover: rgba(200,129,58,0.1);
    --chat--input--send--button--color: #c8813a;
    --chat--input--send--button--color-hover: #e8973f;

    /* File button */
    --chat--input--file--button--background: transparent;
    --chat--input--file--button--background-hover: rgba(200,129,58,0.1);
    --chat--input--file--button--color: #7a7268;
    --chat--input--file--button--color-hover: #f0ebe0;
    --chat--input--button--border-radius: 4px;

    /* Toggle (floating button) */
    --chat--toggle--background: #c8813a;
    --chat--toggle--color: #0c0b09;
    --chat--toggle--hover--background: #e8973f;
    --chat--toggle--active--background: #a36728;
    --chat--toggle--border-radius: 50%;
    --chat--toggle--size: 56px;
    --chat--toggle--height: 56px;
    --chat--toggle--width: 56px;

    /* Footer */
    --chat--footer--background: #141210;
    --chat--footer--color: #4a4640;
    --chat--footer--border-top: 1px solid #2d2b27;
    --chat--footer--padding: 8px 16px;

    /* Window */
    --chat--window--border: 1px solid #2d2b27;
    --chat--window--border-radius: 4px;
    --chat--window--width: 380px;
    --chat--window--height: 560px;
    --chat--window--bottom: 80px;
    --chat--window--right: 24px;
    --chat--window--margin-bottom: 0;

    /* Close button */
    --chat--close--button--color-hover: #c8813a;

    /* Misc */
    --chat--border-radius: 4px;
    --chat--spacing: 16px;
    --chat--transition-duration: 250ms;
  }

  /* Ensure textarea is always interactive */
  .n8n-chat textarea {
    pointer-events: auto !important;
    user-select: text !important;
    -webkit-user-select: text !important;
    color: #f0ebe0 !important;
    background: #252320 !important;
  }
`;

export default function N8nChatWidget() {
  useEffect(() => {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = overrideCSS;
      document.head.appendChild(style);
    }

    import('@n8n/chat').then(({ createChat }) => {
      createChat({
        webhookUrl: '/api/chat',
        loadPreviousSession: false,
      });
    });

    return () => {
      document.getElementById(STYLE_ID)?.remove();
    };
  }, []);

  return null;
}
