import malwareDashboard from '../assets/projects/wazuh-malware-active-response/01-virustotal-alert-dashboard.webp'
import malwareResponseLog from '../assets/projects/wazuh-malware-active-response/02-active-response-log.webp'
import malwareTelegram from '../assets/projects/wazuh-malware-active-response/03-telegram-malware-alert.webp'
import sshReport from '../assets/projects/wazuh-telegram-alert/01-ssh-threat-hunting-report.webp'
import vulnerabilityAlert from '../assets/projects/wazuh-telegram-alert/02-vulnerability-alert.webp'
import mikrotikDecoder from '../assets/projects/mikrotik-wazuh/01-custom-decoder.webp'
import mikrotikEvents from '../assets/projects/mikrotik-wazuh/02-mikrotik-events-wazuh.webp'
import mikrotikTelegram from '../assets/projects/mikrotik-wazuh/03-telegram-login-alert.webp'
import dockerRocky from '../assets/projects/wazuh-docker-monitoring/01-rocky-linux-docker-events.webp'
import dockerDebian from '../assets/projects/wazuh-docker-monitoring/02-debian-docker-events.webp'
import dockerUbuntu from '../assets/projects/wazuh-docker-monitoring/03-ubuntu-docker-events.webp'
import dockerAgent from '../assets/projects/wazuh-docker-monitoring/04-wazuh-agent-connected.webp'
import tpotKibana from '../assets/projects/tpot-honeypot/01-kibana-discover.webp'
import tpotContainers from '../assets/projects/tpot-honeypot/02-tpot-containers.webp'
import tpotLogs from '../assets/projects/tpot-honeypot/03-ssh-ftp-telnet-logs.webp'
import datasetRule from '../assets/projects/ai-soc-wazuh-dataset/01-custom-rule-sqli-alert.webp'
import datasetEndpoint from '../assets/projects/ai-soc-wazuh-dataset/02-wazuh-endpoint-lab.webp'
import installerResult from '../assets/projects/wazuh-opensuse-installer/01-installation-completed.webp'
import psalmResult from '../assets/projects/psalm-static-analysis/01-psalm-scan-result.webp'

const REDACTION_NOTE = 'IP, nama server, dan akun pada gambar sengaja disensor.'

function withGallery(project) {
  return {
    category: 'Cybersecurity',
    problemLabel: 'Latar Belakang',
    outputLabel: 'Hasil Praktik',
    detailListLabel: 'Langkah praktik',
    engineeringNotesLabel: 'Catatan',
    ...project,
    image: project.gallery[0].src,
    images: project.gallery.map((item) => item.src),
  }
}

