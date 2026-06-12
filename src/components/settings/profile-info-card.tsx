import Image from "next/image";
import { Button } from "@/components/ui/button";

export function ProfileInfoCard() {
  return (
    <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg space-y-lg">
      <div className="border-b border-outline-variant pb-md">
        <h3 className="font-headline-md text-headline-md text-primary">Personal Information</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Update your photo and personal details here.</p>
      </div>
      
      {/* Avatar Upload */}
      <div className="flex items-center gap-md">
        <div className="w-24 h-24 rounded-full overflow-hidden border border-outline-variant bg-surface-container flex-shrink-0">
          <Image 
            alt="Current Profile Photo" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSuhNJBUXGbMVrkM3OFtKS5b0vFdQNT8zputr2kNFBDC0SJBArdAxMkuZqgbULWZnSf3RgGAlebhWLdYNsbbDnj4T4iR6Du5MCfIRILNl0L3UB4HQlOLK1vdeM3smL5WGfxBObV6sngAWUd0dcgzhDqmWinj30Q1use9JLlhoMZEKq-l0KE7ee05DEgqbcbbr4ZxSvWBKL-yJG6o3ycrlhjh91kYnETzGEq46xs-Nmr2y9A6YZTbE4YxSix62pkq8xZmGVgkJrbRNg" 
            width={96} 
            height={96} 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="space-y-sm">
          <div className="flex gap-sm">
            <Button variant="unstyled" size="none" className="px-4 py-2 bg-surface-container-lowest border border-secondary text-secondary hover:bg-surface-container-low rounded-lg font-label-md text-label-md transition-colors focus:ring-2 focus:ring-primary focus:outline-none" type="button">
              Change Photo
            </Button>
            <Button variant="unstyled" size="none" className="px-4 py-2 text-on-surface-variant hover:text-error rounded-lg font-label-md text-label-md transition-colors" type="button">
              Remove
            </Button>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px]">JPG, GIF or PNG. Max size of 800K</p>
        </div>
      </div>
      
      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="firstName">First Name</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="firstName" type="text" defaultValue="Marcus" />
        </div>
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="lastName">Last Name</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="lastName" type="text" defaultValue="Chen" />
        </div>
        <div className="space-y-xs md:col-span-2">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="email">Email Address</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">mail</span>
            <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="email" type="email" defaultValue="m.chen@grex.enterprise" />
          </div>
        </div>
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="role">Role</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="role" type="text" defaultValue="Senior Product Designer" />
        </div>
        <div className="space-y-xs">
          <label className="block font-label-md text-label-md text-on-surface" htmlFor="organization">Organization / Team</label>
          <input className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" id="organization" type="text" defaultValue="Platform UX Team" />
        </div>
      </div>
    </section>
  );
}
