export async function createGeminiImage({ prompt }) {
  const apiKey = process.env.GEMINI_IMAGE_API_KEY;
  if (!apiKey) throw new Error('Missing GEMINI_IMAGE_API_KEY in .env');

  const model = process.env.GEMINI_IMAGE_MODEL || 'imagen-3.0-generate-002';

  // Placeholder: implementasi generate image bisa berbeda tergantung SDK/model.
  // Untuk tahap integrasi, kita buat endpoint yang akan mengembalikan instruksi.
  // Jika kamu punya contoh REST endpoint Imagen yang kamu pakai, nanti kita sesuaikan.

  return {
    model,
    prompt,
    result: 'GEMINI IMAGE generation belum di-hook ke endpoint karena perbedaan spesifikasi API/SDK. Tinggal sambungkan REST sesuai docs model imagen yang kamu gunakan.'
  };
}

