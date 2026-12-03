import React from 'react';

function YachtAvailability() {

    const daftar = [
        {
            nama: 'Luxury Yacht',
            lokasi: 'Bali Marina',
            harga: 2500
        },
        {
            nama: 'Private Yacht',
            lokasi: 'Jakarta Marina',
            harga: 3000
        },
        {
            nama: 'Sailing Yacht',
            lokasi: 'Singapore Marina',
            harga: 2000
        }
    ];

    return (

        <section className="py-5">

            <div className="container">

                <div className="card shadow-sm">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <h4 className="mb-0">
                                Yacht Information & Availability
                            </h4>

                            <small className="text-muted">
                                Update Real-time
                            </small>

                        </div>

                        <div className="table-responsive">

                            <table className="table table-bordered table-striped table-hover align-middle">

                                <thead className="table-dark">

                                    <tr>
                                        <th>No</th>
                                        <th>Yacht Name</th>
                                        <th>Harbor Location</th>
                                        <th>Weekly Price</th>
                                        <th>Availability</th>
                                        <th>Action</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {daftar.map((kapal, index) => {

                                        const tersedia = index % 2 === 0;

                                        return (

                                            <tr key={kapal.nama}>

                                                <td>{index + 1}</td>

                                                <td className="fw-bold">
                                                    {kapal.nama}
                                                </td>

                                                <td>{kapal.lokasi}</td>

                                                <td>
                                                    ${kapal.harga} / week
                                                </td>

                                                <td>

                                                    <span className={`badge ${tersedia ? 'bg-success' : 'bg-danger'}`}>
                                                        {tersedia ? 'Available' : 'Booked'}
                                                    </span>

                                                </td>

                                                <td>

                                                    <button
                                                        className="btn btn-sm btn-primary"
                                                        disabled={!tersedia}
                                                        onClick={() => alert(`Anda memesan ${kapal.nama}`)}
                                                    >
                                                        {tersedia ? 'Pesan' : 'Penuh'}
                                                    </button>

                                                </td>

                                            </tr>

                                        );

                                    })}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default YachtAvailability;