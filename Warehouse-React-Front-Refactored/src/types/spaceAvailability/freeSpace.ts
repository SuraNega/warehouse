export interface FreeSpaceNode {
  code: string;
  name: string;
  freespace: number;
  total_space?: number;
  details?: FreeSpaceNode[];
  children?: FreeSpaceNode[];
}

export interface FreeSpaceTreeNode {
  key?: string;
  data: {
    code: string;
    name: string;
    freespace: number;
  };
  children?: FreeSpaceTreeNode[];
  expanded?: boolean;
}

export interface FreeSpaceData {
  code: string;
  name: string;
  total_space: number;
  details?: FreeSpaceNode[];
}