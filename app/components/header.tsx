import React from 'react'
import Svg from './Svg'

function Header() {
  return (
    <div className='w-full pl-[16px] flex items-center z-[80] pr-[6px] mul h-[44px] fixed top-0 left-0 right-0    '>
      <div className='w-[36px] flex ml-auto items-center z-[90] justify-center h-[36px] rounded-[8px]'><Svg/></div>
    </div>
  )
}

export default Header
