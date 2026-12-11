import Image from "next/image";
import Link from "next/link";

const iconProps = { width: 22, height: 22, viewBox: "0 0 24 24", "aria-hidden": true } as const;

// TikTok has no href yet: it shows as a plain icon until the profile URL is added.
const socialLinks: { name: string; href?: string; icon: React.ReactNode }[] = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/19ypmkDdz5/",
    icon: (
      <svg {...iconProps} fill="currentColor">
        <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    icon: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/gozoonuk?hvrq=MzBta2ZicjUxaXBh",
    icon: (
      <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth={2.2}>
        <rect x="2" y="2" width="20" height="20" rx="5.5" />
        <circle cx="12" cy="12" r="4.6" />
        <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@gozoonuk?si=zFvVPw-cGEQkUu0Y",
    icon: (
      <svg {...iconProps} fill="currentColor">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="grid grid-cols-1 md:grid-cols-2 min-[1121px]:grid-cols-[280px_230px_220px_300px] gap-[48px] px-[28px] min-[1121px]:px-[max(60px,calc((100vw-1215px)/2))] pt-[34px] pb-[18px] text-[#dbe6ff] bg-gradient-to-br from-[#00246d] to-[#001241]">
      <div className="footer-brand">
        <Image 
          src="/assets/go-zoon-logo-horizontal.png" 
          alt="GO-ZOON" 
          width={155} 
          height={42} 
          className="w-[155px] h-auto mb-[18px]" 
        />
        <p className="block m-0 mb-[9px] text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">
          GO-ZOON is a UK food delivery marketplace built to be fair to restaurants, customers, and riders.
        </p>
      </div>
      
      <div>
        <h3 className="mb-[16px] text-white text-[15px] font-heading font-bold">Quick Links</h3>
        <div className="flex flex-col gap-[9px]">
          {["Home", "How It Works", "For Restaurants", "For Customers", "For Riders", "Why GO-ZOON", "Contact"].map((item) => {
            const id = item === "Home" ? "#home" : `#${item.toLowerCase().replace(/ /g, "-").replace("for-", "")}`;
            return (
              <Link 
                key={item} 
                href={id} 
                className="block m-0 text-[#dbe6ff] text-[13px] leading-[1.45] font-[650] hover:text-white transition-colors"
              >
                {item}
              </Link>
            )
          })}
        </div>
      </div>
      
      <div>
        <h3 className="mb-[16px] text-white text-[15px] font-heading font-bold">Contact Us</h3>
        <p className="block m-0 mb-[9px] text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">gozooncoming@gmail.com</p>
        <p className="block m-0 mb-[9px] text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">+44 7733648221</p>
        <div className="flex items-center gap-[18px] mt-[4px]">
          {socialLinks.map(({ name, href, icon }) =>
            href ? (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GO-ZOON on ${name}`}
                title={name}
                className="text-[#dbe6ff] hover:text-white transition-colors"
              >
                {icon}
              </a>
            ) : (
              <span key={name} aria-label={`${name} (coming soon)`} title={name} className="text-[#dbe6ff]">
                {icon}
              </span>
            )
          )}
        </div>
      </div>
      
      <div>
        <h3 className="mb-[16px] text-white text-[15px] font-heading font-bold">Important</h3>
        <p className="block m-0 mb-[9px] text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">
          GO-ZOON is currently in pilot stage. Features marked &quot;Planned&quot; are not yet live.
        </p>
      </div>
      
      <div className="col-span-1 md:col-span-2 min-[1121px]:col-span-4 flex flex-col md:flex-row justify-between gap-[20px] pt-[16px] border-t border-white/14">
        <p className="block m-0 mb-[9px] md:mb-0 text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">
          © 2026 GO-ZOON. All rights reserved.
        </p>
        <p className="block m-0 mb-[9px] md:mb-0 text-[#dbe6ff] text-[13px] leading-[1.45] font-[650]">
          Privacy Policy&nbsp;&nbsp; | &nbsp;&nbsp;Terms of Use
        </p>
      </div>
    </footer>
  );
}
