declare namespace API {
  type GetViewListModel = {
    /**
     * 默认 视图的主办部门id
     */
    view_dept_id?: number;
    /**
     * 视图id
     */
    view_id?: string;
    /**
     * 视图显示id
     */
    view_show_id?: string;
    /**
     * 视图名称
     */
    view_name?: string;
    /**
     * 视图的检索内容
     */
    view_search?: {
      filter_key?: string;
      filter_type?: number;
      filter_value?: string;
      is_array?: boolean;
    }[];
    /**
     * 视图类型 1默认 2自定义
     */
    view_type?: number;
  };
  type FilterTypeValue = {
    /**
     * string,time,int 字段类型
     */
    field_type: string;
    /**
     * 是否可多选 true可多选 false不可多选
     */
    is_multi: boolean;

    /**
     * 是否是为空选项 包括【可为空】/【不为空】
     */
    is_null: boolean;
    /**
     * 关键字
     */
    key: number;
    /**
     * 显示注释
     */
    name: string;
  };
  type GetFilterListModel = {
    /**
     * 筛选条件关键字（需当作参数返回）
     */
    filter_key: string;
    /**
     * 筛选显示名称
     */
    filter_name: string;
    /**
     * string/time/int/float
     */
    filter_type?: string;
    filter_type_value: FilterTypeValue[];
    /**
     * 有可选项时返回此结构，无可选项时，为null，数组长度位0
     */
    filter_value?: { filter_value_key?: string; filter_value_name?: string }[];
  };
  type postViewAddOrUpdateParams = {
    /**
     * 视图id存在就是修改，否则为新增
     */
    view_id: number;
    /**
     * 视图名称
     */
    view_name: string;
    view_search: {
      filter_key?: string;
      /**
       * 可用筛选的条件 1 可为空 、2不为空、3等于、4不等于、5包含、6不包含、7大于、8小于、9大于等于、10小于等于
       */
      filter_type?: number;
      filter_value?: string;
      /**
       * 是否是数组
       */
      is_array: boolean;
      is_null: boolean;
    }[];
  };
  type postSearchProjectParams = {
    page: number;
    num: number;
    project_filter_info?: {
      /**
       * 关键字
       */
      filter_key?: string;
      /**
       * 可用筛选的条件 1 可为空 、2不为空、3等于、4不等于、5包含、6不包含、7大于、8小于、9大于等于、10小于等于
       */
      filter_type?: number;
      /**
       * 对应的值
       */
      filter_value?: string;
      /**
       * true 是数组 false不是数组
       */
      is_array: boolean;
    }[];

    /**
     * true符合 false或者
     */
    and_or?: boolean;
    key_word?: string;
  };
  type postSearchProjectModel = {
    avatar: string;
    project_name: string;
    project_code: string;
    project_level: string;
    project_location: string;
    main_dept: string;
    leader_name: string;
  };

