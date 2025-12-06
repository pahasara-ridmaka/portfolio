"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import NavBar from "../components/NavBar";
import ProfileCard from "../components/ProfileCard";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
	const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [isHeaderVisible, setIsHeaderVisible] = useState(true);
	const pathname = usePathname();

	// Close overlay(s) when route/path changes
	useEffect(() => {
		setIsMobileNavOpen(false);
		setIsProfileOpen(false);
	}, [pathname]);

	// Helper: recursively detect if the children tree already contains certain component names
	function containsComponent(node: React.ReactNode, names: string[]): boolean {
		let found = false;
		const check = (n: React.ReactNode) => {
			if (found) return;
			React.Children.forEach(n, (child) => {
				if (found) return;
				if (!React.isValidElement(child)) return;
				const type: any = child.type;
				const typeName =
					typeof type === "string" ? type : type?.displayName || type?.name || null;
				if (typeName && names.includes(typeName)) {
					found = true;
					return;
				}
				// recurse into child's children
				if ((child as any).props?.children) {
					check((child as any).props.children);
				}
			});
		};
		check(node);
		return found;
	}

	// Compute flags once per render
	const hasNavBar = containsComponent(children, ["NavBar"]);
	const hasProfileCard = containsComponent(children, ["ProfileCard"]);
	const showNavInLayout = !hasNavBar;
	const showProfileInLayout = !hasProfileCard;

	useEffect(() => {
		let rafId = 0;
		const THRESHOLD = 64;
		const onScroll = () => {
			const y = window.scrollY || window.pageYOffset || 0;
			if (rafId) cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(() => {
				setIsHeaderVisible(y < THRESHOLD);
			});
		};
		if (typeof window !== "undefined") {
			setIsHeaderVisible((window.scrollY || window.pageYOffset || 0) < THRESHOLD);
			window.addEventListener("scroll", onScroll, { passive: true });
		}
		return () => {
			window.removeEventListener("scroll", onScroll);
			if (rafId) cancelAnimationFrame(rafId);
		};
	}, []);

	// Prevent background scrolling when overlays are open
	useEffect(() => {
		if (typeof document === "undefined") return;
		const originalOverflow = document.body.style.overflow;
		if (isMobileNavOpen || isProfileOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = originalOverflow || "";
		}
		return () => {
			document.body.style.overflow = originalOverflow || "";
		};
	}, [isMobileNavOpen, isProfileOpen]);

	return (
		<main className="min-h-screen">

			{/* Use full viewport width on small screens; constrain to max-w-6xl on md+ */}
			<div className="mx-auto w-full md:max-w-6xl grid grid-cols-12 gap-6 px-2 md:px-4 py-6 md:py-10">
				{/* Mobile header (visible on small screens) */}
				<div
					className={`col-span-12 md:hidden transition-all duration-200 ${
						isHeaderVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3 pointer-events-none"
					}`}
				>
					<div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-3 mb-3">
						<button
							aria-label="Open Menu"
							className="p-2 rounded-md hover:bg-slate-800"
							onClick={() => setIsMobileNavOpen(true)}
						>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-slate-300">
								<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
						<h1 className="text-lg font-bold">Home</h1>
						<button
							aria-label="Open profile"
							className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300"
							onClick={() => {
								setIsProfileOpen(true);
								setIsMobileNavOpen(false);
							}}
						>
							P
						</button>
					</div>
				</div>

				{/* Mobile nav overlay */}
				{isMobileNavOpen && showNavInLayout && (
					<div className="fixed inset-0 z-50">
						<div className="absolute inset-0 bg-black bg-opacity-60" onClick={() => setIsMobileNavOpen(false)} />
						{/* Mobile nav should be full width on small screens and a narrow left panel on md+ */}
						<div className="absolute left-0 top-0 w-full md:w-64 h-full bg-slate-900 border-r border-slate-800 p-4">
							<div className="flex items-center justify-between mb-4">
								<h2 className="font-bold">Menu</h2>
								<button
									aria-label="Close menu"
									className="p-2 rounded-md hover:bg-slate-800"
									onClick={() => setIsMobileNavOpen(false)}
								>
									×
								</button>
							</div>
							<NavBar />
						</div>
					</div>
				)}

				{/* Mobile profile overlay */}
				{isProfileOpen && showProfileInLayout && (
					<div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
						<div
							className="absolute inset-0 bg-black bg-opacity-60"
							onClick={() => setIsProfileOpen(false)}
						/>
						{/* Make the panel: top-to-bottom anchored, scrollable, with max screen height and safe bottom padding */}
						<div
							className="absolute right-0 top-0 bottom-0 w-screen md:max-w-md bg-slate-900 border-l border-slate-800 p-4 overflow-y-auto max-h-screen"
							// style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
						>
							{/* Use a vertical flex column with min-h-0 so inner content can shrink and scroll correctly */}
							<div className="flex flex-col min-h-0 h-full">
								<div className="flex items-center justify-between mb-4">
									<h2 className="text-lg font-bold">Profile</h2>
									<button
										aria-label="Close profile"
										className="p-2 rounded-md hover:bg-slate-800"
										onClick={() => setIsProfileOpen(false)}
									>
										×
									</button>
								</div>
								{/* Allow the ProfileCard to grow/shrink inside the scrollable area */}
								<div className=" mb-4 md:hidden flex  justify-center bg-slate-900 rounded-xlmx-auto">
									<ProfileCard />
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Left Nav column (visible on md+) */}
				<div className="col-span-0 md:col-span-3 hidden md:block">
					{showNavInLayout && <NavBar />}
				</div>

				{/* Center content column (all routes will render here) */}
				<div className="col-span-12 md:col-span-6 lg:col-span-6">
					{children}
				</div>

				{/* Right profile column (visible on lg+) */}
				<div className="col-span-0 lg:col-span-3 hidden lg:block">
					{showProfileInLayout && <ProfileCard />}
				</div>
			</div>

			{/*Appear only when the header is hidden */}
			<div
				className={`fixed bottom-0 left-0 right-0 md:hidden z-40 transition-all duration-200 ${
					!isHeaderVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
				}`}
			>
				{/* Make the bottom bar edge-to-edge on mobile and keep rounded look on md+ */}
				<div className="w-full mb-4 mt-1 bg-slate-900 border border-slate-800 p-2 flex items-center justify-between rounded-none md:rounded-xl">
					<button
						aria-label="Open Menu"
						onClick={() => setIsMobileNavOpen(true)}
						className="p-2 rounded-md hover:bg-slate-800"
					>
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-300">
							<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</button>

					<a href="/" className="p-2 rounded-md hover:bg-slate-800 text-slate-300 flex items-center gap-2">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-300">
							<path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M4 10.5v7a1 1 0 001 1h3v-5h8v5h3a1 1 0 001-1v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
						<span className="sr-only">Home</span>
					</a>

					<button
						aria-label="Open profile"
						className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 hover:bg-slate-800"
						onClick={() => {
							setIsProfileOpen(true);
							setIsMobileNavOpen(false);
						}}
					>
						P
					</button>
				</div>
			</div>
		</main>
	);
}
