// Sidebar.tsx

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import {
  Home,
  Wallet,
  ReceiptText,
  PiggyBank,
  Menu,
  User2,
} from "lucide-react";

const navItem = [
  {
    name: "Home",
    icon: Home,
  },
  {
    name: "Budgeting",
    icon: Wallet,
  },
  {
    name: "Investments",
    icon: ReceiptText,
  },
  {
    name: "Savings",
    icon: PiggyBank,
  },
  {
    name: "Profile",
    icon: User2,
  },
];

type SidebarProps = {
  setCurrentScreen: React.Dispatch<React.SetStateAction<string>>;
};
import { useNavigate } from "@tanstack/react-router";
import { useLogoutQuery } from "@/api/user/userQueries";

export default function Sidebar({ setCurrentScreen }: SidebarProps) {
  const navigate = useNavigate();
  const { mutateAsync: logoutMutation } = useLogoutQuery();

  const logOut = async () => {
    await logoutMutation();
    navigate({ to: "/" });
  };

  return (
    <Drawer direction="left">
      {/* Mini Sidebar */}
      <div className="flex w-16 flex-col border-r border-sidebar-border bg-sidebar">
        <DrawerTrigger asChild>
          <Button
            variant="ghost"
            className="h-16 w-full rounded-none border-b border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <Menu className="size-5" />
          </Button>
        </DrawerTrigger>
      </div>

      {/* Drawer Content */}
      <DrawerContent className="top-0 left-0 flex h-full w-72 flex-col rounded-none border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
        {/* Header */}
        <DrawerHeader className="border-b border-sidebar-border">
          <DrawerTitle className="text-2xl font-bold tracking-tight">
            FinanceFlow
          </DrawerTitle>

          <DrawerDescription className="text-muted-foreground">
            Plan, Budget and Save smarter.
          </DrawerDescription>
        </DrawerHeader>

        {/* Navigation */}
        <div className="flex flex-col p-2">
          {navItem.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setCurrentScreen(item.name)}
                className="group flex items-center gap-3 rounded-xl px-4 py-4 text-sm font-medium text-sidebar-foreground transition-all duration-200 hover:bg-sidebar-accent"
              >
                <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-sidebar-foreground" />

                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Card */}
        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-sidebar-border bg-accent p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground">
              Smart Tracking
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Manage expenses, create budgets and monitor your savings in one
              clean dashboard.
            </p>
          </div>
          <Button
            onClick={logOut}
            className="mt-6 w-full rounded bg-red-500 py-5 text-[1.1rem] font-semibold text-white"
          >
            Log Out
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