  type CmContract = {
    /** 验收时间 */
    accept_date?: string;
    /** 合同实际履约主体ID */
    actual_perf_id?: string;
    /** 合同实际履约主体 */
    actual_perf_name?: string;
    /** 适用国际贸易术语 */
    aitt?: string;
    /** 适用国际贸易术语编码 */
    aitt_code?: string;
    /** 归档日期 */
    arch_date?: string;
    /** 预留1 */
    attribute_1?: string;
    /** 预留2 */
    attribute_2?: string;
    /** 预留3 */
    attribute_3?: string;
    /** 预留4 */
    attribute_4?: string;
    /** 预留5 */
    attribute_5?: string;
    /** 工程尾款应支付时间 */
    balance_pay_date?: string;
    /** 银行账户 */
    bank_account?: string;
    /** 开户银行 */
    bank_name?: string;
    /** 期初已确认数 */
    begin_amount_y?: number;
    /** 开立票据总金额 */
    bill_amt?: number;
    /** 票据出票人 */
    bill_drawer?: string;
    /** 票据出票人编码 */
    bill_drawer_code?: string;
    /** 票据出票人ID */
    bill_drawer_id?: string;
    /** 票据的种类 */
    bill_kind?: string;
    /** 票据的种类编码 */
    bill_kind_code?: string;
    /** 单据编号 */
    boe_num?: string;
    /** 完善时备份BOE_NUM */
    boe_num_bak?: string;
    /** 单据类型编码 */
    boe_type_code?: string;
    /** 完善时备份单据类型 */
    boe_type_code_bak?: string;
    /** 单据类型名称 */
    boe_type_name?: string;
    /** 完善时备份业务类型编码 */
    boe_type_name_bak?: string;
    /** 建设期 */
    build_period?: string;
    /** 业务类型 */
    business_type?: string;
    /** 合同业务类型编码 */
    business_type_code?: string;
    /** 资本金比例 */
    capital_ratio?: number;
    /** 中交行业分类 */
    cccc_industry_cate?: string;
    /** 资源来源类型 */
    cccc_resource_source?: string;
    /** 客户信息ID */
    company_id?: number;
    /** 委托单位主数据编码 */
    company_main_code?: string;
    /** 集团核算单位BP码 */
    company_zacorgno?: string;
    /** 内部机构BP码 */
    company_zorg?: string;
    /** 合同完工日期 */
    con_end_date?: string;
    /** 合同主数据编码 */
    con_main_code?: string;
    /** 合同主数据类型 */
    con_main_type?: string;
    /** 合同主数据类型编码 */
    con_main_type_code?: string;
    /** 合同名称 */
    con_name?: string;
    /** 合同开始日期 */
    con_start_date?: string;
    /** 合同状态 */
    con_status?: string;
    /** 合同状态编码 */
    con_status_code?: string;
    /** 合同承办人 */
    con_undertaker?: string;
    /** 合同承办人编码 */
    con_undertaker_code?: string;
    /** 合同承办人联系方式 */
    con_undertaker_contact?: string;
    /** 合同承办人id */
    con_undertaker_id?: number;
    /** 合同可确认总收入（元） */
    confirm_income_y?: number;
    /** 合同总金额（元） */
    contract_amount_y?: number;
    /** 合同变更后总金额（含税） */
    contract_amount_y_mod?: number;
    /** 合同履行地(市) */
    contract_city?: string;
    /** 合同履行地(市)编码 */
    contract_city_code?: string;
    /** 合同编号 */
    contract_code?: string;
    /** 合同内容简介 */
    contract_content?: string;
    /** 合同履行地(国家) */
    contract_country?: string;
    /** 合同履行地(国家)编码 */
    contract_country_code?: string;
    /** 合同履行地(县) */
    contract_county?: string;
    /** 合同履行地(县)编码 */
    contract_county_code?: string;
    /** 合同归集 */
    contract_focus?: string;
    /** 合同归集编码 */
    contract_focus_code?: string;
    /** 合同外文名称 */
    contract_foreign_name?: string;
    /** 主键 */
    contract_id?: number;
    /** 合同语言 */
    contract_lang?: string;
    /** 合同语言编码 */
    contract_lang_code?: string;
    /** 补充合同所属主合同Code */
    contract_main_code?: string;
    /** 补充合同所属主合同Guid */
    contract_main_guid?: string;
    /** 补充合同所属主合同ID */
    contract_main_id?: number;
    /** 补充合同关联主合同名称 */
    contract_main_name?: string;
    /** 合同模型 */
    contract_model?: string;
    /** 合同名称 */
    contract_name?: string;
    /** 合同份数 */
    contract_number?: string;
    /** 合同价款支付条件 */
    contract_pay_terms?: string;
    /** 合同履行地(省) */
    contract_province?: string;
    /** 合同履行地(省)编码 */
    contract_province_code?: string;
    /** 合同签订日期 */
    contract_signing_date?: string;
    /** 合同状态 */
    contract_status?: string;
    /** 主营合同已确认收入 */
    contract_sure_amount?: number;
    /** 合同类型 */
    contract_type?: string;
    /** 是否补充合同 */
    contract_type_code?: string;
    /** 合作期限 */
    cooperate_period?: string;
    /** 年份 */
    create_year?: number;
    /** 创建人ID */
    created_by?: number;
    /** 创建人姓名 */
    created_by_name?: string;
    /** 创建人编号 */
    created_by_number?: string;
    /** 创建日期 */
    creation_date?: string;
    /** 授信种类 */
    credit_type?: string;
    /** 授信种类编码 */
    credit_type_code?: string;
    /** 总金额币种 */
    currency?: string;
    /** 总金额币种编码 */
    currency_code?: string;
    /** 委托单位编码 */
    customer_credit_code?: string;
    /** 委托单位 */
    customer_name?: string;
    /** 担保余值 */
    dbyz_amt?: number;
    /** 免赔额 */
    deductible?: number;
    delivery_method?: string;
    /** 交货方式编码 */
    delivery_method_code?: string;
    /** 创建部门编号 */
    dept_code?: string;
    /** 创建部门ID */
    dept_id?: number;
    /** 创建部门名称 */
    dept_name?: string;
    /** 终点纬度 */
    dimension_end?: string;
    /** 起点纬度 */
    dimension_start?: string;
    /** 启用标识 */
    enabled_flag?: string;
    /** 期末已确认收入 */
    end_amount_y?: number;
    /** 工程类型 */
    engineer_type?: string;
    /** 设备整体质保期限 */
    eq_period?: string;
    /** 汇率 */
    exchange_rate?: number;
    /** 失效日期 */
    expiring_date?: string;
    /** 保理费 */
    fac_amt?: number;
    /** 保理费计算方式 */
    fac_jsfs?: string;
    /** 保理融资额度 */
    fac_quota?: number;
    /** 保理融资额度类型 */
    fac_type?: string;
    /** 保理融资额度类型编码 */
    fac_type_code?: string;
    /** 手续费金额 */
    fee_amt?: number;
    /** 手续费付款日期（规则） */
    fee_pay_date?: string;
    /** 手续费付款规则 */
    fee_pay_rule?: string;
    /** 手续费支付方式 */
    fee_pay_type?: string;
    /** 手续费支付方式编码 */
    fee_pay_type_code?: string;
    /** 手续费比例 */
    fee_proport?: number;
    /** 融资租赁模式 */
    finance_feasing_model?: string;
    /** 融资租赁模式编码 */
    finance_feasing_model_code?: string;
    /** 保理融资方式 */
    finance_method?: string;
    /** 保理融资方式编码 */
    finance_method_code?: string;
    /** 保理融资折扣率 */
    finance_rate?: number;
    /** 最终结算审核方式 */
    finish_method?: string;
    /** 最终结算审核方式编码 */
    finish_method_code?: string;
    /** 完工验收支付比例 */
    finish_ratio?: number;
    /** 完工验收付款条件 */
    finish_rule?: string;
    /** 流程状态 */
    flow_status?: string;
    /** 完善时流程状态备份 */
    flow_status_bak?: string;
    fm_project_item_id?: number;
    /** 特许经营权期限 */
    franchise_period?: string;
    /** 特许经营权范围 */
    franchise_scope?: string;
    /** 基金的名称 */
    fund_name?: string;
    /** 基金合同业务类型 */
    fund_type?: string;
    /** 基金合同业务类型编码 */
    fund_type_code?: string;
    fy_boe_num?: string;
    fy_syn_flag?: string;
    fy_syn_msg?: string;
    /** 保证金金额 */
    guaranty_amt?: number;
    /** 保证金退还条件 */
    guaranty_back_rule?: string;
    /** 保证金比例 */
    guaranty_proport?: number;
    /** 保证金类型 */
    guaranty_type?: string;
    /** 保证金类型编码 */
    guaranty_type_code?: string;
    /** 累计到款金额 */
    had_arrival_amount?: number;
    /** 330后实际确认收入金额 */
    had_confirm_amount?: number;
    /** 330后实际到款金额 */
    had_income_amount?: number;
    /** 累计发票金额 */
    had_invoice_amount?: number;
    /** 是否切分 */
    if_split?: string;
    /** 形象指标1 */
    image_index_1?: string;
    /** 形象指标2 */
    image_index_2?: string;
    /** 形象指标3 */
    image_index_3?: string;
    /** 形象指标4 */
    image_index_4?: string;
    /** 形象指标5 */
    image_index_5?: string;
    /** 形象指标6 */
    image_index_6?: string;
    /** 形象指标7 */
    image_index_7?: string;
    /** 收支类型 */
    inc_exp_type?: string;
    /** 收支类型编码 */
    inc_exp_type_code?: string;
    /** 330前初始金额(应收、应付) */
    init_cc_amount?: number;
    /** 原始合同金额 */
    init_contract_amount_y?: number;
    /** 保险金额 */
    insurance_amt?: number;
    /** 险种 */
    insurance_name?: string;
    /** 险种编码 */
    insurance_name_code?: string;
    /** 国际性 */
    inte_nature?: string;
    /** 合同利率 */
    interest_rate?: number;
    /** 利率种类 */
    interest_rate_class?: string;
    /** 利率种类编码 */
    interest_rate_class_code?: string;
    /** 利率类型 */
    interest_rate_type?: string;
    /** 利率类型编码 */
    interest_rate_type_code?: string;
    /** 投资编码 */
    invest_code?: string;
    /** 协办部门名称 */
    invest_dept?: string;
    /** 协办部门编码 */
    invest_dept_code?: string;
    /** 协办部门id */
    invest_dept_id?: string;
    /** 投资id */
    invest_id?: number;
    /** 任务书等级 */
    invest_level?: string;
    /** 投资名称 */
    invest_name?: string;
    /** 发票类型, */
    invoiceType?: string;
    /** 发票类型,编码 */
    invoiceTypeCode?: string;
    /** 是否联合体 */
    is_coalition?: string;
    /** 是否联合体编码 */
    is_coalition_code?: string;
    /** 承租方选择人优先购买选择权 */
    is_czfyxgmxzq?: string;
    /** 承租方选择人优先购买选择权编码 */
    is_czfyxgmxzq_code?: string;
    /** 承租人终止租赁选择权 */
    is_czrzzzlxzq?: string;
    /** 承租人终止租赁选择权编码 */
    is_czrzzzlxzq_code?: string;
    /** 是否约定保证金 */
    is_exis_bond?: string;
    /** 是否约定保证金编码 */
    is_exis_bond_code?: string;
    /** 是否存在预付款 */
    is_exis_pay?: string;
    /** 是否存在预付款编码 */
    is_exis_pay_code?: string;
    /** 是否上传合同签订文本扫描件 */
    is_fbp_attach?: string;
    /** 是否有手续费 */
    is_fee?: string;
    /** 是否有手续费编码 */
    is_fee_code?: string;
    /** 是否特许经营项目 */
    is_franchise?: string;
    /** 是否特许经营项目编码 */
    is_franchise_code?: string;
    /** 是否涉及绩效考核 */
    is_jxkh?: string;
    /** 是否涉及绩效考核编码 */
    is_jxkh_code?: string;
    /** 材料是否可以调差 */
    is_mat_adjustent?: string;
    /** 材料是否可以调差 */
    is_mat_adjustent_code?: string;
    /** 是否有其他保证金 */
    is_other_guar?: string;
    /** 是否有其他保证金编码 */
    is_other_guar_code?: string;
    /** 是否有支付担保 */
    is_pay_guar?: string;
    /** 是否有支付担保编码 */
    is_pay_guar_code?: string;
    /** 是否有履约担保 */
    is_perf_guar?: string;
    /** 是否有履约担保编码 */
    is_perf_guar_code?: string;
    /** 完善数据类型标记 */
    is_perfect?: number;
    /** 是否有质保金 */
    is_qual_guar?: string;
    /** 是否有质保金编码 */
    is_qual_guar_code?: string;
    /** 是否有敞口风险管理费 */
    is_risk_fee?: string;
    /** 是否有敞口风险管理费编码 */
    is_risk_fee_code?: string;
    /** 是否同步编码 */
    is_syn_code?: string;
    /** 是否同步 */
    is_syn_name?: string;
    /** 基金是否托管 */
    is_trusteeship?: string;
    /** 基金是否托管编码 */
    is_trusteeship_code?: string;
    /** 是否有农民工工资保证金 */
    is_worker_guar?: string;
    /** 是否有农民工工资保证金编码 */
    is_worker_guar_code?: string;
    /** 是否信用贷款 */
    is_xydk?: string;
    /** 是否信用贷款编码 */
    is_xydk_code?: string;
    /** 是否涉及存量资产移交 */
    is_zcyj?: string;
    /** 是否涉及存量资产移交编码 */
    is_zcyj_code?: string;
    /** 是否有追索权 */
    is_zsq?: string;
    /** 是否有追索权编码 */
    is_zsq_code?: string;
    /** 是否占用授信 */
    is_zysx?: string;
    /** 是否占用授信编码 */
    is_zysx_code?: string;
    /** 风险管理费金额 */
    isk_fee_amt?: number;
    /** 风险管理费付款日期（规则） */
    isk_fee_pay_date?: string;
    /** 风险管理费付款规则 */
    isk_fee_pay_rule?: string;
    /** 风险管理费付款方式 */
    isk_fee_pay_type?: string;
    /** 风险管理费付款方式编码 */
    isk_fee_pay_type_code?: string;
    /** 推送集团反馈报文 */
    joggle_return?: string;
    /** 土地所有权性质 */
    land_owner_ship?: string;
    /** 土地所有权性质编码 */
    land_owner_ship_code?: string;
    /** 土地用途分类 */
    land_use_type?: string;
    /** 土地用途分类编码 */
    land_use_type_code?: string;
    /** 修改日期 */
    last_update_date?: string;
    /** 修改人ID */
    last_updated_by?: number;
    /** 修改人姓名 */
    last_updated_by_name?: string;
    /** 修改人编号 */
    last_updated_by_number?: string;
    /** 租赁物所在地 */
    lease_addr?: string;
    /** 租赁物名称 */
    lease_name?: string;
    /** 租赁期限 */
    lease_period?: number;
    /** 租赁资产类型 */
    lease_type?: string;
    /** 租赁资产类型编码 */
    lease_type_code?: string;
    /** 租赁期满租赁物归属 */
    leasegs?: string;
    /** 租赁期满租赁物归属编码 */
    leasegs_code?: string;
    /** 法人代表 */
    legal_person_name?: string;
    /** 贷款用途 */
    loan_purpost?: string;
    /** 贷款用途编码 */
    loan_purpost_code?: string;
    /** 贷款期限 */
    loan_term?: number;
    /** 终点经度 */
    longitude_end?: string;
    /** 起点经度 */
    longitude_start?: string;
    lshsxm_xmmc?: string;
    lshsxm_xmnm?: string;
    /** 合同核算组织机构 */
    lswldw_dwmc?: string;
    /** 合同核算组织机构编码 */
    lswldw_wldwbh?: string;
    /** 主办部门 */
    main_dept?: string;
    /** 主办部门编号 */
    main_dept_code?: string;
    /** 主办部门ID */
    main_dept_id?: number;
    /** 主体结构质保期限 */
    main_period?: string;
    /** 管理部门名称 */
    manage_dept?: string;
    /** 管理部门编码 */
    manage_dept_code?: string;
    /** 管理部门id */
    manage_dept_id?: number;
    /** 不含税合同总金额（元） */
    no_tax_amount?: number;
    /** 运营期 */
    operate_period?: string;
    /** 业务类型编码 */
    operation_type_code?: string;
    /** 完善时备份单据类型编码 */
    operation_type_code_bak?: string;
    /** 业务类型名称 */
    operation_type_name?: string;
    /** 完善时备份单据类型 */
    operation_type_name_bak?: string;
    /** 原币开立票据总金额 */
    orig_bill_amt?: number;
    /** 原币合同可确认总收入 */
    orig_confirm_income?: number;
    /** 原币合同金额 */
    orig_contract_amount?: number;
    /** 原币币种名称 */
    orig_currency?: string;
    /** 原币币种编码（主库编码） */
    orig_currency_code?: string;
    /** 原币担保余值 */
    orig_dbyz_amt?: number;
    /** 原币免赔额 */
    orig_deductible?: number;
    /** 原币保理费 */
    orig_fac_amt?: number;
    /** 原币保理融资额度 */
    orig_fac_quota?: number;
    /** 原币手续费金额 */
    orig_fee_amt?: number;
    /** 原币保险金额 */
    orig_insurance_amt?: number;
    /** 原币风险管理费金额 */
    orig_isk_fee_amt?: number;
    /** 原币不含税金额 */
    orig_no_tax_amount?: number;
    /** 原币其他 */
    orig_other_amount?: number;
    /** 原币其他保证金金额 */
    orig_other_guar_amt?: number;
    /** 原币甲方支付费 */
    orig_partya_amount?: number;
    /** 原币付款金额 */
    orig_pay_amt?: number;
    /** 原币支付担保金额 */
    orig_pay_guar_amt?: number;
    /** 原币履约担保金额 */
    orig_perf_guar_amt?: number;
    /** 原暂定金（元） */
    orig_provisional_sum?: number;
    /** 原币留购价款金额（含税） */
    orig_purchase_price_amt?: number;
    /** 原币质保金金额 */
    orig_qual_guar_amt?: number;
    /** 原币工程质量保证金 */
    orig_quality_amount?: number;
    /** 原币质量奖金 */
    orig_quality_award?: number;
    /** 原币租金总额（含税） */
    orig_rent_amt?: number;
    /** 原币质保金 */
    orig_retention_money?: number;
    /** 原存量资产金额 */
    orig_stock_amt?: number;
    /** 原币税额 */
    orig_tax_amt?: number;
    /** 原币本单位承担合同额（含税） */
    orig_unit_bear_amt?: number;
    /** 原币本单位承担合同额适用税额 */
    orig_unit_bear_tax_amt?: number;
    /** 原币农民工工资保证金金额 */
    orig_worker_guar_amt?: number;
    /** 其他（元） */
    other_amount_y?: number;
    /** 其他保证金金额 */
    other_guar_amt?: number;
    /** 其他保证金形式 */
    other_guar_method?: string;
    /** 其他保证金形式编码 */
    other_guar_method_code?: string;
    /** 其他保证金比例 */
    other_guar_ratio?: number;
    /** 其他保证金退还条件 */
    other_guar_return?: string;
    /** 签约方授权人 */
    parties_authorized?: string;
    /** 签约方单位id */
    parties_unit_id?: string;
    /** 签约方 */
    parties_unit_name?: string;
    /** 零部件质保期限 */
    parts_period?: string;
    /** 甲方支付费（元） */
    partya_amount_y?: number;
    /** 价款方式, */
    payMenthod?: string;
    /** 价款方式,编码 */
    payMenthodCode?: string;
    /** 预付款金额 */
    pay_amt?: number;
    /** 支付担保金额 */
    pay_guar_amt?: number;
    /** 支付担保形式 */
    pay_guar_method?: string;
    /** 支付担保形式编码 */
    pay_guar_method_code?: string;
    /** 支付担保比例 */
    pay_guar_ratio?: number;
    /** 支付担保退还条件 */
    pay_guar_return?: string;
    /** 预付款比例 */
    pay_ratio?: number;
    /** 预付款支付条件 */
    pay_rule?: string;
    /** 支付币种 */
    payment_currency?: string;
    /** 支付币种编码 */
    payment_currency_code?: string;
    /** 付费周期 */
    payment_cycle?: string;
    /** 付款类型 */
    payment_method?: string;
    /** 付款类型编码 */
    payment_method_code?: string;
    /** 租赁期限 */
    pent_period?: string;
    /** 租赁期限编码 */
    pent_period_code?: string;
    /** 履约担保金额 */
    perf_guar_amt?: number;
    /** 履约担保形式 */
    perf_guar_method?: string;
    /** 履约担保形式编码 */
    perf_guar_method_code?: string;
    /** 履约担保比例 */
    perf_guar_ratio?: number;
    /** 履约担保退还条件 */
    perf_guar_return?: string;
    /** 履约进度 */
    perform_schedule?: string;
    /** 履约进度编码 */
    perform_schedule_code?: string;
    /** 履约阶段 */
    perform_stage?: string;
    /** 履约阶段编码 */
    perform_stage_code?: string;
    /** 工期 */
    period?: number;
    /** 归还地点 */
    place?: string;
    /** 进度款支付比例 */
    progress_ratio?: number;
    /** 进度款付款条件 */
    progress_rule?: string;
    /** 项目主数据编码 */
    proj_main_code?: string;
    /** 项目编号 */
    project_code?: string;
    /** 项目guid */
    project_guid?: string;
    /** 项目任务书ID */
    project_id?: number;
    /** 项目级别 */
    project_level?: string;
    /** 项目名称 */
    project_name?: string;
    /** 项目来自 */
    projects_inpro_outpro?: string;
    /** 工程所在省份 */
    province?: string;
    /** 暂定金（元） */
    provisional_sum_y?: number;
    /** 留购价款金额（含税） */
    purchase_price_amt?: number;
    /** 质保金金额 */
    qual_guar_amt?: number;
    /** 质保金形式 */
    qual_guar_method?: string;
    /** 质保金形式编码 */
    qual_guar_method_code?: string;
    /** 质保金比例 */
    qual_guar_ratio?: number;
    /** 质保金退还条件 */
    qual_guar_return?: string;
    /** 工程质量保证金（元） */
    quality_amount_y?: number;
    /** 质量奖金（元） */
    quality_award_y?: number;
    /** 签约方类型 */
    qyf_type?: string;
    /** 签约方类型编码 */
    qyf_type_code?: string;
    /** 汇率确定方式 */
    rate_method?: string;
    /** 汇率确定方式编码 */
    rate_method_code?: string;
    /** 利率调整周期 */
    rate_period?: string;
    /** 利率调整周期编码 */
    rate_period_code?: string;
    /** 还款方式 */
    re_payment_way?: string;
    /** 还款方式编码 */
    re_payment_way_code?: string;
    /** 收据或者发票 */
    receipt_or_invoice?: string;
    /** 客户地址 */
    reg_location?: string;
    /** 备注 */
    remarks?: string;
    /** 租金总额（含税） */
    rent_amt?: number;
    /** 租金计算方式 */
    rent_calculation?: string;
    /** 租金计算方式编码 */
    rent_calculation_code?: string;
    /** 免租期 */
    rent_free_period?: string;
    /** 宽限期/建设期 */
    rentfreeperiod?: number;
    /** 质保金（元） */
    retention_money_y?: number;
    /** 回报方式 */
    return_method?: string;
    /** 回报方式编码 */
    return_method_code?: string;
    /** 风险管理费比例 */
    risk_fee_proport?: number;
    /** Row_Guid */
    row_guid?: string;
    /** 完善时备份row_guid */
    row_guid_bak?: string;
    /** 申请中的到款金额 */
    run_arrival_amount?: number;
    /** 申请中的开票金额 */
    run_invoice_amount?: number;
    /** 险种 */
    safe_kind?: string;
    /** 险种编码 */
    safe_kind_code?: string;
    /** 合同扫描件上传日期 */
    scan_date?: string;
    /** 盖章日期 */
    seal_date?: string;
    /** 签约日期 */
    sign_date?: string;
    /** 内部合同关联校验码 */
    site_con_main_code?: string;
    /** 争议解决方式 */
    solution_way?: string;
    /** 争议解决方式编码 */
    solution_way_code?: string;
    /** 起租日 */
    start_date?: string;
    /** 存量资产金额 */
    stock_amt?: number;
    /** 补充合同所属原合同主数据编码 */
    sub_con_main_code?: string;
    /** 剩余未确认数 */
    surplus_amount_y?: number;
    /** 使用方式 */
    syfs?: string;
    /** 使用方式编码 */
    syfs_code?: string;
    /** 税额 */
    tax_amt?: number;
    /** 税率 */
    tax_rate?: number;
    /** 电话 */
    telephone?: string;
    to_row_guid?: string;
    /** 本单位承担合同额（含税） */
    unit_bear_amt?: number;
    /** 本单位承担合同额适用税率 */
    unit_bear_tax?: number;
    /** 本单位承担合同额适用税额 */
    unit_bear_tax_amt?: number;
    /** 合同范本使用情况 */
    use_condition?: string;
    /** 合同范本使用情况编码 */
    use_condition_code?: string;
    /** 有效期限 */
    valid_period?: string;
    /** 有效期限编码 */
    valid_period_code?: string;
    /** 农民工工资保证金金额 */
    worker_guar_amt?: number;
    /** 农民工工资保证金形式 */
    worker_guar_method?: string;
    /** 农民工工资保证金形式编码 */
    worker_guar_method_code?: string;
    /** 农民工工资保证金比例 */
    worker_guar_ratio?: number;
    /** 农民工工资保证金退还条件 */
    worker_guar_return?: string;
    /** 是否归档 */
    yn_arch?: string;
    /** 是否预算 */
    yn_budget?: string;
    /** 是否集团内部单位 */
    yn_group_unit?: string;
    /** 是否涉及投资拉动 */
    yn_pull_investment?: string;
    /** 是否盖章 */
    yn_seal?: string;
  };

