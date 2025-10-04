import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
const menus = [
    {
        title: "BOOK",
        submenu: [
            { label: "Flight Booking", data: "This is flight booking info ✈️" },
            { label: "Hotel Booking", data: "This is hotel booking info 🏨" },
        ],
    },
    {
        title: "MANAGE",
        submenu: [
            { label: "My Trips", data: "Manage your trips here 📂" },
            { label: "Check-in", data: "Online check-in details ✅" },
        ],
    },
    {
        title: "EXPERIENCE",
        submenu: [
            { label: "In-flight Dining", data: "See dining menu 🍽️" },
            { label: "Entertainment", data: "Explore movies & shows 🎬" },
        ],
    },
    {
        title: "HELP",
        submenu: [
            { label: "Contact Us", data: "Reach customer support ☎️" },
            { label: "FAQ", data: "Find answers to common questions ❓" },
        ],
    },
];

const MobileNavbar = () => {
    const [openMenu, setOpenMenu] = useState(null);

    // State to track which specific submenu data is active (e.g., 'BOOK-Submenu 1', or null)
    const [activeSub, setActiveSub] = useState(null);

    // Function to toggle the main menu open/closed state
    const toggleMenu = (title) => {
        // If the same menu is clicked, close it (set to null), otherwise open the new one.
        const newOpenMenu = openMenu === title ? null : title;
        setOpenMenu(newOpenMenu);

        // IMPORTANT: Close any currently displayed submenu data when the main menu changes.
        setActiveSub(null);
    };




    return (






        <div className="w-full bg-gray-800 text-white min-h-screen p-4">
            {menus.map((menu, i) => (
                <div key={i} className="mb-2">
                    {/* Main Menu */}
                        <button
                            className="w-full py-3 border-b border-gray-600 flex items-center justify-center relative"
                            onClick={() => toggleMenu(menu.title)}
                        >
                            {menu.submenu && <span className="absolute left-0">{openMenu === menu.title ? <FaChevronDown /> : ""}</span>}
                            {menu.title}
                        </button>

                    {/* Submenu */}
                    {openMenu === menu.title && menu.submenu && (
                        <div className="bg-white text-black rounded p-3  transition">
                            {menu.submenu.map((sub, j) => (
                                <div key={j} className="mb-2">
                                    {/* Submenu button */}
                                    <button
                                        className="w-full py-2 border-b text-left hover:bg-gray-100 flex justify-between items-center"
                                        onClick={() =>
                                            setActiveSub(
                                                activeSub === `${menu.title}-${sub.label}`
                                                    ? null
                                                    : `${menu.title}-${sub.label}`
                                            )
                                        }
                                    >
                                        {sub.label}
                                        {activeSub === `${menu.title}-${sub.label}` && (
                                            <>
                                                <FaChevronDown />
                                            </>
                                        )}
                                    </button>

                                    {/* Show data just below the clicked submenu */}
                                    {activeSub === `${menu.title}-${sub.label}` && (
                                        <div className="mt-2 p-3 bg-gray-100 rounded shadow">
                                            {sub.data}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>







        // <div className="w-80 bg-gray-800 text-white min-h-screen p-4">
        //     {/* Book */}
        //     <button
        //         className="w-full py-3 border-b border-gray-600 text-left"
        //         onClick={() => toggleMenu("book")}
        //     >
        //         BOOK
        //     </button>

        //     {/* Manage */}
        //     <button
        //         className="w-full py-3 border-b border-gray-600 text-left"
        //         onClick={() => toggleMenu("manage")}
        //     >
        //         MANAGE
        //     </button>

        //     {/* Loyalty */}
        //     <button
        //         className="w-full py-3 border-b border-gray-600 flex justify-between items-center"
        //         onClick={() => toggleMenu("experiance")}
        //     >
        //         EXPERIANCE
        //         {openMenu === "experiance" ? '👌' : '👍'}
        //     </button>

        //     {/* Help */}
        //     <button
        //         className="w-full py-3 border-b border-gray-600 text-left"
        //         onClick={() => toggleMenu("help")}
        //     >
        //         HELP
        //     </button>
        // </div>
    );
};

export default MobileNavbar;