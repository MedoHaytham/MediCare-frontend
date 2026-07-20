const Footer = () => {
    return (

        <footer className="bg-slate-900 text-white mt-24">

            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-8 py-16">

                <div>

                    <h2 className="text-3xl font-bold text-teal-400">

                        MediCare

                    </h2>

                    <p className="mt-4 text-gray-400">

                        Providing healthcare solutions with trusted medicines and diagnostics.

                    </p>

                </div>

                <div>

                    <h3 className="font-semibold mb-3">

                        Quick Links

                    </h3>

                    <ul className="space-y-2 text-gray-400">

                        <li>Home</li>

                        <li>Medicines</li>

                        <li>Doctors</li>

                        <li>Lab Tests</li>

                    </ul>

                </div>

                <div>

                    <h3 className="font-semibold mb-3">

                        Services

                    </h3>

                    <ul className="space-y-2 text-gray-400">

                        <li>Emergency</li>

                        <li>Medicine Delivery</li>

                        <li>Lab Reports</li>

                    </ul>

                </div>

                <div>

                    <h3 className="font-semibold mb-3">

                        Contact

                    </h3>

                    <p className="text-gray-400">

                        support@medicare.com

                    </p>

                    <p className="text-gray-400">

                        +1 800 MEDICARE

                    </p>

                </div>

            </div>

            <div className="text-center border-t border-slate-700 py-5 text-gray-400">

                © 2026 MediCare

            </div>

        </footer>

    );
};

export default Footer;