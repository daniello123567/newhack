import React from 'react'
import Svg2 from './Svg2'
import Link from 'next/link'
import LocalFont from "next/font/local"
  const Protextsb= LocalFont({src:"../fontoto/FontsFree-Net-SFProText-Semibold.ttf"})
  const Distextsb = LocalFont({src:"../fontoto/FontsFree-Net-SFProDisplay-Semibold.ttf"})
  const regular = LocalFont({src:"../fontoto/FontsFree-Net-SFProText-Regular.ttf"})

function Body() {
  return (
    <div><h1 className={`${Distextsb.className} txtCol mt-[22px] md:text-[86px] md:mb-[10px] md:mt-[29px] text-center mb-[10px] tracking-[-0.24px] text-[48px] `}>Find Devices</h1>
<div className={`${Protextsb.className} txtCol md:text-[24px] md:contain-inline-size-[500px] md:max-w-[500px] md:leading-[28px]  text-[21px]  leading-[25px] mb-[20px] contain-inline-size-[315px] mx-auto h-[100px] max-w-[300px]  text-wrap text-center`}>Find your iPhone, iPad, Mac, Apple&nbsp;Watch, AirPods, or Beats. Or help locate Family Sharing devices.</div>
<div className='mt-[40px] flex flex-col items-center cursor-pointer '>
<div className=' md:h-[182px] flex items-center flex-col h-[272.8px]'>
  <button className={` ${Protextsb.className} w-fit h-fit mb-[24px] rounded-full md:mb-[0px] bg-black h-[44px] w-[146px] active:bg-gray-700`} title='btn'>
    <Link  href={'/Signin'} className='w-[146px]  flex items-center justify-center  rounded-[22px] text-[19px] md:mb-[0px] h-[44px]  text-white'>Sign in</Link>
  </button>



  <div className='txtCol2 flex items-center mt-[40px] text-[17px] '>
    <Link href={"https://support.apple.com/guide/icloud/mm6b1aa045/icloud"} className={`cursor-pointer ${regular.className} `}>Learn more about Find Devices</Link>
    <Svg2/>


  </div>
  </div>
</div>

    </div>
  )
}

export default Body
