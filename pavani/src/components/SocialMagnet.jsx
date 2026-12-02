import { createElement } from 'react';
import { FileText, Home, Mail, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Dock, DockIcon } from '@/components/ui/dock';

const links = [
  { name: 'Email Pavani', href: 'mailto:eragadindlapavani2006@gmail.com', Icon: Mail },
  { name: 'Call Pavani', href: 'tel:+919347428381', Icon: Phone },
  { name: 'Download resume', href: '/updated_pavani_resume.pdf', Icon: FileText, download: true },
];

export default function SocialMagnet() {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <TooltipProvider>
        <Dock className="border-slate-200 bg-white/90 shadow-xl supports-backdrop-blur:bg-white/70">
          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href="#home"
                  aria-label="Back to top"
                  className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'size-11 rounded-full')}
                >
                  <Home className="size-5" />
                </a>
              </TooltipTrigger>
              <TooltipContent><p>Home</p></TooltipContent>
            </Tooltip>
          </DockIcon>
          <Separator orientation="vertical" className="h-full" />
          {links.map(({ name, href, Icon, download }) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={href}
                    download={download || undefined}
                    aria-label={name}
                    className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'size-11 rounded-full')}
                  >
                    {createElement(Icon, { className: 'size-5' })}
                  </a>
                </TooltipTrigger>
                <TooltipContent><p>{name}</p></TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  );
}
