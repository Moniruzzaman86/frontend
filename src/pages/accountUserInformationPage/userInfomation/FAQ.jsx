import React from "react";

export default function FAQ() {
    return (
        <div className='flex flex-col flex-wrap w-full'>
            <span className='text-xl font-medium text-red-500'>FAQ</span>
            <div className='flex flex-col flex-wrap w-full mt-2.5'>
                <p className='text-base font-normal tracking-normal leading-[25px] text-red-500 text-justify'>
                    What happens when I update my email address (or mobile number)? Your
                    login email id (or mobile number) changes, likewise. You'll receive all
                    your account related communication on your updated email address (or
                    mobile number). When will my Easystore.online account be updated with
                    the new email address (or mobile number)? It happens as soon as you
                    confirm the verification code sent to your email (or mobile) and save
                    the changes. What happens to my existing Easystore.online account when I
                    update my email address (or mobile number)? Updating your email address
                    (or mobile number) doesn't invalidate your account. Your account remains
                    fully functional. You'll continue seeing your Order history, saved
                    information and personal details. Does my Seller account get affected
                    when I update my email address? Easystore.online has a 'single sign-on'
                    policy. Any changes will reflect in your Seller account also.
                </p>
            </div>
            <button
                className='bg-red-500 text-white py-2.5 px-2.5 text-base font-medium mt-5 w-full rounded hover:bg-black transition-all duration-300'
                type='button'
            >
                Deactivate Your Account
            </button>
        </div>
    );
}