import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header >
<nav className='gap-3'>
            <Link href="/" className='flex gap-2'>
            <Image src="/icons/logo.png" alt='logo' width={24} height={24}/>
            <p>Dev Event</p>
            </Link>

            <ul >
                <Link href="/">Home</Link>
                <Link href="/">Events</Link>
                <Link href="/">Create Event</Link>
                
            </ul>
        </nav>
    </header>
  )
}

export default Navbar