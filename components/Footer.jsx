import React from 'react'

export default function Footer() {
    return (
        <footer className='moreInformation__'>
            <div className="moreInformation__kontakt">
                <h1 className='moreInformation__header'>
                    Kontakt
                </h1>

                <div className="moreInformation__adress">
                    <p className='moreInformation__paragraph'>Torvesøvej 22, 1.</p>
                    <p className='moreInformation__paragraph'>1131 København K</p>
                    <p className='moreInformation__paragraph'>CVR: 22336187</p>
                    <p className='moreInformation__paragraph'>Husk at du kan få fradrag for donationer på op til 16.600kr.</p>
                </div>

                <div className="moreInformation__partnere">
                    <h1 className='moreInformation__header'>
                        Partnere
                    </h1>

                    <div className="moreInformation__partnerenNavne">
                        <p className='moreInformation__paragraph'>Anime</p>
                        <p className='moreInformation__paragraph'>World Animal Protection</p>
                        <p className='moreInformation__paragraph'>Fødevarestyrelsen</p>
                        <p className='moreInformation__paragraph'>Faktalink</p>
                    </div>
                </div>
            </div>

            <div className="moreInformation__copyright">
                &copy; 2024 - Foreningen for Dyrevelfærd
            </div>
        </footer>
    )
}
