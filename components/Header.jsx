"use client"

import Image from 'next/image'
import logo from '@/img/logo.png'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header({ logout }) {
    const pathname = usePathname()
    return (
        <header className='navigation__'>
            <Link href="/" className='navigation__image'>
                <Image
                    src={logo}
                    alt='Logo'
                    height={48}
                    width={48}
                />
                <h1 className='navigation__header'>Foreningen for Dyrevelfærd</h1>
            </Link>

            <nav className='navigation__links'>
                <ul className='navigation__linksList'>
                    <Link href="/" className={pathname === "/" ? "active" : ""}>
                        Hjem
                    </Link>
                    <Link href="/bliv_frivilig" className={pathname === "/bliv_frivilig" ? "active" : ""}>
                        Bliv frivilig
                    </Link>
                    <Link href="/adopter" className={pathname.startsWith("/adopter") ? "active" : ""}>
                        Adopter et dyr
                    </Link>

                    {(logout || pathname.startsWith("/admin")) && (
                        <button type="submit" className="logout" commandfor="logout-question" command="show-modal">
                            Logout
                        </button>
                    )}
                </ul>
            </nav>
        </header>
    )
}