'use client';

import { contact } from '@/lib/content';

export function WhatsAppButton() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FRIMFLIX on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-lg transition-transform hover:scale-105"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.36 7.56L3 20l1.05-5.53A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.5 10.5c.3 2 2 3.7 4 4" />
      </svg>
    </a>
  );
}
