import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-[#F3F4F6]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Brand Column — Exact Zookti Footer Left Block */}
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="relative inline-flex items-baseline text-4xl font-black tracking-tight text-black">
              <span>Ba</span>
              <span className="relative">
                <span
                  className="absolute -top-1 left-0 right-0 h-[4.5px] rounded-xs bg-[#F4A7C1]"
                  aria-hidden="true"
                />
                byk
              </span>
              <span>it</span>
            </span>
            <span className="mt-1 text-xs font-medium tracking-[0.26em] text-gray-600">
              store.babykit.com
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
            Maternity, postpartum recovery, organic baby apparel, feeding, OTC
            health care, and early learning essentials for families who want
            safe gear they can trust every day.
          </p>
        </div>

        {/* Quick Links — Exact Zookti Bulleted Column */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-bold text-black">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
            <li>
              <Link href="/about" className="hover:text-black">
                • About Us
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-black">
                • Browse All Products
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-black">
                • Track Your Order
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=health-otc-care"
                className="hover:text-black"
              >
                • Health &amp; OTC Care
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=postpartum-mother-care"
                className="hover:text-black"
              >
                • Postpartum Recovery
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Us — Exact Zookti Right Column */}
        <div className="md:col-span-4">
          <h3 className="text-sm font-bold text-black">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-600">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-700" />
              <span>Tulsipur-09, Dang, Nepal</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gray-700" />
              <span>store@babykit.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gray-700" />
              <div>
                <p>+977 9847943591</p>
                <p className="text-xs text-gray-500">Mon to Sat, 10am to 6pm</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Strip — Exact Zookti Gray Strip */}
      <div className="border-t border-gray-200 bg-[#E5E7EB]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-gray-600 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Babykit Group Pvt. Ltd. · All rights reserved</p>
          <p>
            Built by <span className="font-bold text-black">Babykit</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
