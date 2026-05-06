import { ClipboardList, PlusCircle, Shield, LogOut, Home, User, Brain } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";
const DashboardSidebar = () => {
  const { user, logout } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const navigate = useNavigate();
  const location = useLocation();
  const mainItems = [
    { title: "\u041F\u0430\u043D\u0435\u043B\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F", url: "/dashboard", icon: ClipboardList },
    { title: "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C", url: "/dashboard/new", icon: PlusCircle }
  ];
  const adminItems = [
    { title: "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435", url: "/dashboard/admin", icon: Shield }
  ];
  const aiItems = [{ title: "AI-\u043F\u0430\u043D\u0435\u043B\u044C", url: "/dashboard/ai", icon: Brain }];
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return <Sidebar collapsible="icon">
      <SidebarContent>
        {
    /* Brand */
  }
        <div className={`p-4 border-b border-border/20 ${collapsed ? "text-center" : ""}`}>
          {collapsed ? <span className="font-heading text-primary text-lg font-bold">S</span> : <span className="font-heading text-lg font-bold text-foreground">
              STEEL<span className="text-primary">&</span>BLADE
            </span>}
        </div>

        {
    /* User info */
  }
        {!collapsed && user && <div className="p-4 border-b border-border/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-foreground text-sm font-body">{user.name}</p>
                <p className="text-muted-foreground text-xs font-body capitalize">{user.role === "user" ? "\u041A\u043B\u0438\u0435\u043D\u0442" : user.role === "master" ? "\u041C\u0430\u0441\u0442\u0435\u0440" : "\u0410\u0434\u043C\u0438\u043D"}</p>
              </div>
            </div>
          </div>}

        <SidebarGroup>
          <SidebarGroupLabel>Навигация</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/" end className="hover:bg-muted/50" activeClassName="bg-muted text-primary font-medium">
                    <Home className="mr-2 h-4 w-4" />
                    {!collapsed && <span>На сайт</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {mainItems.map((item) => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="hover:bg-muted/50" activeClassName="bg-muted text-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
              {(user?.role === "admin" || user?.role === "master") && aiItems.map((item) => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="hover:bg-muted/50" activeClassName="bg-muted text-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
              {user?.role === "admin" && adminItems.map((item) => <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="hover:bg-muted/50" activeClassName="bg-muted text-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {
    /* Logout */
  }
        <div className="mt-auto p-4 border-t border-border/20">
          <button
    onClick={handleLogout}
    className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors text-sm font-body w-full"
  >
            <LogOut className="w-4 h-4" />
            {!collapsed && <span>Выйти</span>}
          </button>
        </div>
      </SidebarContent>
    </Sidebar>;
};
var stdin_default = DashboardSidebar;
export {
  stdin_default as default
};
