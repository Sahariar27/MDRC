import React from 'react';
import { useData } from '../context/DataContext';

export const SocialLinksSection: React.FC = () => {
  const { siteConfig } = useData();

  const socialLinks = siteConfig.socialLinks || {};

  const socialItems = [
    {
      id: 'facebook',
      name: 'Facebook',
      url: socialLinks.facebook || '',
      icon: (
        <svg 
          className="w-5 h-5 sm:w-6 sm:h-6 fill-white transition-transform duration-200 group-hover:scale-110" 
          viewBox="0 0 24 24" 
          aria-hidden="true"
        >
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
      ariaLabel: 'Visit MDRC on Facebook'
    },
    {
      id: 'twitter',
      name: 'X (formerly Twitter)',
      url: socialLinks.twitter || '',
      icon: (
        <svg 
          className="w-5 h-5 sm:w-6 sm:h-6 fill-white transition-transform duration-200 group-hover:scale-110" 
          viewBox="0 0 24 24" 
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      ariaLabel: 'Visit MDRC on X'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: socialLinks.youtube || '',
      icon: (
        <svg 
          className="w-6 h-6 sm:w-7 sm:h-7 fill-white transition-transform duration-200 group-hover:scale-110" 
          viewBox="0 0 24 24" 
          aria-hidden="true"
        >
          <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" 
          />
        </svg>
      ),
      ariaLabel: 'Visit MDRC on YouTube'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      url: socialLinks.instagram || '',
      icon: (
        <svg 
          className="w-5 h-5 sm:w-6 sm:h-6 stroke-white fill-none stroke-[2] transition-transform duration-200 group-hover:scale-110" 
          viewBox="0 0 24 24" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
      ariaLabel: 'Visit MDRC on Instagram'
    }
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string, name: string) => {
    if (!url || url.trim() === '' || url === '#') {
      e.preventDefault();
      console.info(`[Social Link] ${name} link is not configured yet in Admin Settings.`);
    }
  };

  return (
    <section 
      id="section-social-links" 
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16"
      aria-label="Official Social Media Channels"
    >
      {/* Blended Glass Container matching site aesthetic */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-slate-950/70 border border-white/[0.08] shadow-[0_12px_44px_0_rgba(0,0,0,0.6)] backdrop-blur-md py-10 sm:py-14 px-4 sm:px-8 text-center overflow-hidden">
        {/* Ambient background glow */}
        <div 
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10" 
          aria-hidden="true" 
        />

        {/* Section Heading matching screenshot */}
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-[0.25em] uppercase select-none mb-6 sm:mb-8">
          SOCIAL
        </h2>

        {/* Social Icons Row */}
        <div className="flex items-center justify-center gap-5 sm:gap-7 flex-wrap">
          {socialItems.map((item) => {
            const hasLink = Boolean(item.url && item.url.trim() !== '' && item.url !== '#');
            
            return (
              <a
                key={item.id}
                id={`social-link-${item.id}`}
                href={hasLink ? item.url : '#'}
                target={hasLink ? '_blank' : undefined}
                rel={hasLink ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleClick(e, item.url, item.name)}
                aria-label={item.ariaLabel}
                title={hasLink ? `${item.name}: ${item.url}` : `${item.name} (Configure in Admin)`}
                className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-white/90 flex items-center justify-center transition-all duration-200 shadow-md ${
                  hasLink 
                    ? 'hover:border-white hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer' 
                    : 'hover:border-white hover:bg-white/5 cursor-pointer'
                }`}
              >
                {item.icon}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
