declare namespace API {
  type ResponseModel = {
    /** 0成功 */
    code?: number;
    // data?: any;
    /** 返回消息 */
    msg?: string;
  };

  type ResponsePageData = {
    // list?: any;
    page?: number;
    page_size?: number;
    total?: number;
  };
}
