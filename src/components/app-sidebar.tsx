'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Home, Newspaper, Users } from 'lucide-react';

import { Logo } from '@/components/logo';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const menuItems = [
  { href: '/', label: 'Discover', icon: Compass },
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/publish', label: 'Publish', icon: Newspaper },
  { href: '/subscribers', label: 'Subscribers', icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();
  const userImage = PlaceHolderImages.find(p => p.id === 'user-avatar');


  return (
    <Sidebar className="border-r">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                className="w-full justify-start"
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4 mr-2" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <div className="flex items-center gap-3 p-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={userImage?.imageUrl} alt="User avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                    Demo User
                </span>
                <span className="text-xs text-muted-foreground">
                    user@inkwell.com
                </span>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
