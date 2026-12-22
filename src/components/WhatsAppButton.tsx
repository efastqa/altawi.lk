/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '94774142153';
  const defaultMessage = encodeURIComponent('Hello AL Tawi Travels! I am interested in booking a Sri Lanka tour. Please share more details.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 bg-[#25D366] text-white p-3 sm:px-4 sm:py-3.5 rounded-full shadow-2xl hover:bg-[#20ba5a] transition-all transform hover:scale-105 group font-medium text-sm"
        aria-label="Chat with AL Tawi Travels on WhatsApp"
      >
        <div className="bg-white/20 p-1 rounded-full">
          <MessageCircle className="w-6 h-6 fill-current text-white" />
        </div>
        <span className="hidden sm:inline font-semibold pr-1">Chat on WhatsApp</span>
      </a>
    </aside>
  );
}
