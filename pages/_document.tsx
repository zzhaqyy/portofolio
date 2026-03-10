import { Head, Html, Main, NextScript } from 'next/document'
import React from 'react'

const Document = () => {
  return (
    <Html lang='id'>
      <Head>
          <meta name="description" content="Muhammad Zhaqy Wilson - Portofolio Pribadi" />
          <meta name="robots" content="index, follow" />
          <meta name='tags' content='portofolio,developer,web,zhaqy,wilson,frontend,uiux,desain,yogyakarta' />
        <link
          rel="shortcut icon"
          href="/images/favicon.svg"
          type="image/x-icon"
        />
      </Head>
        <body>
            <Main />
            <NextScript />
        </body>
    </Html>
  )
}

export default Document
