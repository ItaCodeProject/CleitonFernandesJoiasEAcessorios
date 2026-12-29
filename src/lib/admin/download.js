/** Baixa um texto CSV como arquivo. */
export function downloadCsv(csv, filename) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  // Libera o endereço depois que o download começar.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
