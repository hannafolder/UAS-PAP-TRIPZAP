import React, { useState } from 'react';

const durations = [
    { label: 'Half Day', detail: '4 jam', icon: 'bi-sun' },
    { label: 'Full Day', detail: '8 jam', icon: 'bi-brightness-high' },
    { label: 'Sunset Cruise', detail: '3 jam', icon: 'bi-sunset' },
    { label: 'Overnight', detail: '2 hari', icon: 'bi-moon-stars' }
];

export default function Booking() {
    const [duration, setDuration] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        if (!duration) {
            alert('Please select a Rental Duration first.');
            return;
        }

        alert(`Thank you! Your search has been received. Rental duration: ${duration.label} (${duration.detail}).`);
    }

    return (
        <div className="container booking-wrap">
            <form className="booking-card" onSubmit={handleSubmit}>

                <label>
                    <span>DESTINATION</span>
                    <select>
                        <option>Select destination</option>
                        <option>Maldives</option>
                        <option>Caribbean</option>
                        <option>Mediterranean</option>
                    </select>
                </label>

                <label>
                    <span>CHECK IN</span>
                    <input type="date" />
                </label>

                {/* BOOTSTRAP DROPDOWN: RENTAL DURATION */}
                <div className="rental-field">
                    <span className="rental-label">RENTAL DURATION</span>

                    <div className="dropdown">
                        <button
                            className="rental-toggle dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            {duration ? `${duration.label} (${duration.detail})` : 'Select duration'}
                        </button>

                        <ul className="dropdown-menu rental-menu">
                            {durations.map((d) => (
                                <li key={d.label}>
                                    <a
                                        className={`dropdown-item ${duration?.label === d.label ? 'active' : ''}`}
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setDuration(d);
                                        }}
                                    >
                                        <i className={`bi ${d.icon} me-2`} />
                                        {d.label} ({d.detail})
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <label>
                    <span>GUESTS</span>
                    <select>
                        <option>All Guests</option>
                        <option>1-2 Guests</option>
                        <option>3-5 Guests</option>
                        <option>6+ Guests</option>
                    </select>
                </label>

                <button type="submit">
                    SEARCH <i className="bi bi-search" />
                </button>

            </form>
        </div>
    );
}