import React from 'react';
import './globals.css';
import type {Metadata} from 'next'
import Footer from './components/Footer';
import Header from './components/header';

export const metadata:Metadata = {
  title:"Find Devices - Apple iCloud",
  icons:'/logo.png'
}
function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="en">

      <body>
        <Header/>
             {children}
             <Footer/>
      </body>


    </html>
  )
}

export default RootLayout