export const socProjects = [
  {
    id: 'wazuh-malware-active-response',
    title: 'Deteksi dan Penghapusan Malware Otomatis dengan Wazuh, VirusTotal, dan Active Response',
    displayTitle: 'Wazuh Malware Detection & Active Response',
    focus: 'SIEM / Incident Response',
    cardDescription:
      'Wazuh memeriksa file baru lewat VirusTotal, menghapus file uji EICAR secara otomatis, lalu mengirim alert ke Telegram.',
    problem:
      'Saya ingin tahu bagaimana SIEM tidak hanya mencatat file berbahaya, tetapi juga langsung menanganinya di endpoint.',
    solution:
      'Saya memantau satu folder di endpoint Debian dengan File Integrity Monitoring, menghubungkan Wazuh ke VirusTotal, lalu membuat script Active Response yang menghapus file ketika terdeteksi berbahaya. Hasilnya dikirim ke Telegram.',
    impact:
      'Dari lab ini saya memahami alur lengkap dari file masuk, deteksi, respons otomatis, sampai notifikasi ke tim.',
    documentedOutput:
      'File uji EICAR terdeteksi oleh puluhan engine VirusTotal, terhapus oleh Active Response, dan alert-nya masuk ke Telegram.',
    techStack: ['Wazuh', 'VirusTotal', 'Active Response', 'File Integrity Monitoring', 'Bash', 'Telegram Bot', 'Debian'],
    cardTechStack: ['Wazuh', 'VirusTotal', 'Active Response', 'Telegram Bot'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['Wazuh Manager', 'Debian Endpoint', 'VirusTotal API', 'Telegram'],
    focusAreas: ['Malware Detection', 'Active Response', 'Custom Rules', 'Alerting'],
    engineeringNotes: `Pengujian memakai EICAR, file uji antivirus yang aman, bukan malware asli. ${REDACTION_NOTE}`,
    architecturalDecisions: [
      'Memantau folder uji dengan File Integrity Monitoring',
      'Menghubungkan Wazuh ke VirusTotal untuk memeriksa hash file',
      'Membuat script remove-threat dan rule lokal untuk Active Response',
      'Membuat script uji agar skenario bisa diulang dengan satu perintah',
      'Memeriksa hasil di dashboard, log Active Response, dan Telegram',
    ],
    gallery: [
      {
        src: malwareDashboard,
        width: 1600,
        height: 738,
        caption: 'Alert VirusTotal dan event penghapusan file di dashboard Wazuh',
        alt: 'Dashboard Wazuh menampilkan alert VirusTotal untuk file EICAR dan event file deleted',
      },
      {
        src: malwareResponseLog,
        width: 1596,
        height: 781,
        caption: 'Log Active Response: file EICAR berhasil dihapus',
        alt: 'Terminal menampilkan log Active Response yang berhasil menghapus file uji EICAR',
      },
      {
        src: malwareTelegram,
        width: 480,
        height: 606,
        caption: 'Alert malware yang masuk ke Telegram',
        alt: 'Pesan alert malware lab dari Wazuh di Telegram dengan alamat IP disensor',
      },
    ],
  },
  {
    id: 'wazuh-telegram-alert',
    title: 'Integrasi Wazuh ke Telegram untuk Alert Kerentanan dan Laporan SSH Mingguan',
    displayTitle: 'Wazuh Telegram Alert & SSH Threat Hunting Report',
    focus: 'Security Monitoring / Automation',
    cardDescription:
      'Integrasi yang mengirim alert CVE High/Critical dan ringkasan mingguan percobaan login SSH dari Wazuh ke grup Telegram.',
    problem:
      'Alert di dashboard mudah terlewat kalau tidak ada yang sedang membukanya. Tim butuh ringkasan yang langsung masuk ke grup Telegram.',
    solution:
      'Bersama tim PKL, saya mengerjakan integrasi Python di Wazuh Manager yang membaca alert, menyusunnya menjadi pesan yang mudah dibaca, lalu mengirimkannya lewat bot Telegram.',
    impact:
      'Saya belajar memilah informasi yang benar-benar dibutuhkan analis: tingkat keparahan, aset terdampak, sumber serangan, dan tindakan berikutnya.',
    documentedOutput:
      'Laporan SSH terjadwal setiap Senin pagi. Laporan 14 September 2026 mencatat 99.862 percobaan login gagal dari 46 IP dalam satu minggu.',
    techStack: ['Wazuh', 'Python', 'Telegram Bot API', 'Vulnerability Detection', 'SSH Log Analysis', 'MITRE ATT&CK'],
    cardTechStack: ['Wazuh', 'Python', 'Telegram Bot', 'MITRE ATT&CK'],
    role: 'Cybersecurity / Blue Team Intern — Kerja Tim',
    environment: ['Wazuh Manager', 'Linux Server', 'Telegram'],
    focusAreas: ['Alerting', 'Vulnerability Monitoring', 'Brute Force Monitoring', 'Reporting'],
    engineeringNotes:
      'Kedua gambar dirender ulang dari teks alert asli, bukan screenshot langsung. Nama server, IP, akun, dan detail CVE disensor. Alert CVE pada gambar dikirim saat pengujian memakai log Wazuh sebelumnya.',
    architecturalDecisions: [
      'Menguji koneksi bot dan format pesan dengan alert contoh',
      'Menyaring alert kerentanan ke tingkat High dan Critical',
      'Merapikan isi pesan: severity, skor CVSS, aset, dan tindak lanjut',
      'Merangkum aktivitas login SSH per minggu beserta konteks MITRE ATT&CK',
    ],
    gallery: [
      {
        src: sshReport,
        width: 1200,
        height: 800,
        caption: 'Laporan mingguan percobaan login SSH (dirender ulang dan disensor)',
        alt: 'Render ulang laporan SSH Threat Hunting dengan 99.862 percobaan login gagal dari 46 IP',
      },
      {
        src: vulnerabilityAlert,
        width: 1200,
        height: 800,
        caption: 'Format alert kerentanan tingkat High (dirender ulang dan disensor)',
        alt: 'Render ulang alert kerentanan Wazuh dengan detail server dan CVE disensor',
      },
    ],
  },
  {
    id: 'mikrotik-wazuh',
    title: 'Monitoring Login MikroTik di Wazuh dengan Custom Decoder dan Rule',
    displayTitle: 'MikroTik Log Monitoring with Wazuh',
    focus: 'SIEM / Log Analysis',
    cardDescription:
      'Log login MikroTik dikirim ke Wazuh, dibaca dengan decoder buatan sendiri, lalu diteruskan sebagai alert ke Telegram.',
    problem:
      'Log MikroTik belum terbaca sesuai kebutuhan di Wazuh, sehingga login berhasil, gagal, dan logout sulit dipantau.',
    solution:
      'Saya mengirim log MikroTik ke Wazuh, lalu menulis decoder dan rule lokal untuk mengambil nama pengguna, status, sumber, dan protokolnya. Alert diteruskan ke Telegram.',
    impact:
      'Saya jadi paham bagaimana log mentah diubah menjadi field yang bisa dicari dan dijadikan alert.',
    documentedOutput:
      'Login, login gagal, dan logout lewat Winbox atau SSH muncul di Wazuh dengan rule ID tersendiri, dan alert-nya masuk ke Telegram.',
    techStack: ['Wazuh', 'MikroTik RouterOS', 'Syslog', 'Custom Decoder', 'Custom Rules', 'Telegram Bot'],
    cardTechStack: ['Wazuh', 'MikroTik', 'Custom Decoder', 'Syslog'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['MikroTik di VirtualBox', 'Wazuh Manager', 'Telegram'],
    focusAreas: ['Log Collection', 'Decoder', 'Detection Rules', 'Authentication Monitoring'],
    engineeringNotes: REDACTION_NOTE,
    architecturalDecisions: [
      'Mengirim log MikroTik ke server Wazuh',
      'Menulis decoder untuk mengambil user, status, IP sumber, dan protokol',
      'Membuat rule untuk login berhasil, login gagal, dan logout',
      'Menguji login lewat Winbox, SSH, dan konsol lokal',
    ],
    gallery: [
      {
        src: mikrotikEvents,
        width: 1492,
        height: 798,
        caption: 'Event login dan logout MikroTik di Wazuh',
        alt: 'Dashboard Wazuh menampilkan event login MikroTik dengan IP dan nama server disensor',
      },
      {
        src: mikrotikDecoder,
        width: 1600,
        height: 684,
        caption: 'Decoder lokal untuk log autentikasi MikroTik',
        alt: 'File local_decoder.xml berisi decoder mikrotik-syslog dan mikrotik-auth',
      },
      {
        src: mikrotikTelegram,
        width: 424,
        height: 416,
        caption: 'Alert login gagal MikroTik di Telegram',
        alt: 'Alert login gagal MikroTik di Telegram dengan nama server dan IP disensor',
      },
    ],
  },
  {
    id: 'wazuh-docker-monitoring',
    title: 'Monitoring Aktivitas Container Docker dengan Wazuh di Tiga Distro Linux',
    displayTitle: 'Docker Container Monitoring with Wazuh',
    focus: 'Endpoint Monitoring',
    cardDescription:
      'Wazuh Agent di Ubuntu, Debian, dan Rocky Linux mencatat container yang dibuat, dijalankan, dihentikan, sampai dihapus.',
    problem:
      'Aktivitas container sering luput dari pemantauan, padahal perintah di dalam container juga perlu terlihat oleh tim keamanan.',
    solution:
      'Saya memasang Docker dan Wazuh Agent di tiga distro, mengaktifkan modul docker-listener, lalu menjalankan skenario container Nginx untuk melihat event yang tercatat.',
    impact:
      'Saya terbiasa dengan perbedaan setup antar distro dan bisa menelusuri kenapa agent belum terhubung ke manager.',
    documentedOutput:
      'Event create, start, pause, exec, stop, dan destroy dari ketiga distro muncul di dashboard Wazuh.',
    techStack: ['Wazuh Agent', 'Docker', 'Python', 'Ubuntu', 'Debian', 'Rocky Linux'],
    cardTechStack: ['Wazuh Agent', 'Docker', 'Debian', 'Rocky Linux'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['Ubuntu 18.04', 'Debian 12', 'Rocky Linux 9', 'Wazuh Manager'],
    focusAreas: ['Container Monitoring', 'Agent Deployment', 'Log Analysis', 'Troubleshooting'],
    engineeringNotes: 'Container yang dipakai adalah container uji di VM lab, bukan layanan production.',
    architecturalDecisions: [
      'Memasang Docker dan dependensi Python di setiap endpoint',
      'Mengaktifkan modul docker-listener pada konfigurasi agent',
      'Memastikan status agent terhubung ke manager',
      'Menjalankan siklus container uji lalu mencocokkan event di dashboard',
    ],
    gallery: [
      {
        src: dockerRocky,
        width: 1600,
        height: 738,
        caption: 'Event Docker dari endpoint Rocky Linux',
        alt: 'Dashboard Wazuh menampilkan event container Docker dari agent Rocky Linux',
      },
      {
        src: dockerDebian,
        width: 1600,
        height: 742,
        caption: 'Event Docker dari endpoint Debian',
        alt: 'Dashboard Wazuh menampilkan event container Docker dari agent Debian',
      },
      {
        src: dockerUbuntu,
        width: 1600,
        height: 731,
        caption: 'Event Docker dan aktivitas sudo dari endpoint Ubuntu',
        alt: 'Dashboard Wazuh menampilkan event container Docker dan sudo dari agent Ubuntu',
      },
      {
        src: dockerAgent,
        width: 1585,
        height: 616,
        caption: 'Wazuh Agent aktif dan terhubung di Rocky Linux',
        alt: 'Terminal menampilkan layanan Wazuh Agent aktif dengan status connected',
      },
    ],
  },
  {
    id: 'ai-soc-wazuh-dataset',
    title: 'Dataset AI SOC Berbasis Wazuh dari Simulasi Serangan di Lab',
    displayTitle: 'AI SOC Wazuh Dataset Lab',
    focus: 'Detection Engineering / Dataset',
    cardDescription:
      'Pipeline lab yang menjalankan skenario serangan, mengumpulkan alert Wazuh, lalu menyusunnya menjadi dataset awal untuk riset AI SOC.',
    problem:
      'Dataset keamanan publik belum tentu cocok dengan format alert Wazuh. Saya ingin memahami cara membuat dataset sendiri dari lab yang terkendali.',
    solution:
      'Saya mengikuti alur buku AI SOC Mastery karya Onno W. Purbo: menjalankan skenario di lab, mencatat ground truth, mengekspor alert Wazuh, lalu memproses dan memeriksa kualitas datanya dengan Python.',
    impact:
      'Saya belajar bahwa bagian tersulit bukan menjalankan serangan, tetapi memastikan setiap event punya label yang bisa dipertanggungjawabkan.',
    documentedOutput:
      'Versi awal berisi 111 event, 20 di antaranya sudah berlabel. Lab ini juga menghasilkan rule khusus yang mendeteksi indikasi SQL injection di OWASP Juice Shop.',
    techStack: ['Wazuh', 'Python', 'OWASP Juice Shop', 'Nmap', 'Nikto', 'WhatWeb', 'Ollama', 'MITRE ATT&CK'],
    cardTechStack: ['Wazuh', 'Python', 'OWASP Juice Shop', 'MITRE ATT&CK'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['Lab VirtualBox', 'Ubuntu Target', 'Wazuh', 'OWASP Juice Shop'],
    focusAreas: ['Ground Truth', 'Custom Rules', 'Data Labeling', 'Automation'],
    engineeringNotes:
      'Dataset masih kecil dan belum seimbang, jadi belum layak dipakai melatih model untuk production. Semua simulasi dijalankan di lab sendiri.',
    architecturalDecisions: [
      'Menyiapkan mesin target, mesin penguji, dan Wazuh di lab',
      'Menjalankan skenario recon, login gagal, input web, dan perubahan file',
      'Mencatat ground truth setiap skenario dalam format JSONL',
      'Membuat decoder dan rule lokal untuk log aplikasi',
      'Membuat laporan kualitas data sebelum dataset dipakai',
    ],
    repositoryUrl: 'https://github.com/Iszz100/ai-soc-wazuh-dataset',
    repositoryLabel: 'Lihat Repository',
    gallery: [
      {
        src: datasetEndpoint,
        width: 1600,
        height: 530,
        caption: 'Endpoint lab yang dipantau Wazuh beserta ringkasan MITRE ATT&CK',
        alt: 'Halaman endpoint Wazuh untuk target lab Ubuntu dengan alamat IP disensor',
      },
      {
        src: datasetRule,
        width: 1600,
        height: 166,
        caption: 'Rule khusus mendeteksi indikasi SQL injection di Juice Shop',
        alt: 'Dua alert Wazuh dari rule 111154 untuk indikasi SQL injection di Juice Shop',
      },
    ],
  },
  {
    id: 'tpot-honeypot',
    title: 'Lab Honeypot T-Pot untuk Mengamati Percobaan Akses SSH, FTP, dan Telnet',
    displayTitle: 'T-Pot Honeypot Lab',
    focus: 'Threat Monitoring',
    cardDescription:
      'T-Pot dijalankan di Debian 13, diuji lewat SSH, FTP, dan Telnet, lalu log-nya ditelusuri di Kibana.',
    problem:
      'Saya ingin melihat seperti apa jejak percobaan akses ketika penyerang mengira sedang masuk ke server sungguhan.',
    solution:
      'Saya menyiapkan T-Pot di VM Debian 13, menjalankan percobaan login uji dari mesin lain di jaringan lab, lalu mencocokkan log honeypot dengan data di Kibana.',
    impact:
      'Saya belajar membaca log honeypot dan menghubungkan satu percobaan login dengan waktu, port, protokol, dan sumbernya.',
    documentedOutput:
      'Percobaan login uji lewat SSH, FTP, dan Telnet tercatat di log honeypot, dan event jaringannya bisa dicari di Kibana.',
    techStack: ['T-Pot', 'Docker', 'Elasticsearch', 'Kibana', 'Suricata', 'Debian 13'],
    cardTechStack: ['T-Pot', 'Kibana', 'Suricata', 'Docker'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['Debian 13 VM', 'T-Pot', 'Kibana', 'Jaringan Lab'],
    focusAreas: ['Honeypot', 'Log Analysis', 'SSH / FTP / Telnet', 'Network Events'],
    engineeringNotes: `Percobaan akses pada gambar adalah pengujian sendiri dari jaringan lab, bukan serangan nyata. Username dan password yang terlihat dibuat khusus untuk pengujian. ${REDACTION_NOTE}`,
    architecturalDecisions: [
      'Menyiapkan VM Debian 13 dan menjalankan container T-Pot',
      'Membuat username uji yang unik agar mudah dicari di log',
      'Menguji SSH, FTP, dan Telnet dari mesin lain',
      'Mencocokkan log honeypot dengan data di Kibana',
    ],
    gallery: [
      {
        src: tpotLogs,
        width: 1600,
        height: 379,
        caption: 'Log percobaan login uji lewat SSH, FTP, dan Telnet',
        alt: 'Log honeypot T-Pot untuk percobaan login SSH FTP dan Telnet dengan IP sumber disensor',
      },
      {
        src: tpotKibana,
        width: 1600,
        height: 312,
        caption: 'Pencarian event T-Pot di Kibana',
        alt: 'Kibana Discover menampilkan 8.642 dokumen dari T-Pot dengan kata kunci IP disensor',
      },
      {
        src: tpotContainers,
        width: 1600,
        height: 754,
        caption: 'Container T-Pot yang berjalan',
        alt: 'Terminal menampilkan daftar container T-Pot yang sedang berjalan',
      },
    ],
  },
  {
    id: 'wazuh-opensuse-installer',
    title: 'Installer Wazuh All-in-One untuk openSUSE Leap 16',
    displayTitle: 'Wazuh All-in-One Installer for openSUSE',
    focus: 'SIEM Deployment / Automation',
    cardDescription:
      'Script Bash yang memasang Wazuh Indexer, Manager, dan Dashboard langsung di openSUSE Leap 16 tanpa Docker.',
    problem:
      'Asisten instalasi resmi Wazuh butuh beberapa penyesuaian agar bisa berjalan di openSUSE Leap 16.',
    solution:
      'Saya membuat script pembungkus untuk asisten instalasi resmi yang menangani perbedaan openSUSE, lalu memeriksa layanan dan koneksi HTTPS setelah instalasi selesai.',
    impact:
      'Saya jadi lebih paham komponen Wazuh, urutan pemasangannya, dan pentingnya validasi setelah instalasi.',
    documentedOutput:
      'Instalasi single-node selesai dan lolos pengecekan Indexer serta Dashboard. Script dan panduannya tersedia di GitHub.',
    techStack: ['Bash', 'Wazuh', 'openSUSE Leap 16', 'systemd', 'RPM'],
    cardTechStack: ['Bash', 'Wazuh', 'openSUSE', 'systemd'],
    role: 'Cybersecurity / Blue Team Intern',
    environment: ['openSUSE Leap 16', 'Wazuh 4.14', 'Single-node'],
    focusAreas: ['SIEM Deployment', 'Automation', 'Post-install Validation'],
    engineeringNotes: 'Alamat dashboard, username, dan password hasil instalasi pada gambar sengaja disensor.',
    architecturalDecisions: [
      'Menyesuaikan asisten instalasi resmi dengan openSUSE',
      'Memasang komponen lewat RPM dan systemd tanpa Docker',
      'Memeriksa layanan dan endpoint HTTPS setelah instalasi',
      'Menampilkan port yang dibutuhkan agent dan dashboard',
    ],
    repositoryUrl: 'https://github.com/Iszz100/Wazuh-all-in-one-yml',
    repositoryLabel: 'Lihat Repository',
    gallery: [
      {
        src: installerResult,
        width: 800,
        height: 520,
        caption: 'Instalasi selesai dan lolos validasi',
        alt: 'Terminal menampilkan instalasi Wazuh all-in-one selesai dengan kredensial disensor',
      },
    ],
  },
  {
    id: 'psalm-static-analysis',
    title: 'Analisis Keamanan Kode PHP Menggunakan Psalm',
    displayTitle: 'PHP Static Analysis with Psalm',
    focus: 'Application Security',
    cardDescription:
      'Memindai kode Invoice Ninja dengan Psalm di VM lab dan membaca alur data yang ditandai sebagai temuan.',
    problem:
      'Saya ingin belajar mencari potensi masalah keamanan langsung dari kode, bukan hanya dari aplikasi yang sudah berjalan.',
    solution:
      'Saya menyiapkan Invoice Ninja, aplikasi open source berbasis Laravel, di VM Debian, menyesuaikan dependensinya, lalu menjalankan Psalm dan menelusuri alur data dari input pengguna.',
    impact:
      'Saya belajar bahwa temuan alat otomatis perlu diperiksa lagi sebelum disebut sebagai kerentanan.',
    documentedOutput: 'Psalm selesai memindai kode dan melaporkan 191 temuan untuk ditinjau.',
    techStack: ['Psalm', 'PHP', 'Laravel', 'Composer', 'Debian'],
    cardTechStack: ['Psalm', 'PHP', 'Laravel', 'Debian'],
    role: 'Cybersecurity / Blue Team Intern — Hands-on Lab',
    environment: ['Debian VM', 'Invoice Ninja (open source)', 'VS Code SSH'],
    focusAreas: ['Static Analysis', 'Taint Analysis', 'Code Review'],
    engineeringNotes:
      'Angka 191 adalah laporan alat, bukan jumlah kerentanan yang sudah terkonfirmasi.',
    architecturalDecisions: [
      'Menyiapkan salinan kode di VM lab',
      'Menyelesaikan masalah dependensi sebelum pemindaian',
      'Menjalankan Psalm dan mencatat hasilnya',
      'Menelusuri alur data dari input sampai dipakai aplikasi',
    ],
    gallery: [
      {
        src: psalmResult,
        width: 1404,
        height: 845,
        caption: 'Hasil pemindaian Psalm pada kode Invoice Ninja',
        alt: 'Terminal menampilkan alur data dan ringkasan 191 errors found dari Psalm',
      },
    ],
  },
].map(withGallery)
