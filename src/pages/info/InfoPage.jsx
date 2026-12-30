import { Link, useParams } from "react-router-dom";

const PAGES = {
    about: ["About Clickmart", ["Clickmart is a phone and gadget shop for Bangladesh, built with React and Laravel.", "This site is a portfolio project. You can browse, fill a cart, sign in and place a test order, but nothing is sold or delivered."]],
    delivery: ["Delivery", ["Delivery costs ৳60 inside Dhaka and ৳120 everywhere else. The charge is added at checkout.", "You can follow an order with its invoice number on the Track order page."]],
    payment: ["Payment and EMI", ["Pay in cash when the parcel arrives.", "Product pages show monthly EMI plans by bank. The plan and any bank charge appear before you decide."]],
    warranty: ["Warranty", ["Each product page lists its own warranty period under Warranty.", "Keep your invoice, because the warranty starts on the date printed on it."]],
    returns: ["Returns", ["If a product arrives damaged or is not what you ordered, contact us with your invoice number and a photo of the product.", "Please keep the box and everything that came in it."]],
    privacy: ["Privacy", ["We use your name, phone number and address to handle your order.", "This is a demo and its data is reset often. Please do not enter real personal details."]],
};

export default function InfoPage() {
    const { page } = useParams();
    const [title, paragraphs] = PAGES[page] || ["Page not found", ["This page does not exist. Try one of the pages below."]];
    return (
        <section className="wrap py-12 lg:py-20">
            <h1 className="display text-4xl md:text-6xl">{title}</h1>
            <div className="mt-8 grid max-w-[65ch] gap-5 text-xl leading-relaxed">
                {paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                ))}
            </div>
            <nav aria-label="Information pages" className="mt-12 flex flex-wrap gap-2">
                {Object.entries(PAGES).map(([key, [name]]) => (
                    <Link key={key} to={`/info/${key}`} aria-current={key === page ? "page" : undefined} className={`chip ${key === page ? "chip-on" : ""}`}>
                        {name}
                    </Link>
                ))}
            </nav>
        </section>
    );
}
