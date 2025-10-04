import React from 'react';

const ListMenu = ({ data }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {data.map(menu => (
                <div key={menu.title}>
                    <big className="footer-top-text ">{menu.title}</big>
                    <ul className="">
                        {menu.items.map((item) => (
                            <li key={item} className="hover:underline cursor-pointer text-[#a9a9a9] hover:bg-[#424242] w-fit">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default ListMenu;