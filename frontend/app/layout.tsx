import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:"TableOps | Workspace",description:"A restaurant operations tool for orders, menus, dining tables, reservations, kitchen tickets, and service status."};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}</body></html>}
