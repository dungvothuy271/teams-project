export type IRouteItem = {
  path?: string;
  auth: boolean;
  element?: React.JSX.Element;
  lazyComponent?: React.LazyExoticComponent<React.FC<{}>>;
  props?: Record<string, any>;
  child?: IRouteItem[];
  key?: string;
};

export type IRoutes = IRouteItem[];
