import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSideBar } from "@/features/AppSidebar"
import { MainPage } from "@/features/MainPage"

export default function App() {
  return (
    <SidebarProvider>
      <AppSideBar />
      <main className="flex-1 p-6 bg-[#041921]">
        <MainPage />
      </main>
    </SidebarProvider>
  )
}