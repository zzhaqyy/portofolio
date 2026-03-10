import ButtonLink from 'components/atoms/Button/ButtonLink'
import PageSentence from 'components/molecules/PageSentence'
import PageTemplate from 'components/templates/PageTemplate'
import React from 'react'

const PageNotFound = () => {
  return (
    <>
      <PageTemplate title='Halaman Tidak Ditemukan'>
        <section className="grid grid-cols-1 place-items-center gap-6" data-aos="zoom-in-up">
          <div className="w-full sm:w-10/12 md:w-8/12 grid grid-cols-1 place-items-center gap-12 lg:w-6/12">
            <div className="text-center">
              <PageSentence
                badge="ERROR"
                badgeStyle="error"
                title="Halaman yang Anda cari tidak ditemukan di website ini, silakan periksa kembali"
                description="Sistem tidak dapat menemukan halaman yang Anda cari, mungkin Anda salah path atau halaman telah dihapus."
              />
            </div>
            <div className="w-fit">
              <ButtonLink
                value="Kembali ke Beranda"
                href="/"
                color="white"
                style="light"
              />
            </div>
          </div>
        </section>
      </PageTemplate>
    </>
  )
}

export default PageNotFound
