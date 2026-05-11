import Link from 'next/link'
import React from 'react'
import LocalFont from "next/font/local"
  const Protextsb= LocalFont({src:"../fontoto/FontsFree-Net-SFProText-Semibold.ttf"})
  const Distextsb = LocalFont({src:"../fontoto/FontsFree-Net-SFProDisplay-Semibold.ttf"})
  const regular = LocalFont({src:"../fontoto/FontsFree-Net-SFProText-Regular.ttf"})

function Footer() {
  const link = "https://www.apple.com/legal/privacy/"
  return (
    <div className={`${regular.className} w-full py-[30px]  txtCol3 text-[11px]  mt-[120px]  md:mt-[140px] md:h-[82px]  mb-0 footcol `}>
 <div className='flex items-center justify-center flex-col md:flex-row md:justify-between md:w-[690px] md:mx-auto'>
      <div className=' flex justify-between w-[289.983px] h-[22px]'>
        <Link href={link}>System status</Link>
        <Link href={link}>|</Link>
        <Link href={link} >Privacy Policy</Link>
        <Link href={link}>|</Link>

        <p >Terms & Conditions</p>
      </div>

<div className='w-[289.983px] h-[22px]'>Copyright © 2026 Apple Inc. All rights reserved.</div>
</div>
    </div>
  )
}

export default Footer
