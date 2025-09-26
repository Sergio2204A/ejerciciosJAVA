function getCompromisedFiles(lastSafeDownload, droneLogs) {
  // Usamos un Set para evitar duplicados
  const compromisedSet = new Set();

  for (const [id, timestamp] of droneLogs) {
    // Verificar si el archivo fue modificado después de la última descarga segura
    if (timestamp > lastSafeDownload) {
      compromisedSet.add(id);
    }
  }

  // Convertimos el Set en array y lo ordenamos ascendentemente
  return Array.from(compromisedSet).sort((a, b) => a - b);
}

// Ejemplo de uso:
const lastSafeDownload = 1670000000;
const droneLogs = [
  [42, 1670000500],
  [13, 1670000000],
  [8, 1670000700],
  [8, 1670000001],
  [99, 1669999999],
];

console.log(getCompromisedFiles(lastSafeDownload, droneLogs));
// Resultado esperado: [8, 42]
