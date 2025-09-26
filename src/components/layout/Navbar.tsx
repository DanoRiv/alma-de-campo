// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'

// export default function Navbar() {
//   return (
//     <header>
//       <nav className='flex justify-evenly'>
//         <Link href={'/'} className='text-lg font-semibold'>
//           <Image
//             src='/logo-negro-sf.png'
//             alt='Alma de Campo Logo'
//             width={100}
//             height={100}
//             className='h-10 w-auto'
//           />
//         </Link>
//         <div className='flex justify-around'>
//           <a href="">Nuestros productos</a>
//           <a href="">Beneficios</a>
//           <a href="">Cómo ordenar</a>
//           <a href="">Sobre nosotros</a>
//         </div>
//         <button className=''>Pide Aquí</button>
//       </nav>
//     </header>
//   )
// }
'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from '../ui/Logo';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Logo color='black'/>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex space-x-6 text-gray-800 font-medium">
          <li><Link href="/">Inicio</Link></li>
          <li><Link href="/productos">Productos</Link></li>
          <li><Link href="/nosotros">Nosotros</Link></li>
          <li><Link href="/contacto">Contacto</Link></li>
        </ul>

        <Link
          href="/contacto"
          className="md:inline-block px-4 py-2 bg-brand-green text-white rounded hover:bg-brand-green transition-colors font-medium"
        >
          Pide Aquí
        </Link>

        {/* Botón hamburguesa para móvil */}
        <button
          className="md:hidden text-gray-800"
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          {menuOpen ? 'X': 'O'}
        </button>
      </nav>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-4">
          <ul className="flex flex-col space-y-3 font-medium text-gray-800">
            <li><Link href="/" onClick={toggleMenu}>Inicio</Link></li>
            <li><Link href="/productos" onClick={toggleMenu}>Productos</Link></li>
            <li><Link href="/nosotros" onClick={toggleMenu}>Nosotros</Link></li>
            <li><Link href="/contacto" onClick={toggleMenu}>Contacto</Link></li>
          </ul>
        </div>
      )}
    </header>
  )
}
