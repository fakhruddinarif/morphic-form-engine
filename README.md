# PRD: Morphic Form Engine

## 1. Pendahuluan

_Morphic Form Engine_ adalah platform no-code untuk membangun formulir dinamis yang responsif. Fokus utama produk ini adalah fleksibilitas tata letak (grid system), kemudahan penggunaan (drag-and-drop), dan persistensi data berbasis sesi.

## 2. Ruang Lingkup Fitur

- **Drag & Drop Builder**: Antarmuka untuk menyusun elemen secara visual
- **Responsive Layout**: Pengaturan lebar kolom (1-12) per elemen
- **Session Persistence**: Data otomatis tersimpan di sessionStorage
- **Full-page Preview**: Halaman terpisah untuk mensimulasikan pengalaman pengguna akhir
- **Export Engine**: Kemampuan generate dokumen (PDF/Excel/Word) berdasarkan input

## 3. Katalog Elemen & Kegunaan

### A. Basic Elements (Konten Statis)

Elemen yang digunakan untuk memberikan informasi atau estetika tanpa meminta input dari pengguna.

| Elemen  | Kegunaan                                                       |
| ------- | -------------------------------------------------------------- |
| Heading | Memberikan judul besar atau sub-judul untuk hierarki informasi |
| Text    | Menampilkan deskripsi, instruksi, atau paragraf penjelasan     |
| Image   | Menampilkan logo perusahaan, ilustrasi, atau gambar referensi  |

### B. Layout Elements (Struktur)

Elemen pembungkus yang mengatur posisi dan organisasi elemen lainnya.

| Elemen     | Kegunaan                                                           |
| ---------- | ------------------------------------------------------------------ |
| Section    | Kontainer utama berbentuk kartu (card) untuk mengelompokkan topik  |
| Columns    | Mengatur elemen secara horizontal (grid) dalam satu baris          |
| Separator  | Garis pemisah visual (divider) atau ruang kosong (spacer)          |
| Page Break | Memisahkan form menjadi beberapa bagian (multi-step di masa depan) |

### C. Form Elements (Input Data)

Elemen interaktif yang berfungsi untuk mengumpulkan data dari pengguna.

| Elemen        | Kegunaan                                              |
| ------------- | ----------------------------------------------------- |
| Input Text    | Input teks pendek satu baris (Nama, Judul)            |
| Textarea      | Input teks panjang beberapa baris (Alamat, Catatan)   |
| Input Number  | Khusus untuk angka (Umur, Jumlah, Harga)              |
| Input Email   | Input dengan validasi format email otomatis           |
| Input Phone   | Input nomor telepon dengan format khusus              |
| Dropdown      | Memilih satu opsi dari menu tarik-turun               |
| Single-Select | Memilih satu opsi (Radio Buttons) yang terlihat semua |
| Multi-Select  | Memilih lebih dari satu opsi (Checkboxes)             |
| Date Picker   | Memilih tanggal (Hari/Bulan/Tahun)                    |
| Date & Time   | Memilih tanggal beserta jam secara spesifik           |

## 4. Logic Persistence & State

- **Store Action**: Setiap kali ada perubahan di Builder (tambah/hapus/edit properti), fungsi updateSessionStorage() dipanggil
- **Mapping Logic**: Komponen PreviewView.vue membaca array fields dan melakukan looping dengan komponen dinamis `<component :is="mapTypeToComponent(field.type)" />`

## 5. Route

| Route      | Deskripsi                         |
| ---------- | --------------------------------- |
| `/`        | The editor interface              |
| `/preview` | Full-page rendering of the schema |

## 6. Spesifikasi Properti Detail

### A. Properti Elemen Basic

- **Heading**: text (string), level (h1-h6), textAlign (left/center/right)
- **Text**: content (rich text/string), fontSize (sm/base/lg)
- **Image**: url (string), altText (string), width (auto/full)

### B. Properti Elemen Layout

- **Section**: title (string), description (string), showBorder (boolean)
- **Columns**: gap (number), stackOnMobile (boolean)
- **Separator**: variant (line/spacer), thickness (number)

### C. Properti Elemen Form (Input)

- **Labeling**: label (string), placeholder (string), helpText (string)
- **Data**: name (string, sebagai key JSON saat submit), defaultValue (any)
- **Validation**:
  - required (boolean)
  - min/max (number untuk angka atau panjang karakter)
  - regex (string pattern khusus)
- **Options** (Khusus Dropdown/Select): options (array of objects `[{ label: string, value: string }]`)
- **DateTime**: format (string), minDate/maxDate (ISO date)
