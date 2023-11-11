/**
 * service.ResponseModel
 */
export interface Response {
  code?: number;
  data?: DtoProjectContractDataGroup[];
  msg?: string;
  [property: string]: any;
}

/**
* dto.ProjectContractDataGroup
*/
export interface DtoProjectContractDataGroup {
  cm_contract?: DtoCmContract;
  contract_code?: string;
  [property: string]: any;
}

/**
* dto.CmContract
*/
export interface DtoCmContract {
  /**
   * 验收时间
   */
  acceptDate?: string;
  /**
   * 合同实际履约主体ID
   */
  actualPerfId?: string;
  /**
   * 合同实际履约主体
   */
  actualPerfName?: string;
  /**
   * 适用国际贸易术语
   */
  aitt?: string;
  /**
   * 适用国际贸易术语编码
   */
  aittCode?: string;
  /**
   * 归档日期
   */
  aRCHDATE?: string;
  /**
   * 预留1
   */
  aTTRIBUTE1?: string;
  /**
   * 预留2
   */
  aTTRIBUTE2?: string;
  /**
   * 预留3
   */
  aTTRIBUTE3?: string;
  /**
   * 预留4
   */
  aTTRIBUTE4?: string;
  /**
   * 预留5
   */
  aTTRIBUTE5?: string;
  /**
   * 工程尾款应支付时间
   */
  balancePayDate?: string;
  /**
   * 银行账户
   */
  bANKACCOUNT?: string;
  /**
   * 开户银行
   */
  bANKNAME?: string;
  /**
   * 期初已确认数
   */
  bEGINAMOUNTY?: number;
  /**
   * 开立票据总金额
   */
  billAmt?: number;
  /**
   * 票据出票人
   */
  billDrawer?: string;
  /**
   * 票据出票人编码
   */
  billDrawerCode?: string;
  /**
   * 票据出票人ID
   */
  billDrawerId?: string;
  /**
   * 票据的种类
   */
  billKind?: string;
  /**
   * 票据的种类编码
   */
  billKindCode?: string;
  /**
   * 单据编号
   */
  bOENUM?: string;
  /**
   * 完善时备份BOE_NUM
   */
  bOENUMBak?: string;
  /**
   * 单据类型编码
   */
  bOETYPECODE?: string;
  /**
   * 完善时备份单据类型
   */
  boeTypeCodeBak?: string;
  /**
   * 单据类型名称
   */
  bOETYPENAME?: string;
  /**
   * 完善时备份业务类型编码
   */
  boeTypeNameBak?: string;
  /**
   * 建设期
   */
  buildPeriod?: string;
  /**
   * 业务类型
   */
  bUSINESSTYPE?: string;
  /**
   * 合同业务类型编码
   */
  businessTypeCode?: string;
  /**
   * 资本金比例
   */
  capitalRatio?: number;
  /**
   * 中交行业分类
   */
  cCCCINDUSTRYCATE?: string;
  /**
   * 资源来源类型
   */
  cCCCRESOURCESOURCE?: string;
  /**
   * 客户信息ID
   */
  cOMPANYId?: number;
  /**
   * 委托单位主数据编码
   */
  companyMainCode?: string;
  /**
   * 集团核算单位BP码
   */
  companyZacorgno?: string;
  /**
   * 内部机构BP码
   */
  companyZorg?: string;
  /**
   * 合同完工日期
   */
  cONENDDATE?: string;
  /**
   * 合同可确认总收入（元）
   */
  cONFIRMINCOMEY?: number;
  /**
   * 合同主数据编码
   */
  conMainCode?: string;
  /**
   * 合同主数据类型
   */
  conMainType?: string;
  /**
   * 合同主数据类型编码
   */
  conMainTypeCode?: string;
  /**
   * 合同名称
   */
  conName?: string;
  /**
   * 合同开始日期
   */
  cONSTARTDATE?: string;
  /**
   * 合同状态
   */
  conStatus?: string;
  /**
   * 合同状态编码
   */
  conStatusCode?: string;
  /**
   * 合同总金额（元）
   */
  cONTRACTAMOUNTY?: number;
  /**
   * 合同变更后总金额（含税）
   */
  contractAmountYMod?: number;
  /**
   * 合同履行地(市)
   */
  contractCity?: string;
  /**
   * 合同履行地(市)编码
   */
  contractCityCode?: string;
  /**
   * 合同编号
   */
  cONTRACTCODE?: string;
  /**
   * 合同内容简介
   */
  cONTRACTCONTENT?: string;
  /**
   * 合同履行地(国家)
   */
  contractCountry?: string;
  /**
   * 合同履行地(国家)编码
   */
  contractCountryCode?: string;
  /**
   * 合同履行地(县)
   */
  contractCounty?: string;
  /**
   * 合同履行地(县)编码
   */
  contractCountyCode?: string;
  /**
   * 合同归集
   */
  contractFocus?: string;
  /**
   * 合同归集编码
   */
  contractFocusCode?: string;
  /**
   * 合同外文名称
   */
  contractForeignName?: string;
  /**
   * 合同语言
   */
  cONTRACTLANG?: string;
  /**
   * 合同语言编码
   */
  contractLangCode?: string;
  /**
   * 补充合同所属主合同Code
   */
  contractMainCode?: string;
  /**
   * 补充合同所属主合同Guid
   */
  contractMainGuid?: string;
  /**
   * 补充合同所属主合同ID
   */
  contractMainId?: number;
  /**
   * 补充合同关联主合同名称
   */
  contractMainName?: string;
  /**
   * 合同模型
   */
  cONTRACTMODEL?: string;
  /**
   * 合同名称
   */
  cONTRACTNAME?: string;
  /**
   * 合同份数
   */
  cONTRACTNUMBER?: string;
  /**
   * 合同价款支付条件
   */
  contractPayTerms?: string;
  /**
   * 合同履行地(省)
   */
  contractProvince?: string;
  /**
   * 合同履行地(省)编码
   */
  contractProvinceCode?: string;
  /**
   * 合同签订日期
   */
  cONTRACTSIGNINGDATE?: string;
  /**
   * 合同状态
   */
  cONTRACTSTATUS?: string;
  /**
   * 主营合同已确认收入
   */
  cONTRACTSUREAMOUNT?: number;
  /**
   * 合同类型
   */
  cONTRACTTYPE?: string;
  /**
   * 是否补充合同
   */
  contractTypeCode?: string;
  /**
   * 合同承办人
   */
  conUndertaker?: string;
  /**
   * 合同承办人编码
   */
  conUndertakerCode?: string;
  /**
   * 合同承办人联系方式
   */
  conUndertakerContact?: string;
  /**
   * 合同承办人id
   */
  conUndertakerId?: number;
  /**
   * 合作期限
   */
  cooperatePeriod?: string;
  /**
   * 创建人ID
   */
  cREATEDBY?: number;
  /**
   * 创建人姓名
   */
  cREATEDBYNAME?: string;
  /**
   * 创建人编号
   */
  cREATEDBYNUMBER?: string;
  /**
   * 年份
   */
  cREATEYEAR?: number;
  /**
   * 创建日期
   */
  cREATIONDATE?: string;
  /**
   * 授信种类
   */
  creditType?: string;
  /**
   * 授信种类编码
   */
  creditTypeCode?: string;
  /**
   * 总金额币种
   */
  currency?: string;
  /**
   * 总金额币种编码
   */
  currencyCode?: string;
  /**
   * 委托单位编码
   */
  cUSTOMERCREDITCODE?: string;
  /**
   * 委托单位
   */
  cUSTOMERNAME?: string;
  /**
   * 担保余值
   */
  dbyzAmt?: number;
  /**
   * 免赔额
   */
  deductible?: number;
  deliveryMethod?: string;
  /**
   * 交货方式编码
   */
  deliveryMethodCode?: string;
  /**
   * 创建部门编号
   */
  dEPTCODE?: string;
  /**
   * 创建部门ID
   */
  dEPTId?: number;
  /**
   * 创建部门名称
   */
  dEPTNAME?: string;
  /**
   * 终点纬度
   */
  dIMENSIONEND?: string;
  /**
   * 起点纬度
   */
  dIMENSIONSTART?: string;
  /**
   * 启用标识
   */
  eNABLEDFLAG?: string;
  /**
   * 期末已确认收入
   */
  eNDAMOUNTY?: number;
  /**
   * 工程类型
   */
  eNGINEERTYPE?: string;
  /**
   * 设备整体质保期限
   */
  eqPeriod?: string;
  /**
   * 汇率
   */
  exchangeRate?: number;
  /**
   * 失效日期
   */
  expiringDate?: string;
  /**
   * 保理费
   */
  facAmt?: number;
  /**
   * 保理费计算方式
   */
  facJsfs?: string;
  /**
   * 保理融资额度
   */
  facQuota?: number;
  /**
   * 保理融资额度类型
   */
  facType?: string;
  /**
   * 保理融资额度类型编码
   */
  facTypeCode?: string;
  /**
   * 手续费金额
   */
  feeAmt?: number;
  /**
   * 手续费付款日期（规则）
   */
  feePayDate?: string;
  /**
   * 手续费付款规则
   */
  feePayRule?: string;
  /**
   * 手续费支付方式
   */
  feePayType?: string;
  /**
   * 手续费支付方式编码
   */
  feePayTypeCode?: string;
  /**
   * 手续费比例
   */
  feeProport?: number;
  /**
   * 融资租赁模式
   */
  financeFeasingModel?: string;
  /**
   * 融资租赁模式编码
   */
  financeFeasingModelCode?: string;
  /**
   * 保理融资方式
   */
  financeMethod?: string;
  /**
   * 保理融资方式编码
   */
  financeMethodCode?: string;
  /**
   * 保理融资折扣率
   */
  financeRate?: number;
  /**
   * 最终结算审核方式
   */
  finishMethod?: string;
  /**
   * 最终结算审核方式编码
   */
  finishMethodCode?: string;
  /**
   * 完工验收支付比例
   */
  finishRatio?: number;
  /**
   * 完工验收付款条件
   */
  finishRule?: string;
  /**
   * 流程状态
   */
  fLOWSTATUS?: string;
  /**
   * 完善时流程状态备份
   */
  fLOWSTATUSBak?: string;
  fmProjectItemId?: number;
  /**
   * 特许经营权期限
   */
  franchisePeriod?: string;
  /**
   * 特许经营权范围
   */
  franchiseScope?: string;
  /**
   * 基金的名称
   */
  fundName?: string;
  /**
   * 基金合同业务类型
   */
  fundType?: string;
  /**
   * 基金合同业务类型编码
   */
  fundTypeCode?: string;
  fyBoeNum?: string;
  fySynFlag?: string;
  fySynMsg?: string;
  /**
   * 保证金金额
   */
  guarantyAmt?: number;
  /**
   * 保证金退还条件
   */
  guarantyBackRule?: string;
  /**
   * 保证金比例
   */
  guarantyProport?: number;
  /**
   * 保证金类型
   */
  guarantyType?: string;
  /**
   * 保证金类型编码
   */
  guarantyTypeCode?: string;
  /**
   * 累计到款金额
   */
  hADARRIVALAMOUNT?: number;
  /**
   * 330后实际确认收入金额
   */
  hADCONFIRMAMOUNT?: number;
  /**
   * 330后实际到款金额
   */
  hADINCOMEAMOUNT?: number;
  /**
   * 累计发票金额
   */
  hADINVOICEAMOUNT?: number;
  /**
   * 是否切分
   */
  iFSPLIT?: string;
  /**
   * 形象指标1
   */
  iMAGEINDEX1?: string;
  /**
   * 形象指标2
   */
  iMAGEINDEX2?: string;
  /**
   * 形象指标3
   */
  iMAGEINDEX3?: string;
  /**
   * 形象指标4
   */
  iMAGEINDEX4?: string;
  /**
   * 形象指标5
   */
  iMAGEINDEX5?: string;
  /**
   * 形象指标6
   */
  iMAGEINDEX6?: string;
  /**
   * 形象指标7
   */
  iMAGEINDEX7?: string;
  /**
   * 收支类型
   */
  incExpType?: string;
  /**
   * 收支类型编码
   */
  incExpTypeCode?: string;
  /**
   * 330前初始金额(应收、应付)
   */
  iNITCCAMOUNT?: number;
  /**
   * 原始合同金额
   */
  iNITCONTRACTAMOUNTY?: number;
  /**
   * 保险金额
   */
  insuranceAmt?: number;
  /**
   * 险种
   */
  insuranceName?: string;
  /**
   * 险种编码
   */
  insuranceNameCode?: string;
  /**
   * 国际性
   */
  iNTENATURE?: string;
  /**
   * 合同利率
   */
  interestRate?: number;
  /**
   * 利率种类
   */
  interestRateClass?: string;
  /**
   * 利率种类编码
   */
  interestRateClassCode?: string;
  /**
   * 利率类型
   */
  interestRateType?: string;
  /**
   * 利率类型编码
   */
  interestRateTypeCode?: string;
  /**
   * 投资编码
   */
  iNVESTCODE?: string;
  /**
   * 协办部门名称
   */
  iNVESTDEPT?: string;
  /**
   * 协办部门编码
   */
  iNVESTDEPTCODE?: string;
  /**
   * 协办部门id
   */
  iNVESTDEPTId?: string;
  /**
   * 投资id
   */
  iNVESTId?: number;
  /**
   * 任务书等级
   */
  investLevel?: string;
  /**
   * 投资名称
   */
  iNVESTNAME?: string;
  /**
   * 发票类型,
   */
  invoiceType?: string;
  /**
   * 发票类型,编码
   */
  invoiceTypeCode?: string;
  /**
   * 是否联合体
   */
  isCoalition?: string;
  /**
   * 是否联合体编码
   */
  isCoalitionCode?: string;
  /**
   * 承租方选择人优先购买选择权
   */
  isCzfyxgmxzq?: string;
  /**
   * 承租方选择人优先购买选择权编码
   */
  isCzfyxgmxzqCode?: string;
  /**
   * 承租人终止租赁选择权
   */
  isCzrzzzlxzq?: string;
  /**
   * 承租人终止租赁选择权编码
   */
  isCzrzzzlxzqCode?: string;
  /**
   * 是否约定保证金
   */
  isExisBond?: string;
  /**
   * 是否约定保证金编码
   */
  isExisBondCode?: string;
  /**
   * 是否存在预付款
   */
  isExisPay?: string;
  /**
   * 是否存在预付款编码
   */
  isExisPayCode?: string;
  /**
   * 是否上传合同签订文本扫描件
   */
  isFbpAttach?: string;
  /**
   * 是否有手续费
   */
  isFee?: string;
  /**
   * 是否有手续费编码
   */
  isFeeCode?: string;
  /**
   * 是否特许经营项目
   */
  isFranchise?: string;
  /**
   * 是否特许经营项目编码
   */
  isFranchiseCode?: string;
  /**
   * 是否涉及绩效考核
   */
  isJxkh?: string;
  /**
   * 是否涉及绩效考核编码
   */
  isJxkhCode?: string;
  /**
   * 风险管理费金额
   */
  iskFeeAmt?: number;
  /**
   * 风险管理费付款日期（规则）
   */
  iskFeePayDate?: string;
  /**
   * 风险管理费付款规则
   */
  iskFeePayRule?: string;
  /**
   * 风险管理费付款方式
   */
  iskFeePayType?: string;
  /**
   * 风险管理费付款方式编码
   */
  iskFeePayTypeCode?: string;
  /**
   * 材料是否可以调差
   */
  isMatAdjustent?: string;
  /**
   * 材料是否可以调差
   */
  isMatAdjustentCode?: string;
  /**
   * 是否有其他保证金
   */
  isOtherGuar?: string;
  /**
   * 是否有其他保证金编码
   */
  isOtherGuarCode?: string;
  /**
   * 是否有支付担保
   */
  isPayGuar?: string;
  /**
   * 是否有支付担保编码
   */
  isPayGuarCode?: string;
  /**
   * 完善数据类型标记
   */
  isPerfect?: number;
  /**
   * 是否有履约担保
   */
  isPerfGuar?: string;
  /**
   * 是否有履约担保编码
   */
  isPerfGuarCode?: string;
  /**
   * 是否有质保金
   */
  isQualGuar?: string;
  /**
   * 是否有质保金编码
   */
  isQualGuarCode?: string;
  /**
   * 是否有敞口风险管理费
   */
  isRiskFee?: string;
  /**
   * 是否有敞口风险管理费编码
   */
  isRiskFeeCode?: string;
  /**
   * 是否同步编码
   */
  isSynCode?: string;
  /**
   * 是否同步
   */
  isSynName?: string;
  /**
   * 基金是否托管
   */
  isTrusteeship?: string;
  /**
   * 基金是否托管编码
   */
  isTrusteeshipCode?: string;
  /**
   * 是否有农民工工资保证金
   */
  isWorkerGuar?: string;
  /**
   * 是否有农民工工资保证金编码
   */
  isWorkerGuarCode?: string;
  /**
   * 是否信用贷款
   */
  isXydk?: string;
  /**
   * 是否信用贷款编码
   */
  isXydkCode?: string;
  /**
   * 是否涉及存量资产移交
   */
  isZcyj?: string;
  /**
   * 是否涉及存量资产移交编码
   */
  isZcyjCode?: string;
  /**
   * 是否有追索权
   */
  isZsq?: string;
  /**
   * 是否有追索权编码
   */
  isZsqCode?: string;
  /**
   * 是否占用授信
   */
  isZysx?: string;
  /**
   * 是否占用授信编码
   */
  isZysxCode?: string;
  /**
   * 推送集团反馈报文
   */
  joggleReturn?: string;
  /**
   * 土地所有权性质
   */
  landOwnerShip?: string;
  /**
   * 土地所有权性质编码
   */
  landOwnerShipCode?: string;
  /**
   * 土地用途分类
   */
  landUseType?: string;
  /**
   * 土地用途分类编码
   */
  landUseTypeCode?: string;
  /**
   * 修改日期
   */
  lASTUPDATEDATE?: string;
  /**
   * 修改人ID
   */
  lASTUPDATEDBY?: number;
  /**
   * 修改人姓名
   */
  lASTUPDATEDBYNAME?: string;
  /**
   * 修改人编号
   */
  lASTUPDATEDBYNUMBER?: string;
  /**
   * 租赁物所在地
   */
  leaseAddr?: string;
  /**
   * 租赁期满租赁物归属
   */
  leasegs?: string;
  /**
   * 租赁期满租赁物归属编码
   */
  leasegsCode?: string;
  /**
   * 租赁物名称
   */
  leaseName?: string;
  /**
   * 租赁期限
   */
  leasePeriod?: number;
  /**
   * 租赁资产类型
   */
  leaseType?: string;
  /**
   * 租赁资产类型编码
   */
  leaseTypeCode?: string;
  /**
   * 法人代表
   */
  lEGALPERSONNAME?: string;
  /**
   * 贷款用途
   */
  loanPurpost?: string;
  /**
   * 贷款用途编码
   */
  loanPurpostCode?: string;
  /**
   * 贷款期限
   */
  loanTerm?: number;
  /**
   * 终点经度
   */
  lONGITUDEEND?: string;
  /**
   * 起点经度
   */
  lONGITUDESTART?: string;
  lSHSXMXMMC?: string;
  lshsxmXmnm?: string;
  /**
   * 合同核算组织机构
   */
  lswldwDwmc?: string;
  /**
   * 合同核算组织机构编码
   */
  lswldwWldwbh?: string;
  /**
   * 主办部门
   */
  mAINDEPT?: string;
  /**
   * 主办部门编号
   */
  mAINDEPTCODE?: string;
  /**
   * 主办部门ID
   */
  mAINDEPTId?: number;
  /**
   * 主体结构质保期限
   */
  mainPeriod?: string;
  /**
   * 管理部门名称
   */
  mANAGEDEPT?: string;
  /**
   * 管理部门编码
   */
  mANAGEDEPTCODE?: string;
  /**
   * 管理部门id
   */
  mANAGEDEPTId?: number;
  /**
   * 不含税合同总金额（元）
   */
  nOTAXAMOUNT?: number;
  /**
   * 运营期
   */
  operatePeriod?: string;
  /**
   * 业务类型编码
   */
  oPERATIONTYPECODE?: string;
  /**
   * 完善时备份单据类型编码
   */
  oPERATIONTYPECODEBak?: string;
  /**
   * 业务类型名称
   */
  oPERATIONTYPENAME?: string;
  /**
   * 完善时备份单据类型
   */
  oPERATIONTYPENAMEBak?: string;
  /**
   * 原币开立票据总金额
   */
  oRIGBILLAMT?: number;
  /**
   * 原币合同可确认总收入
   */
  origConfirmIncome?: number;
  /**
   * 原币合同金额
   */
  origContractAmount?: number;
  /**
   * 原币币种名称
   */
  origCurrency?: string;
  /**
   * 原币币种编码（主库编码）
   */
  origCurrencyCode?: string;
  /**
   * 原币担保余值
   */
  oRIGDBYZAMT?: number;
  /**
   * 原币免赔额
   */
  oRIGDEDUCTIBLE?: number;
  /**
   * 原币保理费
   */
  oRIGFACAMT?: number;
  /**
   * 原币保理融资额度
   */
  oRIGFACQUOTA?: number;
  /**
   * 原币手续费金额
   */
  oRIGFEEAMT?: number;
  /**
   * 原币保险金额
   */
  oRIGINSURANCEAMT?: number;
  /**
   * 原币风险管理费金额
   */
  oRIGISKFEEAMT?: number;
  /**
   * 原币不含税金额
   */
  origNoTaxAmount?: number;
  /**
   * 原币其他
   */
  origOtherAmount?: number;
  /**
   * 原币其他保证金金额
   */
  origOtherGuarAmt?: number;
  /**
   * 原币甲方支付费
   */
  origPartyaAmount?: number;
  /**
   * 原币付款金额
   */
  origPayAmt?: number;
  /**
   * 原币支付担保金额
   */
  origPayGuarAmt?: number;
  /**
   * 原币履约担保金额
   */
  origPerfGuarAmt?: number;
  /**
   * 原暂定金（元）
   */
  origProvisionalSum?: number;
  /**
   * 原币留购价款金额（含税）
   */
  oRIGPURCHASEPRICEAMT?: number;
  /**
   * 原币质保金金额
   */
  origQualGuarAmt?: number;
  /**
   * 原币工程质量保证金
   */
  origQualityAmount?: number;
  /**
   * 原币质量奖金
   */
  origQualityAward?: number;
  /**
   * 原币租金总额（含税）
   */
  oRIGRENTAMT?: number;
  /**
   * 原币质保金
   */
  origRetentionMoney?: number;
  /**
   * 原存量资产金额
   */
  origStockAmt?: number;
  /**
   * 原币税额
   */
  origTaxAmt?: number;
  /**
   * 原币本单位承担合同额（含税）
   */
  origUnitBearAmt?: number;
  /**
   * 原币本单位承担合同额适用税额
   */
  origUnitBearTaxAmt?: number;
  /**
   * 原币农民工工资保证金金额
   */
  origWorkerGuarAmt?: number;
  /**
   * 其他（元）
   */
  oTHERamOUNTY?: number;
  /**
   * 其他保证金金额
   */
  otherGuarAmt?: number;
  /**
   * 其他保证金形式
   */
  otherGuarMethod?: string;
  /**
   * 其他保证金形式编码
   */
  otherGuarMethodCode?: string;
  /**
   * 其他保证金比例
   */
  otherGuarRatio?: number;
  /**
   * 其他保证金退还条件
   */
  otherGuarReturn?: string;
  /**
   * 签约方授权人
   */
  partiesAuthorized?: string;
  /**
   * 签约方单位id
   */
  partiesUnitId?: string;
  /**
   * 签约方
   */
  partiesUnitName?: string;
  /**
   * 零部件质保期限
   */
  partsPeriod?: string;
  /**
   * 甲方支付费（元）
   */
  pARTYAAMOUNTY?: number;
  /**
   * 预付款金额
   */
  payAmt?: number;
  /**
   * 支付担保金额
   */
  payGuarAmt?: number;
  /**
   * 支付担保形式
   */
  payGuarMethod?: string;
  /**
   * 支付担保形式编码
   */
  payGuarMethodCode?: string;
  /**
   * 支付担保比例
   */
  payGuarRatio?: number;
  /**
   * 支付担保退还条件
   */
  payGuarReturn?: string;
  /**
   * 支付币种
   */
  paymentCurrency?: string;
  /**
   * 支付币种编码
   */
  paymentCurrencyCode?: string;
  /**
   * 付费周期
   */
  paymentCycle?: string;
  /**
   * 价款方式,
   */
  payMenthod?: string;
  /**
   * 价款方式,编码
   */
  payMenthodCode?: string;
  /**
   * 付款类型
   */
  paymentMethod?: string;
  /**
   * 付款类型编码
   */
  paymentMethodCode?: string;
  /**
   * 预付款比例
   */
  payRatio?: number;
  /**
   * 预付款支付条件
   */
  payRule?: string;
  /**
   * 租赁期限
   */
  pentPeriod?: string;
  /**
   * 租赁期限编码
   */
  pentPeriodCode?: string;
  /**
   * 履约担保金额
   */
  perfGuarAmt?: number;
  /**
   * 履约担保形式
   */
  perfGuarMethod?: string;
  /**
   * 履约担保形式编码
   */
  perfGuarMethodCode?: string;
  /**
   * 履约担保比例
   */
  perfGuarRatio?: number;
  /**
   * 履约担保退还条件
   */
  perfGuarReturn?: string;
  /**
   * 履约进度
   */
  performSchedule?: string;
  /**
   * 履约进度编码
   */
  performScheduleCode?: string;
  /**
   * 履约阶段
   */
  performStage?: string;
  /**
   * 履约阶段编码
   */
  performStageCode?: string;
  /**
   * 工期
   */
  period?: number;
  /**
   * 归还地点
   */
  pLACE?: string;
  /**
   * 进度款支付比例
   */
  progressRatio?: number;
  /**
   * 进度款付款条件
   */
  progressRule?: string;
  /**
   * 项目编号
   */
  pROJECTCODE?: string;
  /**
   * 项目guid
   */
  pROJECTGuid?: string;
  /**
   * 项目任务书ID
   */
  pROJECTId?: number;
  /**
   * 项目级别
   */
  pROJECTLEVEL?: string;
  /**
   * 项目名称
   */
  pROJECTNAME?: string;
  /**
   * 项目来自
   */
  pROJECTSINPROOUTPRO?: string;
  /**
   * 项目主数据编码
   */
  projMainCode?: string;
  /**
   * 工程所在省份
   */
  pROVINCE?: string;
  /**
   * 暂定金（元）
   */
  pROVISIONALSUMY?: number;
  /**
   * 留购价款金额（含税）
   */
  purchasePriceAmt?: number;
  /**
   * 质保金金额
   */
  qualGuarAmt?: number;
  /**
   * 质保金形式
   */
  qualGuarMethod?: string;
  /**
   * 质保金形式编码
   */
  qualGuarMethodCode?: string;
  /**
   * 质保金比例
   */
  qualGuarRatio?: number;
  /**
   * 质保金退还条件
   */
  qualGuarReturn?: string;
  /**
   * 工程质量保证金（元）
   */
  qUALITYAMOUNTY?: number;
  /**
   * 质量奖金（元）
   */
  qUALITYAWARDY?: number;
  /**
   * 签约方类型
   */
  qyfType?: string;
  /**
   * 签约方类型编码
   */
  qyfTypeCode?: string;
  /**
   * 汇率确定方式
   */
  rateMethod?: string;
  /**
   * 汇率确定方式编码
   */
  rateMethodCode?: string;
  /**
   * 利率调整周期
   */
  ratePeriod?: string;
  /**
   * 利率调整周期编码
   */
  ratePeriodCode?: string;
  /**
   * 收据或者发票
   */
  rECEIpTORINVOICE?: string;
  /**
   * 客户地址
   */
  rEGLOCATION?: string;
  /**
   * 备注
   */
  rEMARKS?: string;
  /**
   * 租金总额（含税）
   */
  rentAmt?: number;
  /**
   * 租金计算方式
   */
  rentCalculation?: string;
  /**
   * 租金计算方式编码
   */
  rentCalculationCode?: string;
  /**
   * 免租期
   */
  rentFreePeriod?: string;
  /**
   * 宽限期/建设期
   */
  rentfreeperiod?: number;
  /**
   * 还款方式
   */
  rePaymentWay?: string;
  /**
   * 还款方式编码
   */
  rePaymentWayCode?: string;
  /**
   * 质保金（元）
   */
  rETENTIONMONEYY?: number;
  /**
   * 回报方式
   */
  returnMethod?: string;
  /**
   * 回报方式编码
   */
  returnMethodCode?: string;
  /**
   * 风险管理费比例
   */
  riskFeeProport?: number;
  /**
   * Row_Guid
   */
  rOWGuid?: string;
  /**
   * 完善时备份row_guid
   */
  rowGuidBak?: string;
  /**
   * 申请中的到款金额
   */
  rUNARRIVALAMOUNT?: number;
  /**
   * 申请中的开票金额
   */
  rUNINVOICEAMOUNT?: number;
  /**
   * 险种
   */
  safeKind?: string;
  /**
   * 险种编码
   */
  safeKindCode?: string;
  /**
   * 合同扫描件上传日期
   */
  scanDate?: string;
  /**
   * 盖章日期
   */
  sEALDATE?: string;
  /**
   * 签约日期
   */
  signDate?: string;
  /**
   * 内部合同关联校验码
   */
  siteConMainCode?: string;
  /**
   * 争议解决方式
   */
  solutionWay?: string;
  /**
   * 争议解决方式编码
   */
  solutionWayCode?: string;
  /**
   * 起租日
   */
  startDate?: string;
  /**
   * 存量资产金额
   */
  stockAmt?: number;
  /**
   * 补充合同所属原合同主数据编码
   */
  subConMainCode?: string;
  /**
   * 剩余未确认数
   */
  sURPLUSAMOUNTY?: number;
  /**
   * 使用方式
   */
  syfs?: string;
  /**
   * 使用方式编码
   */
  syfsCode?: string;
  /**
   * 税额
   */
  taxAmt?: number;
  /**
   * 税率
   */
  tAXRATE?: number;
  /**
   * 电话
   */
  tELEPHONE?: string;
  toRowGuid?: string;
  /**
   * 本单位承担合同额（含税）
   */
  unitBearAmt?: number;
  /**
   * 本单位承担合同额适用税率
   */
  unitBearTax?: number;
  /**
   * 本单位承担合同额适用税额
   */
  unitBearTaxAmt?: number;
  /**
   * 合同范本使用情况
   */
  useCondition?: string;
  /**
   * 合同范本使用情况编码
   */
  useConditionCode?: string;
  /**
   * 有效期限
   */
  validPeriod?: string;
  /**
   * 有效期限编码
   */
  validPeriodCode?: string;
  /**
   * 农民工工资保证金金额
   */
  workerGuarAmt?: number;
  /**
   * 农民工工资保证金形式
   */
  workerGuarMethod?: string;
  /**
   * 农民工工资保证金形式编码
   */
  workerGuarMethodCode?: string;
  /**
   * 农民工工资保证金比例
   */
  workerGuarRatio?: number;
  /**
   * 农民工工资保证金退还条件
   */
  workerGuarReturn?: string;
  /**
   * 是否归档
   */
  yNARCH?: string;
  /**
   * 是否预算
   */
  yNBUDGET?: string;
  /**
   * 是否集团内部单位
   */
  yNGROUPUNIT?: string;
  /**
   * 是否涉及投资拉动
   */
  yNPULLINVESTMENT?: string;
  /**
   * 是否盖章
   */
  yNSEAL?: string;
  [property: string]: any;
}