  type GetProjectApprovalDataResp = {
    project_data?: ProjectData;
    project_emp?: ProjectEmp;
  };

  type GetProjectScheduleDataResp = {
    /** 项目进度月报 */
    project_schedule_detail?: ProjectScheduleDetailGroup[];
    /** 项目进度计划 */
    project_schedule_plan?: ProjectSchedulePlan[];
  };

  type ProjectData = {
    /** 单据编号 */
    boe_num?: string;
    /** 业务板块 */
    bus_scope?: string;
    /** 委托人(公司名称) */
    company_name?: string;
    /** 创建日期 */
    creation_date?: string;
    /** 设计阶段 */
    design_phase?: string;
    /** 委托方式 */
    entrust_mode?: string;
    /** 流程状态 */
    flow_status?: string;
    /** 是否推送集团 */
    is_push?: boolean;
    /** 主办部门 */
    main_dept?: string;
    /** 业务类型 */
    operation_type_name?: string;
    /** 协办部门名称 */
    other_depts?: string;
    /** 预估合同金额 */
    plan_amount?: number;
    /** 项目结束日期 */
    pro_end_date?: string;
    /** 项目开始日期 */
    pro_start_date?: string;
    /** 项目编号 */
    project_code?: string;
    /** 项目级别 */
    project_level?: string;
    /** 项目所在区域 */
    project_location?: string;
    /** 项目简称 */
    project_sname?: string;
    /** 项目状态 */
    project_status?: string;
    /** 项目类型 */
    project_type?: string;
  };

