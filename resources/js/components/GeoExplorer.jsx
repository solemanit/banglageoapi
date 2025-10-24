import React, { useEffect, useState } from "react";
import axios from "axios";

const GeoExplorer = () => {
    //const API_BASE = "http://127.0.0.1:8000/api/v1";
    const API_BASE = "https://universalservicehubbd.com/geoapi/public/api/v1";
    const TOKEN = "1|oJZBukQEyzj9UpObnACjULxKkvvMpNp4UqRnN7vYe36bef9a";

    const [divisions, setDivisions] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [upazilas, setUpazilas] = useState([]);
    const [unions, setUnions] = useState([]);

    const [selectedDivision, setSelectedDivision] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [selectedUpazila, setSelectedUpazila] = useState("");
    const [selectedUnion, setSelectedUnion] = useState("");

    // Configure Axios
    axios.defaults.headers.common["Authorization"] = `Bearer ${TOKEN}`;
    axios.defaults.headers.common["Accept"] = "application/json";

    // Fetch Divisions
    useEffect(() => {
        const fetchDivisions = async () => {
            try {
                const { data } = await axios.get(`${API_BASE}/divisions`);
                if (data.success) setDivisions(data.data);
            } catch (error) {
                console.error("Error loading divisions", error);
            }
        };
        fetchDivisions();
    }, []);

    // Fetch Districts when division changes
    useEffect(() => {
        if (!selectedDivision) return;
        const fetchDistricts = async () => {
            try {
                const { data } = await axios.get(
                    `${API_BASE}/districts/${selectedDivision}`
                );
                if (data.success) setDistricts(data.data);
            } catch (error) {
                console.error("Error loading districts", error);
            }
        };
        fetchDistricts();
    }, [selectedDivision]);

    // Fetch Upazilas when district changes
    useEffect(() => {
        if (!selectedDistrict) return;
        const fetchUpazilas = async () => {
            try {
                const { data } = await axios.get(
                    `${API_BASE}/upazilas/${selectedDistrict}`
                );
                if (data.success) setUpazilas(data.data);
            } catch (error) {
                console.error("Error loading upazilas", error);
            }
        };
        fetchUpazilas();
    }, [selectedDistrict]);

    // Fetch Unions when upazila changes
    useEffect(() => {
        if (!selectedUpazila) return;
        const fetchUnions = async () => {
            try {
                const { data } = await axios.get(
                    `${API_BASE}/unions/${selectedUpazila}`
                );
                if (data.success) setUnions(data.data);
            } catch (error) {
                console.error("Error loading unions", error);
            }
        };
        fetchUnions();
    }, [selectedUpazila]);

    // Reset cascading dropdowns
    const handleDivisionChange = (e) => {
        setSelectedDivision(e.target.value);
        setDistricts([]);
        setUpazilas([]);
        setUnions([]);
        setSelectedDistrict("");
        setSelectedUpazila("");
        setSelectedUnion("");
    };

    const handleDistrictChange = (e) => {
        setSelectedDistrict(e.target.value);
        setUpazilas([]);
        setUnions([]);
        setSelectedUpazila("");
        setSelectedUnion("");
    };

    const handleUpazilaChange = (e) => {
        setSelectedUpazila(e.target.value);
        setUnions([]);
        setSelectedUnion("");
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="container mx-auto flex items-center justify-between px-6 py-4">
                    <h1 className="text-xl font-bold text-gray-800 flex items-center">
                        <img
                            src="logo.svg"
                            alt="Logo"
                            className="inline-block w-6 h-6 mr-2"
                        />
                        বাংলা GEO API
                    </h1>
                    <nav className="space-x-6 text-sm font-medium">
                        <a
                            href="#find-location"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Find
                        </a>
                        <a
                            href="#introduction"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Intro
                        </a>
                        <a
                            href="#endpoints"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Endpoints
                        </a>
                        <a
                            href="#why-choose"
                            className="text-gray-600 hover:text-blue-600"
                        >
                            Why Us
                        </a>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-28 text-center bg-gradient-to-tr from-blue-700 via-blue-800 to-gray-900 text-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-4">
                        বাংলা GEO API Documentation
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto mb-8 text-blue-100">
                        A simple yet powerful API providing official
                        administrative data of Bangladesh — in Bangla & English.
                    </p>
                    <a
                        href="#find-location"
                        className="inline-block px-6 py-3 rounded-lg text-sm font-medium shadow-sm bg-blue-600 hover:bg-blue-700 transition-all"
                    >
                        🚀 Try Explorer
                    </a>

                    <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {[
                            {
                                icon: "⚡",
                                title: "Fast Responses",
                                desc: "Optimized endpoints served under 100ms average latency.",
                            },
                            {
                                icon: "🌐",
                                title: "Bilingual Data",
                                desc: "English & Bangla names available for all entries.",
                            },
                            {
                                icon: "🔒",
                                title: "Secure & Open",
                                desc: "Bearer token authentication and HTTPS secured endpoints.",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="bg-white text-gray-800 rounded-xl shadow p-6 hover:shadow-md transition-all"
                            >
                                <div className="text-3xl">{item.icon}</div>
                                <h3 className="text-lg font-semibold mt-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-gray-600 mt-1">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location Finder */}
            <section id="find-location" className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
                        Find Your Location
                    </h2>
                    <p className="text-gray-600 text-center max-w-xl mx-auto mb-12">
                        Explore Bangladesh’s administrative regions — from
                        Divisions to Unions.
                    </p>

                    {/* Stats */}
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16 px-4">
                        <div class="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl py-8 shadow-sm text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                            <h3 class="text-4xl font-extrabold text-blue-600 mb-1">
                                8
                            </h3>
                            <p class="text-sm font-medium text-gray-700 tracking-wide uppercase">
                                Divisions
                            </p>
                        </div>

                        <div class="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl py-8 shadow-sm text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                            <h3 class="text-4xl font-extrabold text-green-600 mb-1">
                                64
                            </h3>
                            <p class="text-sm font-medium text-gray-700 tracking-wide uppercase">
                                Districts
                            </p>
                        </div>

                        <div class="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-2xl py-8 shadow-sm text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                            <h3 class="text-4xl font-extrabold text-purple-600 mb-1">
                                492
                            </h3>
                            <p class="text-sm font-medium text-gray-700 tracking-wide uppercase">
                                Upazilas
                            </p>
                        </div>

                        <div class="bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200 rounded-2xl py-8 shadow-sm text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                            <h3 class="text-4xl font-extrabold text-pink-600 mb-1">
                                4500+
                            </h3>
                            <p class="text-sm font-medium text-gray-700 tracking-wide uppercase">
                                Unions
                            </p>
                        </div>
                    </div>

                    {/* Dropdown Form */}
                    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-md border border-gray-100 p-8">
                        <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
                            Search by Administrative Level
                        </h3>
                        <div className="space-y-6">
                            {/* Division */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Division
                                </label>
                                <select
                                    value={selectedDivision}
                                    onChange={handleDivisionChange}
                                    className="w-full border border-gray-300 rounded-md p-2.5 bg-white text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-100 transition-all"
                                >
                                    <option value="">Select Division</option>
                                    {divisions.map((div) => (
                                        <option key={div.id} value={div.id}>
                                            {div.name} - {div.bn_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* District */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    District
                                </label>
                                <select
                                    value={selectedDistrict}
                                    onChange={handleDistrictChange}
                                    disabled={!districts.length}
                                    className="w-full border border-gray-300 rounded-md p-2.5 bg-white text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-100 disabled:bg-gray-100 disabled:text-gray-400 transition-all"
                                >
                                    <option value="">Select District</option>
                                    {districts.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.name} - {d.bn_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Upazila */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Upazila
                                </label>
                                <select
                                    value={selectedUpazila}
                                    onChange={handleUpazilaChange}
                                    disabled={!upazilas.length}
                                    className="w-full border border-gray-300 rounded-md p-2.5 bg-white text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-100 disabled:bg-gray-100 disabled:text-gray-400 transition-all"
                                >
                                    <option value="">Select Upazila</option>
                                    {upazilas.map((u) => (
                                        <option key={u.id} value={u.id}>
                                            {u.name} - {u.bn_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Union */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Union
                                </label>
                                <select
                                    value={selectedUnion}
                                    onChange={(e) =>
                                        setSelectedUnion(e.target.value)
                                    }
                                    disabled={!unions.length}
                                    className="w-full border border-gray-300 rounded-md p-2.5 bg-white text-gray-800 focus:border-blue-500 focus:ring focus:ring-blue-100 disabled:bg-gray-100 disabled:text-gray-400 transition-all"
                                >
                                    <option value="">Select Union</option>
                                    {unions.map((u) => (
                                        <option key={u.id} value={u.id}>
                                            {u.name} - {u.bn_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {selectedUnion && (
                            <div className="mt-8 text-center bg-blue-50 border border-blue-100 rounded-md p-4">
                                <p className="text-gray-700 text-sm">
                                    <span className="font-semibold text-blue-600">
                                        You selected:
                                    </span>{" "}
                                    {selectedUnion}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Endpoints Section */}
            <section id="endpoints" className="py-20 bg-white">
                <div className="container mx-auto px-6 mb-12">
                    <div className="section-card max-w-3xl mx-auto">
                        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                            Introduction
                        </h2>
                        <p className="text-gray-600 mb-4">
                            The Bangladesh GEO API provides simple REST
                            endpoints to access official administrative data. It
                            includes Divisions, Districts, Upazilas, and Unions
                            — ideal for mapping, e-commerce, or logistics apps.
                        </p>
                        <p className="text-sm text-gray-700">
                            Base URL:{" "}
                            <code className="bg-gray-100 px-2 py-1 rounded text-blue-600">
                                https://web.test/api/v1
                            </code>
                        </p>
                    </div>
                </div>
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-semibold text-gray-800 mb-10 text-center">
                        API Endpoints
                    </h2>

                    <div className="space-y-8 max-w-3xl mx-auto">
                        <div className="section-card">
                            <h3 className="font-semibold text-gray-800 mb-2">
                                GET /divisions
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Retrieve all divisions in Bangladesh.
                            </p>
                            <pre className="code-block bg-gray-50 border border-gray-200 p-4 rounded text-sm overflow-auto">
                                {`{
    "success": true,
    "data": [
        {
        "id": 1,
        "name": "Dhaka",
        "bn_name": "ঢাকা"
        },
        ...
    ]
}`}
                            </pre>
                        </div>

                        <div className="section-card">
                            <h3 className="font-semibold text-gray-800 mb-2">
                                GET /districts/{`{divisionId}`}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Retrieve districts under a division.
                            </p>
                            <pre className="code-block bg-gray-50 border border-gray-200 p-4 rounded text-sm overflow-auto">
                                {`{
    "success": true,
    "data": [
        {
        "id": 1,
        "name": "Dhaka",
        "bn_name": "ঢাকা"
        },
        ...
    ]
}`}
                            </pre>
                        </div>

                        <div className="section-card">
                            <h3 className="font-semibold text-gray-800 mb-2">
                                GET /upazilas/{`{districtId}`}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Retrieve upazilas under a district.
                            </p>
                            <pre className="code-block bg-gray-50 border border-gray-200 p-4 rounded text-sm overflow-auto">
                                {`{
    "success": true,
    "data": [
        {
        "id": 1,
        "name": "Savar",
        "bn_name": "সাভার"
        },
        ...
    ]
}`}
                            </pre>
                        </div>

                        <div className="section-card">
                            <h3 className="font-semibold text-gray-800 mb-2">
                                GET /unions/{`{upazilaId}`}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Retrieve unions under an upazila.
                            </p>
                            <pre className="code-block bg-gray-50 border border-gray-200 p-4 rounded text-sm overflow-auto">
                                {`{
    "success": true,
    "data": [
        {
        "id": 1,
        "name": "Aminbazar",
        "bn_name": "আমিনবাজার"
        },
        ...
    ]
}`}
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className="container mx-auto py-20 bg-gray-50">
                <div className="bg-white py-10 rounded-lg border border-slate-200">
                    <div className="px-6 lg:px-8">
                        <div className="flex justify-between items-center flex-col-reverse lg:flex-row">
                            {/* Left Column */}
                            <div className="lg:pt-4">
                                <div className="lg:max-w-lg">
                                    <h2 className="text-base font-semibold leading-7 text-blue-600">
                                        Build Anything With A GEO API
                                    </h2>
                                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                        Empowering Your Innovations
                                    </p>
                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        From large-scale government projects to
                                        local e-commerce stores, our Geo API
                                        provides the foundational data to build
                                        smarter and more efficient applications.
                                    </p>

                                    <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-gray-600 lg:max-w-none">
                                        {[
                                            {
                                                title: "Government & Public Sector",
                                                desc: "Ideal for official dashboards, public service portals, and data-driven policy making.",
                                                icon: (
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046a4.5 4.5 0 014.504 4.272A4.5 4.5 0 0115.5 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.1a.75.75 0 101.1-1.02l-3.25-3.5a.75.75 0 00-1.1 0l-3.25 3.5a.75.75 0 101.1 1.02l1.95-2.1v4.59z"
                                                        clipRule="evenodd"
                                                    />
                                                ),
                                            },
                                            {
                                                title: "E-commerce & Logistics",
                                                desc: "Power your platform with district-based delivery, shipping zones, and address verification.",
                                                icon: (
                                                    <path d="M3.5 2.75a.75.75 0 00-1.5 0v14.5a.75.75 0 001.5 0v-4.392l1.657-.348a6.442 6.442 0 016.686 0L16.5 12.858V2.75a.75.75 0 00-1.5 0v7.821l-1.657-.348a4.943 4.943 0 00-5.172 0L3.5 12.858V2.75z" />
                                                ),
                                            },
                                            {
                                                title: "Mobile & Web Apps",
                                                desc: "Implement regional filtering, location-based content, and personalized user experiences.",
                                                icon: (
                                                    <path d="M15.5 2.75a.75.75 0 01.75.75v13a.75.75 0 01-1.5 0v-3.379a2.001 2.001 0 00-1.1-1.78L11.5 10.5v-3a.75.75 0 00-1.5 0v3l-2.4-1.121a2.001 2.001 0 00-1.1-1.78V3.5a.75.75 0 011.5 0v3.379c0 .468.216.91.58 1.186l2.4 1.121a.75.75 0 00.52 0l2.4-1.121A2.001 2.001 0 0014 6.879V3.5a.75.75 0 01.75-.75z" />
                                                ),
                                            },
                                            {
                                                title: "Data Analytics & Research",
                                                desc: "Utilize accurate geographical data for market research, demographic studies, and academic projects.",
                                                icon: (
                                                    <>
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M11.75 2.75a.75.75 0 01.75.75v13a.75.75 0 01-1.5 0V3.5a.75.75 0 01.75-.75z"
                                                            clipRule="evenodd"
                                                        />
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M8.25 2.75a.75.75 0 01.75.75v13a.75.75 0 01-1.5 0V3.5a.75.75 0 01.75-.75z"
                                                            clipRule="evenodd"
                                                        />
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M4.75 6.75a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0v-6a.75.75 0 01.75-.75z"
                                                            clipRule="evenodd"
                                                        />
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M15.25 6.75a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0v-6a.75.75 0 01.75-.75z"
                                                            clipRule="evenodd"
                                                        />
                                                    </>
                                                ),
                                            },
                                        ].map((item, i) => (
                                            <div
                                                className="relative pl-9"
                                                key={i}
                                            >
                                                <dt className="inline font-semibold text-gray-900">
                                                    <svg
                                                        className="absolute left-1 top-1 h-5 w-5 text-blue-600"
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                        aria-hidden="true"
                                                    >
                                                        {item.icon}
                                                    </svg>
                                                    {item.title}
                                                </dt>
                                                <dd className="inline">
                                                    {" "}
                                                    {item.desc}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div>
                                <img
                                    src="bangladesh.svg"
                                    alt="API Visualization"
                                    className="max-w-sm mx-auto lg:max-w-md"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 border-t border-gray-200 text-center text-sm text-gray-500 bg-white">
                <p>&copy; 2025 Bangladesh GEO API. All rights reserved. Developed By Soleman IT</p>
            </footer>
        </div>
    );
};

export default GeoExplorer;
