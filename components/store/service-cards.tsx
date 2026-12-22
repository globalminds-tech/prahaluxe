import { Award, Headset, PackageOpen, ShieldCheck, Truck } from "lucide-react";

const CARDS = [
  { label: "Cash On Delivery", Icon: Truck },
  { label: "Quality Assured", Icon: Award },
  { label: "Secure Payment", Icon: ShieldCheck },
  { label: "Easy Return", Icon: PackageOpen },
  { label: "Customer Support", Icon: Headset },
];

/** Row of store promises (black and gold cards). Not shown on the home page at the moment. */
export function ServiceCards() {
  return (
    <section aria-label="Our services" className="w-full bg-black py-3 sm:py-4">
      <ul className="mx-auto grid max-w-[1100px] grid-cols-2 gap-3 px-4 sm:grid-cols-3 sm:gap-4 sm:px-6 md:grid-cols-5">
        {CARDS.map(({ label, Icon }, i) => (
          <li
            key={label}
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-[#F7D174]/45 bg-[linear-gradient(180deg,#1a1308_0%,#0b0804_100%)] px-3 py-3.5 sm:py-4 text-center text-[#F5E9CC] shadow-[0_0_18px_rgba(247,209,116,0.08)] transition-colors hover:border-[#F7D174] ${
              i === CARDS.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <Icon className="h-9 w-9 text-[#F7D174]" strokeWidth={1.2} aria-hidden="true" />
            <span className="font-serif text-sm sm:text-[15px] tracking-wide">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
