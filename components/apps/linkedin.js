import React from 'react';
import { me, experience, roles } from '../../data/me';

// LinkedIn doesn't allow its pages inside other sites, so this window previews the profile and links to it.
export function LinkedIn() {
    return (
        <div className="h-full w-full overflow-y-auto windowMainScreen bg-gray-100 text-gray-900 text-sm">
            <div className="max-w-2xl mx-auto p-3 md:p-6">
                <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
                    <div className="h-24" style={{ background: "linear-gradient(100deg,#0b0a12,#4b2a8c)" }}></div>
                    <div className="px-5 pb-5">
                        <img src={me.photo} alt="Ananthika" className="w-28 h-28 rounded-full border-4 border-white -mt-16 object-cover relative" />
                        <h2 className="text-2xl font-bold mt-2">{me.name}</h2>
                        <p className="text-base">{me.tagline}</p>
                        <a href={me.linkedin} target="_blank" rel="noreferrer" className="inline-block mt-4 px-5 py-2 rounded-full text-white font-bold" style={{ backgroundColor: "#0a66c2" }}>
                            View my LinkedIn profile
                        </a>
                    </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-300 mt-3 p-5">
                    <h3 className="text-lg font-bold mb-3">Experience</h3>
                    {[...roles.slice(0, 1), ...experience].map(e => (
                        <div key={e.role} className="mb-4">
                            <div className="font-bold text-base">{e.role}</div>
                            <div>{e.org}</div>
                            <div className="text-gray-600">{e.when}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export const displayLinkedIn = () => <LinkedIn />;
