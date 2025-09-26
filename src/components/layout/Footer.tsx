import Logo from "../ui/Logo";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className='text-center p-4 border-t mt-8 bg-brand-green text-white'>

      <div className="flex flex-row items-center justify-center space-x-4 md:space-x-8 mb-4">
        <Logo color='white' width={80} height={80} />
        <ul className='flex flex-row md:flex-row justify-center space-x-0 md:space-x-6 space-y-2 md:space-y-0'>
          <li><a href="/productos" className='text-gray-600 hover:text-green-600'>Nuestros productos</a></li>
          <li><a href="/beneficios" className='text-gray-600 hover:text-green-600'>Beneficios</a></li>
          <li><a href="/como-ordenar" className='text-gray-600 hover:text-green-600'>Cómo ordenar</a></li>
          <li><a href="/sobre-nosotros" className='text-gray-600 hover:text-green-600'>Sobre nosotros</a></li>
        </ul>

        <div className='mt-4'>
          <Link href="/contacto" className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors'>
            Faceboook
          </Link>
          <Link href="/contacto" className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors'>
            Instagram
          </Link>
          <Link href="/contacto" className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors'>
            Tiktok
          </Link>
<Link href="/contacto" className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors'>
            Faceboook
          </Link>

        </div>
      </div>
      
      <p className='text-sm text-gray-500'>
        &copy; {new Date().getFullYear()} Alma de Campo. All rights reserved.
      </p>
    </footer>
  )
}