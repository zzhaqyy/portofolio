import React from 'react'

const Footer = () => {
  return (
    <>
      <footer className="mt-20 pb-8 border-t border-borderLight">
        <div className="pt-8 text-center">
          <p className="text-muted text-sm">
            ©{new Date().getFullYear()} | Muhammad Zhaqy Wilson
          </p>
        </div>
      </footer>
    </>
  )
}

export default Footer
