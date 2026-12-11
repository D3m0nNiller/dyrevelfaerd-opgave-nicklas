"use client"

import Image from 'next/image'
import logo from "@/dyrevelfaerdResource/logo.png"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
    const pathname = usePathname()
    return (
        <header className='navigation__'>
            <div className='navigation__image'>
                <Image
                    src={logo}
                    alt='Logo'
                    height={48}
                    width={48}
                />
                <h2 className='navigation__header'>Foreningen for Dyrevelfærd</h2>
            </div>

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
                </ul>
            </nav>
        </header>
    )
}