export function gorevFormunuOku(formData: FormData) {
  return {
    baslik: String(formData.get("baslik") ?? ""),
    aciklama: String(formData.get("aciklama") ?? ""),
    xp: String(formData.get("xp") ?? ""),
    zorluk: String(formData.get("zorluk") ?? ""),
    aktif: formData.get("aktif") === "on" ? "on" : "",
  };
}
