import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <ul className="flex flex-row flex-wrap gap-x-2.5">
            {pageNumbers.map((number) => (
                <li key={number} className={currentPage === number ? "bg-red-500 text-white rounded" : "text-white bg-black  rounded"}>
                    <button className="py-1 w-[35px]" onClick={() => onPageChange(number)}>{number}</button>
                </li>
            ))}
        </ul>
    );
};

export default Pagination;
