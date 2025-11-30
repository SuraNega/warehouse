export interface Menu {
  id?: string;
  label: string;
  icon: string;
  path: string;
  route?: string;
  key: string;
  menu_items?: Menu[];
}