  type ProjectEmp = {
    /** 项目副负责人 */
    deputy_leader_name?: string;
    /** 任命项目主管主任工 */
    director_name?: string;
    /** 任命项目主管总工 */
    enginer_name?: string;
    /** 项目负责人 */
    leader_name?: string;
    /** 主办部门项目参加人员 */
    main_emp_name?: string;
    /** 项目主管总经理 */
    manager_name?: string;
    /** 任命协办部门项目参加人员 */
    other_emp_name?: string;
    /** 项目二审人员 */
    sec_approver_name?: string;
    /** 项目三审人员 */
    thr_approver_name?: string;
  };

  type ProjectListResp = {
    /** 项目头像 */
    avatar?: string;
    /** 项目负责人 */
    leader_name?: string;
    /** 主办部门 */
    main_dept?: string;
    /** 项目编号 */
    project_code?: string;
    /** 项目级别 */
    project_level?: string;
    /** 项目所在区域 */
    project_location?: string;
    /** 项目名称 */
    project_name?: string;
  };

  type ProjectScheduleDetail = {
    /** 单据编号 */
    boeNum?: string;
    /** 月份 */
    createMonth?: number;
    /** 年份 */
    createYear?: number;
    /** 流程状态 */
    flowStatus?: string;
    /** 序号 */
    proScheduleID?: number;
    /** 项目负责人 */
    projectCharge?: string;
    /** 项目状态 */
    projectStatus?: string;
  };

  type ProjectScheduleDetailGroup = {
    /** 月报 */
    projectScheduleDetail?: ProjectScheduleDetail[];
    /** 年份 */
    year?: number;
  };

  type ProjectSchedulePlan = {
    /** 预计完成时间 */
    estiFinishTime?: string;
    /** 是否已完成 */
    isFinish?: boolean;
    /** 序号 */
    proSchedulePlanID?: number;
    /** 实际完成时间 */
    projectEndDate?: string;
    /** 项目节点 */
    projectNode?: string;
    /** 项目阶段 */
    projectStage?: string;
    /** 状态 */
    projectStatus?: string;
  };
}
