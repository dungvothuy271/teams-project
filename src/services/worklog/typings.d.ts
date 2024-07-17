declare namespace API {
  type postWorklogShowInCalendarParams = {
    all?: boolean;
    // time_period: string;
    beginAt: string;
    endAt: string;
    page?: number;
    num?: number;
  };
  type postWorklogShowInCalendarModel = {
    avatar: string;
    busi_date: string;
    content: string;
    project_code: string;
    project_name: string;
    real_name: string;
    task_id: number;
    user_id: number;
    work_category: string;
    work_hour: number;
  };
}
