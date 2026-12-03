import React from 'react';
import { Link } from 'react-router-dom';

import Hero from '../components/Hero.jsx';
import Booking from '../components/Booking.jsx';
import Reveal from '../components/Reveal.jsx';
import GoogleMaps from '../components/home/GoogleMaps';
import YachtAvailability from '../components/YachtAvailability';
import Seasons from '../components/home/Seasons.jsx';

const boats = [
    [
        'Luxury Yacht',
        'Superyacht Yacht',
        'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=900&q=85'
    ],
    [
        'Private Yacht',
        'Paraliba Yacht',
        'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=900&q=85'
    ],
    [
        'Sailing Yacht',
        'Paradise Yacht',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85'
    ]
];


const places = [
    [
        'Switzerland',
        'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85'
    ],
    [
        'United Kingdom',
        'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=900&q=85'
    ],
    [
        'Bangladesh',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85'
    ]
];


const newsImages = [
    'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85',
    'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=900&q=85'
];


const newsTitles = [
    'Top Companies Trends in The History of The Yacht Industry',
    'The Ultimate Guide to Luxury Boat Rentals',
    'Experience the Best Destinations by Yacht'
];


export default function Home() {

    return (

        <>

            {/* HERO SECTION */}

            <Hero />


            {/* BOOKING SECTION */}

            <Booking />


            {/* ABOUT TRIPZAP SECTION */}

            <section className="section-pad">

                <div className="container two-col">

                    <Reveal>

                        <img
                            className="about-photo"
                            src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1000&q=85"
                            onError={(e) => {
                                e.currentTarget.src = 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1000&q=85';
                            }}
                            alt="Yacht"
                        />

                    </Reveal>


                    <Reveal>

                        <div className="script-label">
                            About Tripzap
                        </div>

                        <h2>
                            Welcome to Tripzap, the <em>best yachting platform</em>
                        </h2>

                        <p>
                            Discover a world of unforgettable moments on the water.
                            We make finding and booking the perfect yacht simple,
                            comfortable, and memorable.
                        </p>

                        <p>
                            Explore exciting places and enjoy premium service
                            with our experienced team.
                        </p>

                        <Link
                            className="blue-btn"
                            to="/our-yachts"
                        >
                            DISCOVER MORE
                        </Link>

                    </Reveal>

                </div>

            </section>

{/* FLEET OF LUXURY BOATS */}

<section className="section-pad pale" id="fleet">

    <div className="container">

        <div className="section-title">

            <div className="script-label">
                Our Selection
            </div>

            <h2>Fleet of Luxury Boats</h2>

            <p>
                Find the perfect yacht for your next adventure.
            </p>

        </div>


        {/* BOOTSTRAP GRID */}

        <div className="row g-4">

            {boats.map((boat, index) => (

                <div
                    className="col-lg-4 col-md-6"
                    key={boat[1]}
                >

                    <Reveal
                        variant="tilt"
                        delay={index * 130}
                    >

                        {/* BOOTSTRAP CARD */}

                        <div className="card h-100 shadow-sm border-0">

                            <img
                                src={boat[2]}
                                className="card-img-top fleet-image"
                                alt={boat[1]}
                            />

                            <div className="card-body">

                                <small className="text-muted">
                                    {boat[0]}
                                </small>

                                <h5 className="card-title mt-2">
                                    {boat[1]}
                                </h5>

                                <div className="d-flex justify-content-between align-items-center mt-3">

                                    <h5 className="text-primary mb-0">
                                        $2,500
                                        <small className="text-muted">
                                            / day
                                        </small>
                                    </h5>

                                    <Link
                                        to="/our-yachts"
                                        className="btn btn-primary btn-sm"
                                    >
                                        View Details
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </Reveal>

                </div>

            ))}

        </div>


        <div className="center mt-4">

            <Link
                className="blue-btn"
                to="/our-yachts"
            >
                VIEW ALL YACHTS
            </Link>

        </div>

    </div>

</section>

<Seasons />

            {/* POPULAR DESTINATIONS */}

            <section className="section-pad">

                <div className="container">

                    <div className="section-title">

                        <div className="script-label">
                            Places To Go
                        </div>

                        <h2>
                            The Perfect Destinations
                        </h2>

                    </div>


                    <div className="three-grid">

                        {places.map((p, i) => (

                            <Reveal
                                key={p[0]}
                                variant="zoom"
                                delay={i * 150}
                            >

                                <Link
                                    className="home-destination"
                                    to="/popular-destinations"
                                >

                                    <img
                                        src={p[1]}
                                        alt={p[0]}
                                    />

                                    <b>
                                        {p[0]}
                                    </b>

                                </Link>

                            </Reveal>

                        ))}

                    </div>


                    <div className="center">

                        <Link
                            className="blue-btn"
                            to="/popular-destinations"
                        >
                            ALL DESTINATIONS
                        </Link>

                    </div>

                </div>

            </section>


            {/* WHY CHOOSE US */}

            <section className="why-section section-pad">

                <div className="container">

                    <div className="section-title">

                        <div className="script-label">
                            Why Choose Us
                        </div>

                        <h2>
                            Our Way to Success
                        </h2>

                    </div>


                    <div className="three-grid">

                        {[
                            ['bi-compass', 'Charter Guide'],
                            ['bi-water', '24/7 Help'],
                            ['bi-shield-check', 'Safety Service']
                        ].map((x) => (

                            <Reveal
                                key={x[1]}
                                variant="rise"
                                delay={x[1].length * 25}
                            >

                                <div className="why-card">

                                    <i className={'bi ' + x[0]} />

                                    <h3>
                                        {x[1]}
                                    </h3>

                                    <p>
                                        Enjoy a comfortable, safe and memorable
                                        yacht experience with our professional team.
                                    </p>

                                </div>

                            </Reveal>

                        ))}

                    </div>

                </div>

            </section>


            {/* PROMO SECTION */}

            <section className="promo">

                <div className="container">

                    <div className="script-label">
                        Feel the Ocean
                    </div>

                    <h2>
                        Your next adventure
                        <br />
                        starts here.
                    </h2>

                    <Link to="/our-yachts">
                        BOOK YOUR YACHT
                    </Link>

                </div>

            </section>


            {/* LATEST NEWS FEED */}

            <section
                className="section-pad"
                id="news"
            >

                <div className="container">

                    <div className="section-title">

                        <div className="script-label">
                            Latest News Feed
                        </div>

                        <h2>
                            Our Latest News Feed
                        </h2>

                    </div>


                    <div className="three-grid">

                        {newsTitles.map((title, i) => (

                            <Reveal key={title}>

                                <article className="home-card">

                                    <img
                                        className="news-img"
                                        src={newsImages[i]}
                                        alt="Yacht news"
                                    />

                                    <div className="home-card-body">

                                        <small>
                                            August {12 - i * 3}, 2026
                                        </small>

                                        <h3>
                                            {title}
                                        </h3>

                                        <a href="#contact">
                                            READ MORE →
                                        </a>

                                    </div>

                                </article>

                            </Reveal>

                        ))}

                    </div>

                </div>

            </section>


            {/* GOOGLE MAPS / OUR LOCATION */}

            <GoogleMaps />
        </>
    );
}