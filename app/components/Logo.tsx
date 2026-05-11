import Image from 'next/image'
import React from 'react'

function Logo() {
  return (
    <div className='w-full mt-[2.7em] pt-[22px] md:pt-[50px] flex items-center justify-center h-[126.2px] md:h-[154.2px] '>
      <div className='w-[100px] h-[100px] '>
        <Image alt='image' className='object-contain w-full h-full' width={1080} src={'/logo.png'} height={1080}/>
      </div>
    </div>
  )
}

export default Logo
