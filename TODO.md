# TODO - AI Web Agent Multi-Model System

- [x] Konfirmasi requirement: format delivery (sudah: Full-stack React + Express)
- [x] Buat struktur project Node.js + Express + React (Vite)
- [x] Buat server yang menyediakan endpoint:
  - [x] POST /api/chat (ChatGPT/Gemini routing + prompt mode)
  - [x] POST /api/execute (agent mode: step-by-step workflow demo non-side-effect)
- [x] Implement multi-model router dengan abstraction:
  - [x] Provider untuk ChatGPT (OpenAI)
  - [x] Provider untuk Gemini
  - [x] Provider untuk LLM Developer Assistant (prompt coding/design)
  - [x] Replit runtime mindset (simulasi langkah eksekusi proyek)
- [x] Buat frontend:
  - [x] UI chat + mode switch
  - [x] Form input provider & task
  - [x] Render hasil + agent plan
- [x] Tambahkan README + cara run di Replit
- [ ] (Opsional) Tambahkan streaming respons, caching, dan sandbox eksekusi proyek beneran
- [ ] (Opsional) Tambahkan integrasi streaming SSE di server dan UI
- [ ] (Opsional) Tambahkan skema file generator otomatis untuk mode coding/website

