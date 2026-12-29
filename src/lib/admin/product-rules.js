// Regras do cadastro de peça.

/** 1 a 4 letras, hífen ou ponto e de 1 a 6 números. Ex.: AN-01, PRD-0001, A.001 */
const CODE_REGEX = /^[A-Z]{1,4}[-.]\d{1,6}$/;

export const MAX_IMAGES = 5;

/** Fotos enviadas por arquivo. SVG fica de fora porque pode conter código. */
export const IMAGE_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_FILE_MB = 10;

/** Marcador de foto por arquivo no formulário; o arquivo em si vai no FormData. */
export const FILE_TOKEN_PREFIX = "file:";
const FILE_TOKEN_REGEX = /^file:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Tamanho máximo dos textos. */
export const PRODUCT_LIMITS = { name: 120, material: 60, hoop: 60, warranty: 60, description: 1000 };

/** Limites das colunas de preço, estoque e peso no banco. */
const MAX_INTEGER = 2_147_483_647;
const MAX_WEIGHT = 9999.99;

/** "189,90" | "1.189,90" | "1.189" | "189.90" -> centavos inteiros (18990...) ou NaN */
function parsePriceToCents(text) {
  let clean = String(text ?? "").replace(/\s|R\$/g, "");
  if (clean.includes(",")) clean = clean.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(clean)) clean = clean.replace(/\./g, ""); // ponto de milhar
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Math.round(Number(clean) * 100) : Number.NaN;
}

/** Centavos -> texto do campo de preço: 18990 -> "189,90" */
export function centsToInput(cents) {
  return (cents / 100).toFixed(2).replace(".", ",");
}

function isImageLink(url) {
  return /^https:\/\//i.test(url) && URL.canParse(url);
}

/** Link https ou foto escolhida por arquivo (marcador `file:<id>`). */
function isImageUrl(url) {
  return isImageLink(url) || FILE_TOKEN_REGEX.test(url);
}

/** Separa os arquivos aceitos como foto, respeitando o limite. Retorna { accepted, error }. */
export function pickImageFiles(files, currentCount) {
  const right = files.filter((file) => IMAGE_FILE_TYPES.includes(file.type));
  const valid = right.filter((file) => file.size <= MAX_IMAGE_FILE_MB * 1024 * 1024);
  const accepted = valid.slice(0, Math.max(0, MAX_IMAGES - currentCount));

  let error = "";
  if (right.length < files.length) error = "Use fotos JPG, PNG ou WebP.";
  else if (valid.length < right.length) error = `Cada foto pode ter até ${MAX_IMAGE_FILE_MB} MB.`;
  else if (accepted.length < valid.length) error = `Use no máximo ${MAX_IMAGES} fotos.`;
  return { accepted, error };
}

/** Adiciona um link de foto à lista. Retorna { images, error }. */
export function addImageLink(images, text) {
  const link = String(text ?? "").trim();
  if (!link) return { images, error: "Cole o link da foto." };
  if (!isImageLink(link)) {
    return { images, error: "Link inválido. Ele deve começar com https://" };
  }
  if (images.includes(link)) return { images, error: "Essa foto já foi adicionada." };
  if (images.length >= MAX_IMAGES) return { images, error: `Use no máximo ${MAX_IMAGES} fotos.` };
  return { images: [...images, link] };
}

/** Lê e valida o formulário de peça. Retorna { values, fieldErrors, data }. */
export function validateProduct(formData, categories) {
  const text = (key) => String(formData.get(key) ?? "").trim();
  const values = {
    name: text("name"),
    code: text("code").toUpperCase(),
    category: text("category"),
    price: text("price"),
    stock: text("stock"),
    material: text("material"),
    weight: text("weight"),
    hoop: text("hoop"),
    warranty: text("warranty"),
    description: text("description"),
    status: formData.get("status") === "on",
  };

  const fieldErrors = {};
  if (!values.name) fieldErrors.name = "Informe o nome da peça.";
  if (!values.code) fieldErrors.code = "Informe o código.";
  else if (!CODE_REGEX.test(values.code)) fieldErrors.code = "Use letras, hífen ou ponto e números. Ex.: AN-01 ou A.001.";
  if (!categories.includes(values.category)) fieldErrors.category = "Escolha uma categoria.";

  for (const [key, max] of Object.entries(PRODUCT_LIMITS)) {
    if (values[key].length > max) fieldErrors[key] = `Use no máximo ${max} caracteres.`;
  }

  const price = parsePriceToCents(values.price);
  if (!values.price) fieldErrors.price = "Informe o preço.";
  else if (!Number.isInteger(price) || price <= 0 || price > MAX_INTEGER) fieldErrors.price = "Preço inválido.";

  const stock = Number(values.stock);
  if (values.stock === "") fieldErrors.stock = "Informe a quantidade.";
  else if (!Number.isInteger(stock) || stock < 0 || stock > MAX_INTEGER) {
    fieldErrors.stock = "Use um número inteiro (0 ou mais).";
  }

  // Peso opcional, em gramas: "3" ou "3,5".
  const weightText = values.weight.replace(",", ".");
  const weight = weightText === "" ? null : Number(weightText);
  if (weight !== null && (!/^\d+(\.\d{1,2})?$/.test(weightText) || weight <= 0 || weight > MAX_WEIGHT)) {
    fieldErrors.weight = "Peso inválido. Ex.: 3,5.";
  }

  // Inclui o link digitado que ainda não foi adicionado.
  let images = formData.getAll("images").map(String);
  if (text("imageLink")) {
    const result = addImageLink(images, text("imageLink"));
    images = result.images;
    if (result.error) fieldErrors.images = result.error;
  }

  if (images.length > MAX_IMAGES) fieldErrors.images = `Use no máximo ${MAX_IMAGES} fotos.`;
  else if (!images.every(isImageUrl)) fieldErrors.images = "Há uma foto inválida.";

  if (Object.keys(fieldErrors).length > 0) return { values, fieldErrors };

  return {
    values,
    fieldErrors,
    data: {
      ...values,
      price,
      stock,
      weight,
      images,
      // A tabela remota tem estas colunas como NOT NULL; envia valores neutros
      // em vez de null para não violar a constraint (peso 0 = não informado).
      description: values.description || "",
      material: values.material || "",
      hoop: values.hoop || "",
      warranty: values.warranty || "",
      weight: weight ?? 0,
    },
  };
}
