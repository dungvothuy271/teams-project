declare namespace API {
  type postWorklogShowInCalendarParams = {
    all?: boolean;
    time_period: string;
  };
  type postWorklogShowInCalendarModel = {
    /**
     * 头像，头像
     */
    avatar: string;
    carduuid: string;
    /**
     * 内容，内容
     */
    content: string;
    groupid: number;
    /**
     * 工时数，工时数
     */
    inquantity: number;
    /**
     * 单位，单位
     */
    inunit: string;
    ismessage: number;
    location: string;
    /**
     * 姓名，姓名
     */
    name: string;
    outquantity: number;
    outunit: string;
    project_taskid: number;
    projectcode: string;
    taskname: string;
    /**
     * 时间，时间
     */
    time_period: string;
    userid: number;
  };
}
