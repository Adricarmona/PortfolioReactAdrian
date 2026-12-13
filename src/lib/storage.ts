// localStorage puede lanzar excepciones en modo restringido o con la cuota llena.

export const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // shortcut: sin almacenamiento no se persiste la preferencia, la sesión actual sí funciona
  }
};
