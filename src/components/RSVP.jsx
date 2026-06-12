import React, { useState } from "react";
import { motion } from "framer-motion";

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    status: "Hadir",
    people: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // handle change form
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Ganti URL ini dengan URL Web App dari Google Apps Script Anda untuk demo rsvp
    const WEB_APP_URL =
      "https://script.google.com/macros/s/AKfycbymVnyXj0Gl4pia_5F3kY8IUC32aPPnCDXdWRX1SdtOlwFifjZqyRWiFD_BY07dwTEong/exec";

    try {
      // Mengirim data menggunakan URLSearchParams agar cocok dengan POST request Apps Script
      const params = new URLSearchParams();
      params.append("Nama", formData.name);
      params.append("Kehadiran", formData.status);
      params.append("People", formData.people);

      await fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors", // Penting untuk menghindari error CORS pra-flight
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting RSVP:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-[#FAF9F6] text-[#333333] px-4">
      <div className="max-w-md mx-auto border border-gray-200 p-8 md:p-12 bg-white shadow-sm rounded-sm">
        <h3
          className="text-2xl font-light text-center tracking-wide text-[#1A1A1A] mb-2 "
          style={{ fontFamily: "var(--font-mewah)" }}>
          RSVP
        </h3>
        <p className="text-center text-xs text-gray-400 uppercase tracking-widest mb-8">
          Confirm Your Attendance
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-6 text-green-700">
            Terima kasih! Konfirmasi kehadiran Anda telah tersimpan.
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C5A880] transition bg-transparent text-sm font-sans"
                value={formData.name}
                onChange={handleChange}
                name="name"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Konfirmasi Kehadiran
              </label>
              <select
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C5A880] transition bg-transparent text-sm font-sans"
                value={formData.status}
                onChange={handleChange}
                name="status">
                <option value="Hadir">Hadir</option>
                <option value="Tidak Hadir">Tidak Hadir</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Jumlah Yang Akan Hadir
              </label>
              <input
                type="number"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#C5A880] transition bg-transparent text-sm font-sans"
                required
                value={formData.people}
                onChange={handleChange}
                name="people"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1A1A1A] text-[#FAF9F6] py-3 text-xs uppercase tracking-widest hover:bg-[#C5A880] hover:text-black transition duration-300 font-sans">
              {loading ? "Sending..." : "Submit Confirmation"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
