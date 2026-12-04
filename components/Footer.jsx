import React from 'react'

export default function Footer() {
    return (
        <footer>
            <div className="kontakt">
                <h2>
                    Kontakt
                </h2>

                <div className="kotakt_information">
                    <p>Torvesøvej 22, 1.</p>
                    <p>1131 København K</p>
                    <p>CVR: 22336187</p>
                    <p>Husk at du kan få fradrag for donationer på op til 16.600kr.</p>
                </div>

                <div className="partnere">
                    <h2>
                        Partnere
                    </h2>

                    <div className="partnere_navne">
                        <p>Anime</p>
                        <p>World Animal Protection</p>
                        <p>Fødevarestyrelsen</p>
                        <p>Faktalink</p>
                    </div>
                </div>
            </div>

            <div className="copyright">
                &copy; 2024 - Foreningen for Dyrevelfærd
            </div>
        </footer>
    )
}
