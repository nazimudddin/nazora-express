"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  Users,
  Bus,
  MapPin,
  Ticket,
  CreditCard,
  User,
  Route,
  BusFront,
} from "lucide-react"

import { authClient } from "@/lib/auth-client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"

const sidebarMenus = {
  admin: [
    { name: "Overview", route: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Users", route: "/dashboard/admin/users", icon: Users },
    { name: "Buses", route: "/dashboard/admin/buses", icon: Bus },
    { name: "Routes", route: "/dashboard/admin/routes", icon: MapPin },
    { name: "Bookings", route: "/dashboard/admin/bookings", icon: Ticket },
    { name: "Payments", route: "/dashboard/admin/payments", icon: CreditCard },
  ],

  passenger: [
    { name: "Overview", route: "/dashboard/passenger", icon: LayoutDashboard },
    { name: "Browse Trips", route: "/dashboard/passenger/browse", icon: BusFront },
    {
      name: "My Bookings",
      route: "/dashboard/passenger/bookings",
      icon: Ticket,
    },
    { name: "My Profile", route: "/dashboard/passenger/profile", icon: User },
  ],

  operator: [
    { name: "Overview", route: "/dashboard/operator", icon: LayoutDashboard },
    { name: "Add Bus", route: "/dashboard/operator/buses/add", icon: Bus },
    { name: "My Buses", route: "/dashboard/operator/buses", icon: Bus },
    { name: "Manage Trips", route: "/dashboard/operator/trips", icon: Route },
    { name: "Bookings", route: "/dashboard/operator/bookings", icon: Ticket },
    { name: "My Profile", route: "/dashboard/operator/profile", icon: User },
  ],
}

type Role = keyof typeof sidebarMenus

export function AppSidebar() {
  const { data: session, isPending } = authClient.useSession()

  const [userRole, setUserRole] = useState<Role | null>(null)

  useEffect(() => {
    const role = (session?.user as { role?: string } | undefined)?.role

    if (role && role in sidebarMenus) {
      setUserRole(role as Role)
    } else {
      setUserRole(null)
    }
  }, [session])

  const menus = userRole ? sidebarMenus[userRole] : []

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="px-4 py-4 text-xl font-bold">
          Nazora Express
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <div className="mb-3 px-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {userRole ? `${userRole} menu` : "Navigation"}
          </div>

          {isPending ? (
            <p className="px-4 py-3 text-sm text-muted-foreground">
              Loading menu...
            </p>
          ) : (
            <nav className="space-y-1 px-2">
              {menus.map((item) => {
                const Icon = item.icon

                return (
                  <Link
                    key={item.route}
                    href={item.route}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          )}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-4 py-3 text-xs text-muted-foreground">
          Nazora Express © 2026
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
