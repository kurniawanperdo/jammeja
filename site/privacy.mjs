// Privacy pages. Keep in step with what the app really sends.
export const id = {
  title: "Privasi JamMeja", desc: "Data apa saja yang dipakai JamMeja, dikirim ke mana, dan cara mematikannya.", h1: "Privasi", date: "Berlaku sejak versi 1.1.0",
  body: `<p>JamMeja tidak punya akun, iklan, pelacak, atau server sendiri. Alarm, jadwal, dan setelanmu hanya disimpan di perangkatmu, dan ikut terhapus saat aplikasinya dihapus.</p>
<h2>Yang dikirim lewat internet</h2>
<ul>
<li><b>Cuaca.</b> Nama kota yang kamu cari dan koordinat kota itu dikirim ke <a href="https://open-meteo.com/en/terms">Open-Meteo</a> untuk mengambil prakiraan.</li>
<li><b>Lokasi otomatis.</b> Hanya kalau kamu menyalakannya. JamMeja memakai izin lokasi perkiraan, membulatkan koordinatnya ke sekitar 1 km, lalu mengirimnya ke Open-Meteo. Nama tempatnya dicari lewat layanan bawaan Android di perangkatmu. Lokasi tidak dibaca saat aplikasi tertutup.</li>
<li><b>Hari libur.</b> Kalender libur Indonesia diunduh dari Google Kalender. Tidak ada data tentangmu yang disertakan.</li>
<li><b>Versi baru.</b> JamMeja membaca satu file di halaman ini, yang disimpan di GitHub. Versi baru diunduh hanya setelah kamu mengetuk Perbarui.</li>
</ul>
<p>Seperti semua koneksi internet, layanan-layanan itu bisa melihat alamat IP-mu. Kebijakan mereka sendiri yang berlaku untuk data itu.</p>
<h2>Waktu sholat</h2>
<p>Dihitung di perangkatmu dari kota cuaca yang kamu pilih. Tidak ada data tambahan yang dikirim.</p>
<h2>Cara mematikannya</h2>
<p>Lokasi otomatis, hari libur, dan pemeriksaan versi baru bisa dimatikan di Pengaturan. Jam, alarm, timer, dan waktu sholat tetap bekerja tanpa internet.</p>
<h2>Halaman web ini</h2>
<p>Halaman ini tidak memakai cookie atau alat analitik. GitHub, tempat halaman ini disimpan, <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">mencatat alamat IP pengunjung untuk keamanan</a>.</p>
<h2>Pertanyaan</h2>
<p>Tulis di <a href="{repo}/issues">halaman laporan masalah</a>. Halaman itu terbuka untuk umum, jadi jangan cantumkan data pribadi.</p>` };
export const en = {
  title: "JamMeja privacy", desc: "What data JamMeja uses, where it goes and how to turn it off.", h1: "Privacy", date: "Applies from version 1.1.0",
  body: `<p>JamMeja has no account, ads, trackers or server of its own. Your alarms, schedule and settings are kept only on your device and are deleted with the app.</p>
<h2>What is sent over the internet</h2>
<ul>
<li><b>Weather.</b> The city name you search for and that city's coordinates go to <a href="https://open-meteo.com/en/terms">Open-Meteo</a> to fetch the forecast.</li>
<li><b>Automatic location.</b> Only if you turn it on. JamMeja uses the approximate location permission, rounds the coordinates to about 1 km and sends them to Open-Meteo. The place name is looked up through Android's own service on your device. Location is never read while the app is closed.</li>
<li><b>Holidays.</b> The Indonesian holiday calendar is downloaded from Google Calendar. Nothing about you is included.</li>
<li><b>New versions.</b> JamMeja reads one file from this site, which is hosted on GitHub. A new version is downloaded only after you tap Update.</li>
</ul>
<p>As with any internet connection, those services can see your IP address. Their own policies cover that data.</p>
<h2>Prayer times</h2>
<p>Calculated on your device from the weather city you chose. Nothing extra is sent.</p>
<h2>How to turn it off</h2>
<p>Automatic location, holidays and the check for new versions can be turned off in Settings. The clock, alarms, timer and prayer times work without internet.</p>
<h2>This website</h2>
<p>This site uses no cookies or analytics. GitHub, which hosts it, <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">logs visitors' IP addresses for security</a>.</p>
<h2>Questions</h2>
<p>Write on the <a href="{repo}/issues">issues page</a>. It is public, so please leave out personal details.</p>` };
