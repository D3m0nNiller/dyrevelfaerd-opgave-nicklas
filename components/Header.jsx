import Image from 'next/image'
import logo from "@/dyrevelfaerdResource/logo.png"
import Link from 'next/link'

export default function Header() {
    return (
        <header>
            <div>
                <Image
                    src={logo}
                    alt='Logo'
                />
                <h2>Foreningen for Dyrevelfærd</h2>

            </div>

            <nav>
                <ul>
                    <Link href="/">Hjem</Link>
                    <Link href="/bliv_frivilig">Bliv frivilig</Link>
                    <Link href="/adopter">Adopter et dyr</Link>
                </ul>
            </nav>
        </header>
    )
}
