import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function WeddingWishes({ defaultName }) {
  // Mengeset nilai awal nama berdasarkan link URL tamu
  const [formData, setFormData] = useState({
    name: defaultName !== "Tamu Undangan" ? defaultName : "",
    status: "Hadir",
    message: "",
  });
  // State untuk daftar ucapan
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Masukkan URL Google Apps Script Web App kamu di sini
  const WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbxcRlC41vBpVNH4NJGPpab1-gVVkv7OldxnfZ6Eoc-29Xud89A_uOyaHk945kESUkyc/exec";

  // 1. FUNGSI MENGAMBIL UCAPAN (GET)
  const fetchWishes = async () => {
    try {
      const response = await fetch(`${WEB_APP_URL}?action=read`);
      const data = await response.json();
      if (data && data.records) {
        setWishes(data.records.reverse()); // Terbaru di atas
      }
    } catch (error) {
      console.error("Gagal mengambil data ucapan:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishes();
  }, [WEB_APP_URL]);

  // 2. FUNGSI MENGIRIM UCAPAN BARU (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message)
      return alert("Mohon isi nama dan pesan Anda");

    setSending(true);

    const params = new URLSearchParams();
    params.append("Nama", formData.name);
    params.append("Kehadiran", formData.status);
    params.append("Pesan", formData.message);

    try {
      await fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      });

      // Optimistic update: Langsung masukkan ucapan baru ke daftar layar tanpa reload
      const newWish = {
        timestamp: new Date().toISOString(),
        nama: formData.name,
        kehadiran: formData.status,
        pesan: formData.message,
      };
      setWishes((prev) => [newWish, ...prev]);

      setSubmitted(true);
      setFormData({ name: "", status: "Hadir", message: "" }); // Reset form

      // Kembalikan status tombol setelah 3 detik
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error("Gagal mengirim ucapan:", error);
      alert("Terjadi kesalahan, silakan coba lagi.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="py-24 bg-white text-[#1A1A1A] px-4 relative">
      <div className="max-w-2xl mx-auto">
        {/* Judul Seksi */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.4em] text-[#C5A880] block mb-2">
            Guest Book
          </span>
          <h3
            className="text-3xl font-light text-gray-900"
            style={{ fontFamily: "var(--font-mewah)" }}>
            Prayers & Wishes
          </h3>
          <div className="w-8 h-px bg-[#C5A880] mx-auto mt-4" />
        </div>

        {/* ================= FORM INPUT UCAPAN ================= */}
        <div className="border border-gray-100 p-6 md:p-8 bg-[#FAF9F6] rounded-sm shadow-2xs mb-12">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-2 font-light">
                Nama Anda
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Nama Lengkap / Kerabat"
                className="w-full bg-white border border-gray-200 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-[#C5A880] transition-colors font-light"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-2 font-light">
                Konfirmasi Kehadiran
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="w-full bg-white border border-gray-200 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-[#C5A880] transition-colors font-light appearance-none">
                <option value="Hadir">Hadir</option>
                <option value="Tidak Hadir">Tidak Hadir</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-widest text-gray-400 mb-2 font-light">
                Ucapan Doa & Harapan
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tuliskan doa restu Anda untuk kedua mempelai..."
                className="w-full bg-white border border-gray-200 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-[#C5A880] transition-colors font-light resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full py-3 border border-[#C5A880] text-[#C5A880] tracking-[0.3em] text-xs uppercase transition-all duration-500 hover:bg-[#C5A880] hover:text-white disabled:opacity-50">
              {sending
                ? "Mengirim Doa..."
                : submitted
                  ? "Terima Kasih ✨"
                  : "Kirim Ucapan"}
            </button>
          </form>
        </div>

        {/* ================= DAFTAR SCROLL UCAPAN ================= */}
        <div className="border border-gray-100 p-6 bg-[#FAF9F6] rounded-sm shadow-2xs">
          <div className="text-[11px] uppercase tracking-wider text-gray-400 mb-6 font-medium">
            Recent Wishes ({wishes.length})
          </div>

          {loading ? (
            <div className="text-center py-8 text-xs text-gray-400 italic font-light">
              Memuat untaian doa...
            </div>
          ) : wishes.length === 0 ? (
            <div className="text-center py-8 text-xs text-gray-400 italic font-light">
              Belum ada ucapan saat ini.
            </div>
          ) : (
            <div className="space-y-4 max-h-100 overflow-y-auto pr-2 scrollbar-thin">
              {wishes.map((wish, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="p-4 bg-white border border-gray-100 rounded-sm space-y-1.5 shadow-3xs">
                  <div className="flex justify-between items-start gap-4">
                    <h5 className="font-medium text-xs text-gray-900 tracking-wide">
                      {wish.nama}
                    </h5>
                    <span
                      className={`text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-full font-medium ${
                        wish.kehadiran === "Hadir"
                          ? "bg-green-50 text-green-600 border border-green-100"
                          : "bg-gray-50 text-gray-500 border border-gray-100"
                      }`}>
                      {wish.kehadiran}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-light whitespace-pre-line">
                    {wish.pesan}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
