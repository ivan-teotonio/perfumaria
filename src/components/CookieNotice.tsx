'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const CHAVE = 'perfumaria:cookies-aceitos';

export default function CookieNotice() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    setVisivel(window.localStorage.getItem(CHAVE) !== 'sim');
  }, []);

  if (!visivel) {
    return null;
  }

  function aceitar() {
    window.localStorage.setItem(CHAVE, 'sim');
    setVisivel(false);
  }

  return (
    <div className="cookie-notice" role="region" aria-label="Aviso de cookies">
      <p>
        Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com
        nossa <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
      </p>
      <button type="button" onClick={aceitar}>
        Entendi
      </button>
    </div>
  );
}
