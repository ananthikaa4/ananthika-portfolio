import React from 'react'
import Embed from './embed'

const list = "37i9dQZEVXbLZ52XmnySJg"; // Top 50 - India. Swap in any playlist id.

export default function Spotify() {
    return (
        <Embed src={`https://open.spotify.com/embed/playlist/${list}`} title="Spotify">
            <div className="sp">
                <div className="sp-art">Top 50<small>India</small></div>
                <div>
                    <h2>Top 50 - India</h2>
                    <p>This preview can't play music. On the live site the Spotify player opens right here.</p>
                    <a href={`https://open.spotify.com/playlist/${list}`} target="_blank" rel="noreferrer">Play on Spotify</a>
                </div>
            </div>
        </Embed>
    )
}

export const displaySpotify = () => <Spotify />
