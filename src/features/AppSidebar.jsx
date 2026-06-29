import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useSidebar } from "@/components/ui/sidebar";
import {
  Home,
  Info,
  ContactRound,
  Star,
  BarChart2,
  FileText,
  Presentation,
} from "lucide-react";

export function AppSideBar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="bg-sidebar text-sidebar-foreground">

      <SidebarHeader className="border-b border-sidebar-border p-2">
        {isCollapsed ? (
          <div className="flex justify-center">
            <SidebarTrigger />
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sidebar-foreground">PROJECT TELOS</span>
              <span className="text-xs text-sidebar-foreground/60">Mixed Reality</span>
            </div>
            <SidebarTrigger />
          </div>
        )}
      </SidebarHeader>

      <Separator className="bg-sidebar-border" />

      <SidebarContent>
        {/* Spaces */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wide text-sidebar-foreground/60">
            Spaces
          </SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Home">
                <Home />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="About Us">
                <Info />
                <span>About Us</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Contacts">
                <ContactRound />
                <span>Contacts</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Features">
                <Star />
                <span>Features</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Documents */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wide text-sidebar-foreground/60">
            Documents
          </SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Reports">
                <BarChart2 />
                <span>Reports</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Files">
                <FileText />
                <span>Files</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Presentations">
                <Presentation />
                <span>Presentations</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <Separator className="bg-sidebar-border" />

      <SidebarFooter className="border-t border-sidebar-border text-sm text-sidebar-foreground p-2">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 rounded-lg">
            <AvatarImage src="src/assets/avatar/profileakari.jpg" alt="@shadcn" />
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-medium text-sidebar-foreground">Akari</span>
              <span className="text-xs text-muted-foreground">AR Developer</span>
            </div>
          )}
        </div>
      </SidebarFooter>

    </Sidebar>
  );
}