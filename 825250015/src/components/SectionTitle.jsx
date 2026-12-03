import React from 'react';

export default function SectionTitle({ script, title }) {
    return (
        <div className="section-title text-center mb-4">

            {script && (
                <span
                    className="section-title-script d-block"
                    style={{
                        fontFamily: "'Great Vibes', cursive",
                        fontSize: "32px",
                        color: "#e6a4ad"
                    }}
                >
                    {script}
                </span>
            )}

            <h2
                className="section-title-heading"
                style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: "700"
                }}
            >
                {title}
            </h2>

        </div>
    );
}