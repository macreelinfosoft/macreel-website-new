export interface NavItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
  iconName?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

