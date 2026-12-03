import React from 'react';
import Reveal from '../Reveal.jsx';
import SectionTitle from '../SectionTitle.jsx';
import { seasons } from '../../data/data.js';

export default function Seasons() {

    return (

        <section className="section bg-blue-soft py-5">

            <div className="container">

                <Reveal>

                    <SectionTitle
                        script="Book Today"
                        title="Tabel Informasi & Ketersediaan Yacht"
                    />

                </Reveal>


                <Reveal delay={100}>

                    <div className="table-responsive">

                        <table className="table table-striped table-hover align-middle border">

                            <thead className="table-dark">

                                <tr>

                                    <th
                                        scope="col"
                                        className="text-center"
                                        style={{ width: '60px' }}
                                    >
                                        No
                                    </th>

                                    <th scope="col">
                                        Nama Yacht
                                    </th>

                                    <th scope="col">
                                        Lokasi Pelabuhan
                                    </th>

                                    <th scope="col">
                                        Tarif Mingguan
                                    </th>

                                    <th
                                        scope="col"
                                        className="text-center"
                                    >
                                        Status Ketersediaan
                                    </th>

                                    <th
                                        scope="col"
                                        className="text-center"
                                        style={{ width: '120px' }}
                                    >
                                        Aksi
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {seasons.map((s, i) => {

                                    const isAvailable = i % 2 === 0;

                                    return (

                                        <tr key={s.name}>

                                            <td className="text-center fw-bold">
                                                {i + 1}
                                            </td>

                                            <td className="fw-semibold">
                                                {s.name}
                                            </td>

                                            <td>
                                                {s.place}
                                            </td>

                                            <td>
                                                ${s.price} / week
                                            </td>

                                            <td className="text-center">

                                                {isAvailable ? (

                                                    <span className="badge bg-success px-3 py-2">
                                                        Available
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-danger px-3 py-2">
                                                        Penuh
                                                    </span>

                                                )}

                                            </td>

                                            <td className="text-center">

                                                <a
                                                    href="#"
                                                    className={`btn btn-sm ${
                                                        isAvailable
                                                            ? 'btn-primary'
                                                            : 'btn-secondary disabled'
                                                    }`}
                                                    onClick={(e) => e.preventDefault()}
                                                >
                                                    {isAvailable ? 'Pesan' : 'Penuh'}
                                                </a>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                </Reveal>

            </div>

        </section>

    );

}