import React from 'react'
import PageTemplate from 'components/templates/PageTemplate'
import PageSentence from 'components/molecules/PageSentence'
import LineDivider from 'components/atoms/LineDivider'
import Image from 'next/image'
import SectionSentence from 'components/molecules/SectionSentence'
import {
  FiCode,
  FiLayout,
  FiDatabase,
  FiSmartphone,
  FiGlobe,
  FiServer,
  FiTerminal,
  FiFigma,
  FiBox,
} from 'react-icons/fi'
import SmallCardIcon from 'components/molecules/Card/SmallCardIcon'
import CardListIcon from 'components/molecules/Card/CardListIcon'
import FeatureCard from 'components/molecules/Card/FeatureCard'

const Skills = () => {
  return (
    <>
      <PageTemplate title='Keahlian - Zhaqy Wilson'>
        <section className="grid place-items-center" data-aos="zoom-in-up">
          <div className="text-center sm:w-10/12 md:w-8/12 lg:w-6/12">
            <PageSentence
              badge="KEAHLIAN & KOMPETENSI"
              title="Teknologi dan tools yang saya gunakan untuk membangun hal-hal luar biasa"
            />
          </div>
        </section>
        <LineDivider />

        {/* Front-End */}
        <section className="grid grid-cols-1 place-items-center gap-8 lg:grid-cols-2 lg:gap-5">
          <aside className="w-full sm:w-10/12 md:w-8/12 lg:w-full" data-aos="fade-up-right">
            <figure className="w-full h-[315px] relative">
              <Image
                src={'/images/ui-design-illustration.svg'}
                layout="fill"
                objectFit="fill"
                alt='Front-End Development'
              />
            </figure>
          </aside>
          <aside className="grid gap-12 place-items-center" data-aos="fade-up-left">
            <div className="sm:w-10/12 md:w-8/12 lg:w-full text-center lg:text-left">
              <SectionSentence
                badge="FRONT-END"
                title="Membangun antarmuka pengguna yang responsif dan modern"
                paragraph="Berpengalaman mengembangkan aplikasi web responsif menggunakan teknologi front-end terkini dengan fokus pada pengalaman pengguna yang optimal."
              />
            </div>
            <div className="grid gap-6 w-full place-items-end md:w-8/12 lg:w-full">
              <aside className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SmallCardIcon
                  title="HTML, CSS & JavaScript"
                  description="Fondasi utama dalam membangun web yang responsif dan interaktif."
                  icon={<FiCode />}
                />
                <SmallCardIcon
                  title="React & Tailwind CSS"
                  description="Membangun UI modern dengan komponen reusable dan utility-first CSS."
                  icon={<FiLayout />}
                />
              </aside>
            </div>
          </aside>
        </section>

        {/* Backend & Framework */}
        <section className="grid grid-cols-1 place-items-center gap-8 lg:grid-cols-2 lg:gap-5">
          <aside className="grid gap-12 place-items-center" data-aos="fade-up-right">
            <div className="sm:w-10/12 md:w-8/12 lg:w-full text-center lg:text-left">
              <SectionSentence
                badge="BACKEND & FRAMEWORK"
                title="Membangun solusi server-side yang handal dan skalabel"
                paragraph="Mengembangkan aplikasi web full-stack dengan berbagai framework dan teknologi backend modern."
              />
            </div>
            <div className="grid gap-6 w-full place-items-end md:w-8/12 lg:w-full">
              <aside className="w-full grid grid-cols-1 gap-5">
                <CardListIcon icon={<FiServer />} title="Node.js" />
                <CardListIcon icon={<FiGlobe />} title="Laravel & Vue.js" />
                <CardListIcon icon={<FiDatabase />} title="SQL & Database" />
              </aside>
            </div>
          </aside>
          <aside className="w-full sm:w-10/12 md:w-8/12 lg:w-full" data-aos="fade-up-left">
            <figure className="w-full h-[450px] relative">
              <Image
                src={'/images/development-illustration.svg'}
                layout="fill"
                objectFit="fill"
                alt='Backend Development'
              />
            </figure>
          </aside>
        </section>

        {/* Keahlian Lainnya */}
        <section className="grid place-items-center gap-16">
          <div className="text-center sm:w-10/12 md:w-8/12 lg:w-6/12" data-aos="zoom-in-up">
            <SectionSentence
              badge="KEAHLIAN LAINNYA"
              title="Tools dan teknologi tambahan dalam toolkit saya"
            />
          </div>
          <div className="w-full grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div data-aos="fade-up">
              <FeatureCard
                title="UI/UX Design - Figma"
                description="Merancang antarmuka intuitif dan user-friendly menggunakan Figma dengan prinsip user-centered design."
                icon={<FiFigma />}
              />
            </div>
            <div data-aos="fade-up">
              <FeatureCard
                title="Flutter"
                description="Membangun aplikasi mobile cross-platform yang responsif dan user-friendly."
                icon={<FiSmartphone />}
              />
            </div>
            <div data-aos="fade-up">
              <FeatureCard
                title="Python"
                description="Pemrograman dengan Python untuk berbagai kebutuhan pengembangan dan scripting."
                icon={<FiTerminal />}
              />
            </div>
            <div data-aos="fade-up">
              <FeatureCard
                title="Microsoft Office"
                description="Mahir menggunakan Word, Excel, Visio, dan PowerPoint untuk dokumentasi dan presentasi."
                icon={<FiBox />}
              />
            </div>
            <div data-aos="fade-up">
              <FeatureCard
                title="Google Workspace"
                description="Produktivitas dengan Google Docs, Sheets, dan Slides untuk kolaborasi tim."
                icon={<FiGlobe />}
              />
            </div>
            <div data-aos="fade-up">
              <FeatureCard
                title="Canva"
                description="Membuat desain grafis dan konten visual untuk presentasi dan media sosial."
                icon={<FiLayout />}
              />
            </div>
          </div>
        </section>
      </PageTemplate>
    </>
  )
}

export default Skills
