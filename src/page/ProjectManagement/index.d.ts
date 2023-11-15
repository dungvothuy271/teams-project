export type IViewList = {
  name: string;
  list: API.GetViewListModel[];
  /**
   * 视图类型 1默认 2自定义
   */
  view_type?: number;
}[];
