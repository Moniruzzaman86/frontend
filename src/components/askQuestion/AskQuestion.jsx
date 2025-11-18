import React from "react";
import { Link } from "react-router-dom";
import { ReactIcons } from "../../assets/lib/ReactIcons";

export default function AskQuestion() {
    const { FaRegCircleQuestion } = ReactIcons;
    return (
        <Link className="flex flex-row flex-wrap items-center gap-x-1.5" to={"/"}>
            <FaRegCircleQuestion className="text-lg" />
            <span className="text-base font-medium">Ask a Question</span>
        </Link>
    );
}
