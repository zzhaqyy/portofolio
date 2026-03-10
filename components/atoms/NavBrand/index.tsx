import useMobileDeviceDetection from 'hooks/useMobileDetection'
import Link from 'next/link'
import React from 'react'

const NavBrand = () => {
  const isMobile = useMobileDeviceDetection()
  return (
    <>
      <div
        className={`select-none ${
          isMobile ? 'cursor-default' : 'cursor-pointer'
        }`}
      >
        <Link href={'/'} passHref>
          <div className="w-fit h-fit flex items-center gap-1">
            <span className="text-white font-bold text-lg">Zhaqy</span>
            <span className="text-badge font-bold text-lg">/</span>
          </div>
        </Link>
      </div>
    </>
  )
}

export default NavBrand
