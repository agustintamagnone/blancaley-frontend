"use client";

import Link from "next/link";
import { AiFillInstagram, AiFillPhone, AiFillTwitterSquare } from "react-icons/ai";

export default function Topbar() {
    return (
        <div className="bg-orange-500 flex justify-between items-center px-6 lg:px-20 py-1">
            <div className="flex justify-start items-center">
                <div className="flex gap-2">
                    <Link
                        href="https://www.instagram.com/blancaleypinturas/"
                        className="text-white hover:text-gray-200 transition ease-in-out duration-500"
                        prefetch={false}>
                        <AiFillInstagram className="h-6 w-6"/>
                    </Link>
                    <Link
                        href="https://wa.me/5493547504126"
                        className="text-white hover:text-gray-200 transition ease-in-out duration-500"
                        prefetch={false}>
                        <AiFillPhone className="h-6 w-6" />
                    </Link>
                    <a href="https://wa.me/5493547504126" className="text-white hover:text-gray-200 transition ease-in-out duration-500">
                        +54 9 3547 504126
                    </a>
                </div>
            </div>
        </div>
    );
}