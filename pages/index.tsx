import Head from 'next/head'
import Image from 'next/image'
import React, { useState } from 'react'
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiLayout,
  FiLayers,
  FiCode,
  FiDatabase,
  FiServer,
  FiSmartphone,
  FiPackage,
  FiCpu,
} from 'react-icons/fi'
import {
  SiHtml5,
  SiCss3,
  SiFigma,
  SiJavascript,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiLaravel,
  SiVuedotjs,
  SiFlutter,
  SiPython,
  SiNextdotjs,
} from 'react-icons/si'

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const experiences = [
    {
      date: 'Feb 2025 - Sekarang',
      title: 'Ketua Komisi D',
      org: 'DPM FAST UAD',
      description:
        'Memimpin Komisi D di Dewan Perwakilan Mahasiswa Fakultas Sains dan Teknologi Terapan, Universitas Ahmad Dahlan. Mengkoordinasikan kegiatan advokasi dan pengawasan kepentingan mahasiswa fakultas.',
      image: '/images/experience-1.jpeg',
    },
    {
      date: 'Agu 2024 - Sep 2024',
      title: 'Divisi Perlogkom',
      org: 'Panitia Pengenalan Kampus',
      description:
        'Bertanggung jawab dalam divisi perlengkapan dan logistik pada Program Pengenalan Kampus di Universitas Ahmad Dahlan. Mengelola kebutuhan logistik dan memastikan kelancaran acara.',
      image: '/images/experience-2.jpeg',
    },
  ]

  const skillCategories = [
    {
      badge: 'FRONT-END DEVELOPMENT',
      title: 'Membangun antarmuka web yang responsif, cepat, dan interaktif',
      description: 'Spesialisasi utama saya — menggunakan teknologi front-end modern untuk menciptakan pengalaman pengguna yang menarik dengan performa tinggi.',
      illustration: '/images/development-illustration.svg',
      featured: true,
      cards: [
        { icon: <SiReact />, title: 'React & Next.js', desc: 'SPA & SSR dengan performa tinggi dan SEO optimal.' },
        { icon: <SiTailwindcss />, title: 'Tailwind CSS', desc: 'Styling utility-first untuk desain yang konsisten dan cepat.' },
        { icon: <SiJavascript />, title: 'JavaScript ES6+', desc: 'Fondasi kuat dalam JavaScript modern dan TypeScript.' },
        { icon: <SiHtml5 />, title: 'HTML & CSS', desc: 'Markup semantik dan styling responsif untuk semua perangkat.' },
      ],
    },
    {
      badge: 'UI DESIGN',
      title: 'Mengubah ide menjadi desain yang menarik dan fungsional',
      description: 'Membuat desain antarmuka yang modern dan prototipe interaktif untuk memvisualisasikan konsep produk digital.',
      illustration: '/images/ui-design-illustration.svg',
      cards: [
        { icon: <FiLayout />, title: 'Beautiful Design', desc: 'Membuat desain modern dan responsif menggunakan Figma.' },
        { icon: <FiLayers />, title: 'Prototype', desc: 'Membuat prototipe interaktif untuk pengujian user experience.' },
      ],
    },
    {
      badge: 'BACK-END',
      title: 'Membangun server dan API yang handal dan skalabel',
      description: 'Mengembangkan sisi server aplikasi dengan arsitektur yang terstruktur dan database yang efisien.',
      illustration: '/images/development-illustration-2.svg',
      cards: [
        { icon: <FiServer />, title: 'Node.js & Laravel', desc: 'Server-side development dengan arsitektur MVC yang terstruktur.' },
        { icon: <FiDatabase />, title: 'Python & SQL', desc: 'Pengelolaan data dan database yang efisien dan teroptimasi.' },
      ],
    },
    {
      badge: 'MOBILE',
      title: 'Mengembangkan aplikasi mobile cross-platform',
      description: 'Membuat aplikasi mobile yang berjalan di berbagai platform dengan satu codebase menggunakan Flutter.',
      illustration: '/images/project-asset-illustration.svg',
      cards: [
        { icon: <FiSmartphone />, title: 'Flutter', desc: 'Aplikasi cross-platform untuk Android dan iOS dari satu codebase.' },
        { icon: <FiPackage />, title: 'Full Stack Mobile', desc: 'Integrasi front-end mobile dengan back-end API.' },
      ],
    },
  ]

  const projects = [
    {
      title: 'Web Cetak Invoice Otomatis',
      description:
        'Aplikasi web untuk penjualan barang dengan fitur pengelolaan data transaksi dan pembuatan nota otomatis.',
      tech: 'JavaScript, React',
      year: '2024',
      image: '/images/project-invoice.png',
    },
    {
      title: 'MOBILIN - Rental Mobil',
      description:
        'UI/UX aplikasi mobile rental mobil dengan fitur booking dan manajemen kendaraan.',
      tech: 'Figma, Flutter',
      year: '2025',
      image: '/images/mobilin.png',
    },
    {
      title: 'Monitoring Kesehatan Anak',
      description:
        'Desain UI/UX dan front-end untuk aplikasi monitoring kesehatan anak yang responsif.',
      tech: 'Figma, JavaScript, Node.js',
      year: '2025',
      image: '/images/project-monitoring.jpeg',
    },
    {
      title: 'Sistem Penjualan Tiket',
      description:
        'Sistem penjualan tiket berbasis web dengan fitur ketersediaan tiket real-time, dan pemesanan secara online.',
      tech: 'Laravel, JavaScript, MySQL',
      year: '2026',
      image: '/images/project-reservasi.png',
    },
  ]

  return (
    <>
      <Head>
        <title>Muhammad Zhaqy Wilson - Portofolio</title>
      </Head>

      <div className="min-h-screen bg-dark text-white homepage-layout">
        {/* ── Navigation ── */}
        <nav className="fixed top-0 w-full z-50 bg-dark/90 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
            <a href="#" className="text-white font-bold text-lg">
              Zhaqy <span className="text-badge">/</span>
            </a>
            <div className="hidden md:flex gap-8">
              {[
                ['#about', 'Tentang'],
                ['#experience', 'Pengalaman'],
                ['#skills', 'Keahlian'],
                ['#projects', 'Proyek'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="text-muted hover:text-white text-sm transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden px-6 pb-5 flex flex-col gap-4 bg-dark/95">
              {[
                ['#about', 'Tentang'],
                ['#experience', 'Pengalaman'],
                ['#skills', 'Keahlian'],
                ['#projects', 'Proyek'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted hover:text-white text-sm transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* ── Hero ── */}
        <section className="pt-28 pb-16 px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
            {/* Code illustration */}
            <div className="w-44 h-44 md:w-56 md:h-56 flex-shrink-0 relative">
              <div className="absolute inset-0 rounded-xl border-2 border-badge/40 bg-gradient-to-br from-badge/10 to-transparent" />
              <div className="absolute inset-4 rounded-lg border border-badge/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-badge text-5xl md:text-6xl font-mono font-bold">
                  &lt;/&gt;
                </span>
              </div>
            </div>
            {/* Text */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Halo, Saya Zhaqy<span className="text-badge">.</span>
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl text-muted mt-2 font-light">
                Front-End Developer
              </p>
              <div className="flex items-center gap-3 sm:gap-4 mt-6 flex-wrap">
                <a href="https://linkedin.com/in/zhaqywilson" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-cardDark border border-borderLight hover:border-badge/30 transition-colors text-sm">
                  <FiLinkedin className="text-badge" />
                  <span className="text-muted hover:text-white transition-colors">LinkedIn</span>
                </a>
                
                <a href="https://github.com/zhaqywilson" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full bg-cardDark border border-borderLight hover:border-badge/30 transition-colors text-sm">
                  <FiGithub className="text-badge" />
                  <span className="text-muted hover:text-white transition-colors">GitHub</span>
                </a>
                <a href="mailto:2300016130@webmail.uad.ac.id" className="flex items-center gap-2 px-4 py-2 rounded-full bg-cardDark border border-borderLight hover:border-badge/30 transition-colors text-sm">
                  <FiMail className="text-badge" />
                  <span className="text-muted hover:text-white transition-colors">E-mail</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tech Logos Bar ── */}
        <div className="border-y border-borderLight">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-center gap-6 sm:gap-8 flex-wrap">
            <SiHtml5 className="text-2xl text-muted hover:text-[#E34F26] transition-colors cursor-default" />
            <SiCss3 className="text-2xl text-muted hover:text-[#1572B6] transition-colors cursor-default" />
            <SiJavascript className="text-2xl text-muted hover:text-[#F7DF1E] transition-colors cursor-default" />
            <SiTailwindcss className="text-2xl text-muted hover:text-[#06B6D4] transition-colors cursor-default" />
            <SiReact className="text-2xl text-muted hover:text-[#61DAFB] transition-colors cursor-default" />
            <SiLaravel className="text-2xl text-muted hover:text-[#FF2D20] transition-colors cursor-default" />
            <SiNextdotjs className="text-2xl text-muted hover:text-white transition-colors cursor-default" />
            <SiFlutter className="text-2xl text-muted hover:text-[#02569B] transition-colors cursor-default" />
            <SiFigma className="text-2xl text-muted hover:text-[#F24E1E] transition-colors cursor-default" />
          </div>
        </div>

        {/* ── About ── */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Tentang<span className="text-badge">.</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-12 items-start">
              {/* Profile Photo */}
              <div className="w-48 h-56 md:w-64 md:h-72 flex-shrink-0 rounded-lg bg-cardDark border border-borderLight overflow-hidden mx-auto md:mx-0 relative">
                <Image
                  src="/images/profile.jpeg"
                  layout="fill"
                  objectFit="cover"
                  quality={90}
                  alt="Muhammad Zhaqy Wilson"
                  className="rounded-lg"
                />
              </div>
              {/* Bio */}
              <div className="space-y-4">
                <p className="text-white leading-relaxed">
                  Mahasiswa Sistem Informasi di Universitas Ahmad Dahlan dengan fokus minat pada Software Engineering (Front-End & Web Development)
                </p>
                <p className="text-muted leading-relaxed">
                  Saat ini fokus saya adalah mempelajari dan menguasai kemampuan pengembangan web
                  esensial. Saya memiliki fondasi yang kuat di{' '}
                  <strong className="text-white font-semibold">HTML, CSS, JavaScript, PHP</strong>,{' '}
                  <strong className="text-white font-semibold">React</strong>, dan{' '}
                  <strong className="text-white font-semibold">Tailwind CSS</strong>.
                </p>
                <p className="text-muted leading-relaxed">
                  Selain itu, saya juga berpengalaman dengan{' '}
                  <strong className="text-white font-semibold">Figma</strong> untuk UI/UX Design,{' '}
                  <strong className="text-white font-semibold">Node.js</strong> dan{' '}
                  <strong className="text-white font-semibold">Laravel</strong> untuk backend, serta{' '}
                  <strong className="text-white font-semibold">Flutter</strong> untuk mobile
                  development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience ── */}
        <section id="experience" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Pengalaman<span className="text-badge">.</span>
            </h2>
            <div className="space-y-16">
              {experiences.map((exp, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-10 items-stretch">
                  {/* Content on the left */}
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="text-badge text-sm font-medium mb-2">
                      {exp.date}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="text-lg font-semibold">
                        {exp.title} | {exp.org}
                      </h3>
                      <FiArrowUpRight className="text-badge flex-shrink-0" />
                    </div>
                    <p className="text-muted leading-relaxed">{exp.description}</p>
                  </div>
                  {/* Experience Photo - Large on the right */}
                  <div className="w-full md:w-72 lg:w-80 flex-shrink-0">
                    <div className="relative w-full h-52 md:h-full min-h-[200px] rounded-lg overflow-hidden border border-borderLight bg-cardDark">
                      <Image
                        src={exp.image}
                        layout="fill"
                        objectFit="cover"
                        quality={85}
                        alt={exp.title}
                        className="rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills / Formation ── */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">
              Keahlian<span className="text-badge">.</span>
            </h2>
            <div className="space-y-28">
              {skillCategories.map((cat, i) => {
                // Featured hero card for the first item (Front-End)
                if (cat.featured) {
                  return (
                    <div
                      key={i}
                      className="relative rounded-2xl bg-gradient-to-br from-badge/10 via-cardDark to-cardDark border border-badge/30 p-8 md:p-12 overflow-hidden"
                    >
                      {/* Glow effect */}
                      <div className="absolute -top-24 -right-24 w-72 h-72 bg-badge/10 rounded-full blur-3xl pointer-events-none" />
                      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-badge/5 rounded-full blur-2xl pointer-events-none" />

                      <div className="relative flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
                        {/* Illustration */}
                        <div className="w-full lg:w-1/2 flex-shrink-0">
                          <div className="relative w-full h-72 sm:h-80 lg:h-[420px]">
                            <Image
                              src={cat.illustration}
                              layout="fill"
                              objectFit="contain"
                              quality={80}
                              alt={cat.badge}
                            />
                          </div>
                        </div>
                        {/* Content */}
                        <div className="w-full lg:w-1/2">
                          <span className="inline-block text-badge text-xs font-bold tracking-widest bg-badge/10 px-3 py-1 rounded-full mb-4">
                            ⭐ {cat.badge}
                          </span>
                          <h3 className="text-2xl md:text-4xl font-bold mt-1 mb-5 leading-snug">
                            {cat.title}
                          </h3>
                          <p className="text-muted leading-relaxed mb-8 text-base">
                            {cat.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {cat.cards.map((card, j) => (
                              <div
                                key={j}
                                className="p-5 rounded-lg bg-dark/60 border border-borderLight hover:border-badge/40 transition-colors backdrop-blur-sm"
                              >
                                <div className="flex items-center gap-3 mb-3">
                                  <div className="w-9 h-9 rounded-md bg-badge/15 flex items-center justify-center text-badge text-lg">
                                    {card.icon}
                                  </div>
                                  <span className="font-semibold text-sm">{card.title}</span>
                                </div>
                                <p className="text-muted text-sm leading-relaxed">{card.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                }

                // Normal layout for other categories
                return (
                  <div
                    key={i}
                    className={`flex flex-col ${
                      i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-10 lg:gap-16 items-center`}
                  >
                    {/* Illustration */}
                    <div className="w-full lg:w-1/2 flex-shrink-0">
                      <div className="relative w-full h-64 sm:h-80 lg:h-96">
                        <Image
                          src={cat.illustration}
                          layout="fill"
                          objectFit="contain"
                          quality={80}
                          alt={cat.badge}
                        />
                      </div>
                    </div>
                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                      <span className="text-badge text-sm font-bold tracking-widest">
                        {cat.badge}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold mt-3 mb-4 leading-snug">
                        {cat.title}
                      </h3>
                      <p className="text-muted leading-relaxed mb-8">{cat.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {cat.cards.map((card, j) => (
                          <div
                            key={j}
                            className="p-5 rounded-lg bg-cardDark border border-borderLight hover:border-badge/30 transition-colors"
                          >
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-9 h-9 rounded-md bg-badge/10 flex items-center justify-center text-badge text-lg">
                                {card.icon}
                              </div>
                              <span className="font-semibold text-sm">{card.title}</span>
                            </div>
                            <p className="text-muted text-sm leading-relaxed">{card.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Proyek<span className="text-badge">.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-cardDark border border-borderLight hover:border-badge/30 transition-colors group overflow-hidden"
                >
                  {/* Project Image */}
                  <div className="relative w-full aspect-video bg-gradient-to-br from-badge/10 to-primary/5">
                    <Image
                      src={project.image}
                      layout="fill"
                      objectFit="contain"
                      quality={80}
                      alt={project.title}
                      className="bg-cardDark"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold group-hover:text-badge transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-badge font-medium">{project.tech}</span>
                      <span className="text-xs text-muted">{project.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="py-8 px-6 border-t border-borderLight">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-muted text-sm">
              ©{new Date().getFullYear()} | Muhammad Zhaqy Wilson
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}

export default Home
