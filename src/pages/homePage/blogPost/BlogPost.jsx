import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import BlogPostItemImg1 from "/images/system/system-image1.png";
import BlogPostItemImg2 from "/images/system/system-image2.png";
import BlogPostItemImg3 from "/images/system/system-image3.png";
import BlogPostItemImg4 from "/images/system/system-image4.png";
import BlogPostItemImg5 from "/images/system/system-image5.png";
import BlogPostItem from "./BlogPostItem";

export default function BlogPost() {
    return (
        <section className="block w-full">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 py-10 w-full bg-[#F9F9F9] rounded px-2.5">
                    <BlogPostItem image={BlogPostItemImg1} title={"Magnify Bussiness"} description={"Gurusus mal suada facis ipsum to and dolarorit ametion consectetur elitto more bulum ipsum"} urlLink={"Learn More"} icon={<FaChevronRight size={12} />} />
                    <BlogPostItem image={BlogPostItemImg2} title={"Magnify Bussiness"} description={"Gurusus mal suada facis ipsum to and dolarorit ametion consectetur elitto more bulum ipsum"} urlLink={"Learn More"} icon={<FaChevronRight size={12} />} />
                    <BlogPostItem image={BlogPostItemImg3} title={"Magnify Bussiness"} description={"Gurusus mal suada facis ipsum to and dolarorit ametion consectetur elitto more bulum ipsum"} urlLink={"Learn More"} icon={<FaChevronRight size={12} />} />
                    <BlogPostItem image={BlogPostItemImg4} title={"Magnify Bussiness"} description={"Gurusus mal suada facis ipsum to and dolarorit ametion consectetur elitto more bulum ipsum"} urlLink={"Learn More"} icon={<FaChevronRight size={12} />} />
                    <BlogPostItem image={BlogPostItemImg5} title={"Magnify Bussiness"} description={"Gurusus mal suada facis ipsum to and dolarorit ametion consectetur elitto more bulum ipsum"} urlLink={"Learn More"} icon={<FaChevronRight size={12} />} />
                </div>
            </div>
        </section>
    );
}