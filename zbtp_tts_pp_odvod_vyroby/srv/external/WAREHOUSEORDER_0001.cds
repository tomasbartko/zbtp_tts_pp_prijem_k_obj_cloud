/* checksum : 53b386f5ddc90c9e8f3e7bd2df22b25d */
@cds.external : true
type WAREHOUSEORDER_0001.D_WhseOrderMergeChildP {
  @Common.Label : 'Warehouse Order'
  @Common.Heading : 'Whse Order'
  @Common.QuickInfo : 'Warehouse Order Number'
  WarehouseOrder : String(10) not null;
};

@cds.external : true
type WAREHOUSEORDER_0001.D_WhseOrderSplitChildP {
  @Common.Label : 'Warehouse Task'
  @Common.Heading : 'Whse Task'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTANUM_NOCONV'
  WarehouseTask : String(12) not null;
};

@cds.external : true
type WAREHOUSEORDER_0001.SAP__Message {
  code : LargeString not null;
  message : LargeString not null;
  target : LargeString;
  additionalTargets : many LargeString not null;
  transition : Boolean not null;
  @odata.Type : 'Edm.Byte'
  numericSeverity : Integer not null;
  longtextUrl : LargeString;
};

@cds.external : true
@CodeList.UnitsOfMeasure : {
  Url: '../../../../default/iwbep/common/0001/$metadata',
  CollectionPath: 'UnitsOfMeasure'
}
@Common.ApplyMultiUnitBehaviorForSortingAndFiltering : true
@Capabilities.FilterFunctions : [
  'eq',
  'ne',
  'gt',
  'ge',
  'lt',
  'le',
  'and',
  'or',
  'contains',
  'startswith',
  'endswith',
  'any',
  'all'
]
@Capabilities.SupportedFormats : [ 'application/json', 'application/pdf' ]
@PDF.Features : {
  DocumentDescriptionReference: '../../../../default/iwbep/common/0001/$metadata',
  DocumentDescriptionCollection: 'MyDocumentDescriptions',
  ArchiveFormat: true,
  Border: true,
  CoverPage: true,
  FitToPage: true,
  FontName: true,
  FontSize: true,
  HeaderFooter: true,
  IANATimezoneFormat: true,
  Margin: true,
  Padding: true,
  ResultSizeDefault: 20000,
  ResultSizeMaximum: 20000,
  Signature: true,
  TextDirectionLayout: true,
  Treeview: true,
  UploadToFileShare: true
}
@Capabilities.KeyAsSegmentSupported : true
@Capabilities.AsynchronousRequestsSupported : true
service WAREHOUSEORDER_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Order'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WarehouseOrderPickHndlgUnit', '_WarehouseTask' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Capabilities.DeepUpdateSupport.ContentIDSupported : true
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Core.OptimisticConcurrency : [ 'WhseOrderLastChgUTCDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [
  {
    Property: WarehouseOrderPlannedDuration,
    AllowedExpressions: 'MultiValue'
  }
]
entity WAREHOUSEORDER_0001.WarehouseOrder {
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Order'
  @Common.Heading : 'Whse Order'
  @Common.QuickInfo : 'Warehouse Order Number'
  key WarehouseOrder : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Whse Order Status'
  @Common.QuickInfo : 'Warehouse Order Status'
  WarehouseOrderStatus : String(1) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Creation Time'
  WhseOrderCreationDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Start Time'
  WarehouseOrderStartDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Confirmation Time'
  @Common.QuickInfo : 'Time of Confirmation'
  WhseOrderConfirmedDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  WhseOrderLastChgUTCDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Latest Starting Date'
  @Common.Heading : 'LSD'
  @Common.QuickInfo : 'Latest Starting Date (LSD)'
  WhseOrderLatestStartDateTime : DateTime;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'WO Creation Rule'
  @Common.Heading : 'Warehouse Order Creation Rule'
  @Common.QuickInfo : 'Warehouse Order Creation Rule'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WCR'
  WarehouseOrderCreationRule : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'WO Creation Rule Cat'
  @Common.QuickInfo : 'Category of Warehouse Order Creation Rule'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WCRTYPE'
  WhseOrderCreationRuleCategory : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Activity Area'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_AAREA'
  ActivityArea : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Queue'
  @Common.Heading : 'Q'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_QUEUE'
  Queue : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Processor'
  Processor : String(12) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseResource'
  @Core.Computed : true
  @Common.Label : 'Resource'
  @Common.QuickInfo : 'Resource (Means of Transportation or User)'
  ExecutingResource : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Hdr WhsePT'
  @Common.QuickInfo : 'Document Header Warehouse Process Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_HEAD_PROCTY'
  WhseProcessTypeDocumentHdr : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Created By'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_CREATOR'
  CreatedByUser : String(12) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Changed By'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EDITOR'
  LastChangedByUser : String(12) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Confirmed By'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_CONFIRMEDBY'
  ConfirmedByUser : String(12) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Split WO'
  @Common.QuickInfo : 'Warehouse Order Number of WO That Was Split'
  WhseOrderForSplitWhseOrder : String(10) not null;
  @Core.Computed : true
  @Common.Label : 'Split'
  @Common.QuickInfo : 'Warehouse Order Was Split'
  WarehouseOrderIsSplit : Boolean not null;
  @Core.Computed : true
  @Measures.Unit : WhseOrderPlanDurationTimeUnit
  @Common.Label : 'Plnd Execution Time'
  @Common.QuickInfo : 'Planned Execution Time of Warehouse Order'
  WarehouseOrderPlannedDuration : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Core.Computed : true
  @Common.Label : 'Time Unit'
  @Common.Heading : 'Time'
  @Common.QuickInfo : 'Warehouse Order: Time Unit'
  WhseOrderPlanDurationTimeUnit : String(3) not null;
  SAP__Messages : many WAREHOUSEORDER_0001.SAP__Message not null;
  @Common.Composition : true
  _WarehouseOrderPickHndlgUnit : Composition of many WAREHOUSEORDER_0001.WarehouseOrderPickHndlgUnit {  };
  @Common.Composition : true
  _WarehouseTask : Composition of many WAREHOUSEORDER_0001.WarehouseTask {  };
} actions {
  action AssignWarehouseOrder(
    _it : $self not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Resource'
    @Common.QuickInfo : 'Resource (Means of Transportation or User)'
    EWMResource : String(18) not null
  );
  action MergeWarehouseOrder(
    _it : many $self not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Warehouse Number'
    @Common.Heading : 'WhN'
    @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
    EWMWarehouse : String(4) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'WO Creation Rule'
    @Common.Heading : 'Warehouse Order Creation Rule'
    @Common.QuickInfo : 'Warehouse Order Creation Rule'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WCR'
    WarehouseOrderCreationRule : String(4) not null,
    _WarehouseOrderMergeChild : many WAREHOUSEORDER_0001.D_WhseOrderMergeChildP not null
  ) returns many WAREHOUSEORDER_0001.WarehouseOrder not null;
  action SplitWarehouseOrder(
    _it : $self not null,
    @Common.IsUpperCase : true
    @Common.Label : 'WO Creation Rule'
    @Common.Heading : 'Warehouse Order Creation Rule'
    @Common.QuickInfo : 'Warehouse Order Creation Rule'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WCR'
    WarehouseOrderCreationRule : String(4) not null,
    _WarehouseOrderSplitChild : many WAREHOUSEORDER_0001.D_WhseOrderSplitChildP not null
  ) returns many WAREHOUSEORDER_0001.WarehouseOrder not null;
  action SetWarehouseOrderToInProcess(
    _it : $self not null
  );
  action UnlockWarehouseOrder(
    _it : $self not null
  );
  action UnassignWarehouseOrder(
    _it : $self not null
  );
  action LockWarehouseOrder(
    _it : $self not null
  );
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Order Pick Handling Unit'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.RequiredProperties : [ 'HandlingUnitExternalID' ]
@Capabilities.UpdateRestrictions.NonUpdatableProperties : [ 'HandlingUnitExternalID' ]
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WarehouseOrder' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ '_WarehouseOrder/WhseOrderLastChgUTCDateTime' ]
entity WAREHOUSEORDER_0001.WarehouseOrderPickHndlgUnit {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Order'
  @Common.Heading : 'Whse Order'
  @Common.QuickInfo : 'Warehouse Order Number'
  key WarehouseOrder : String(10) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Product'
  @Common.QuickInfo : 'Product Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PRODUCTNUMBER'
  PackagingMaterial : String(18) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'HU Identification'
  @Common.Heading : 'HU Ident.'
  @Common.QuickInfo : 'Identification of a Handling Unit in a Warehouse Order'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_HUKNG'
  EWMWhseOrderNmbrOfHndlgUnits : String(3) not null;
  SAP__Messages : many WAREHOUSEORDER_0001.SAP__Message not null;
  _WarehouseOrder : Association to one WAREHOUSEORDER_0001.WarehouseOrder {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Task'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.NonUpdatableProperties : [ 'EWMWarehouse', 'WarehouseOrder' ]
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [
  '_WarehouseOrder',
  '_WarehouseTaskExceptionCode',
  '_WarehouseTaskSerialNumber'
]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Capabilities.DeleteRestrictions.Deletable : false
@Core.OptimisticConcurrency : [ 'WhseTaskLastChgUTCDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [
  { Property: TargetQuantityInBaseUnit, AllowedExpressions: 'MultiValue' },
  { Property: TargetQuantityInAltvUnit, AllowedExpressions: 'MultiValue' },
  { Property: ActualQuantityInBaseUnit, AllowedExpressions: 'MultiValue' },
  { Property: ActualQuantityInAltvUnit, AllowedExpressions: 'MultiValue' },
  {
    Property: DifferenceQuantityInBaseUnit,
    AllowedExpressions: 'MultiValue'
  },
  {
    Property: DifferenceQuantityInAltvUnit,
    AllowedExpressions: 'MultiValue'
  },
  { Property: WhseTaskNetWeight, AllowedExpressions: 'MultiValue' },
  { Property: WhseTaskNetVolume, AllowedExpressions: 'MultiValue' }
]
entity WAREHOUSEORDER_0001.WarehouseTask {
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Task'
  @Common.Heading : 'Whse Task'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTANUM_NOCONV'
  key WarehouseTask : String(12) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'WT Item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Warehouse Task Item'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTAPOS_NOCONV'
  key WarehouseTaskItem : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseOrder'
  @Core.Immutable : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Order'
  @Common.Heading : 'Whse Order'
  @Common.QuickInfo : 'Warehouse Order Number'
  WarehouseOrder : String(10) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'Creation Time'
  WhseTaskCrtnUTCDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  WhseTaskLastChgUTCDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TIMESTAMP'
  WhseTaskConfUTCDateTime : DateTime;
  ConfirmedByUser : String(12) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'Planned Closing Time'
  @Common.QuickInfo : 'Planned Closing Date/Time'
  WhseTaskPlannedClosingDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'GR Date'
  @Common.QuickInfo : 'Date and Time of Goods Receipt'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_WDATU_NOCONV'
  WhseTaskGoodsReceiptDateTime : DateTime;
  @Common.IsUpperCase : true
  @Common.Label : 'WT Status'
  @Common.QuickInfo : 'Warehouse Task Status'
  WarehouseTaskStatus : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Whse Process Type'
  @Common.Heading : 'Proc. Type'
  @Common.QuickInfo : 'Warehouse Process Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_PROCTY'
  WarehouseProcessType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Whse Proc. Category'
  @Common.Heading : 'C'
  @Common.QuickInfo : 'Warehouse Process Category'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_TRART'
  WarehouseProcessCategory : String(1) not null;
  @Common.Label : 'HU Warehouse Task'
  @Common.Heading : 'HU WT'
  @Common.QuickInfo : 'Handling Unit Warehouse Task'
  IsHandlingUnitWarehouseTask : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_HUTYP'
  EWMHandlingUnitType : String(4) not null;
  @Common.Label : 'HU Type Group'
  @Common.Heading : 'HU Gr'
  @Common.QuickInfo : 'Handling Unit Type Group'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_HUTYPGRP'
  HandlingUnitTypeGroup : String(4) not null;
  @Common.Label : 'Removal of Whole HU'
  @Common.Heading : 'Whole HU'
  @Common.QuickInfo : 'Stock Removal of Whole, Homogenous Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_HOMVE'
  HomogeneousFullPalletPick : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Ptwy PI Plan.'
  @Common.Heading : 'PI Planned'
  @Common.QuickInfo : 'Putaway Physical Inventory Planned'
  EWMPutAwayPhysInvtryPlnSts : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'L.StkChk Plan.'
  @Common.Heading : 'L.StkPln'
  @Common.QuickInfo : 'Low Stock Check Planned'
  EWMWhseTskLowStkChkPlnSts : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Ptwy PI Done'
  @Common.Heading : 'PI Done'
  @Common.QuickInfo : 'Inventory on Putaway Performed'
  EWMPutAwayPhysInvtryExecSts : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'L.StkChk Done'
  @Common.Heading : 'L.StkChk'
  @Common.QuickInfo : 'Low Stock Check Performed'
  EWMWhseTskLowStkChkExecSts : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Product'
  @Common.QuickInfo : 'Product Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PRODUCTNUMBER'
  Product : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Batch'
  Batch : String(10) not null;
  @Common.Label : 'Change Batch'
  @Common.QuickInfo : 'Changing the Batch is not Allowed'
  BatchChangeIsNotAllowed : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Ctry/Reg. of Origin'
  @Common.Heading : 'Origin'
  @Common.QuickInfo : 'Country/Region of Origin'
  CountryOfOrigin : String(3) not null;
  @Common.Label : 'Expiration Date'
  @Common.Heading : 'Expiration'
  @Common.QuickInfo : 'Shelf Life Expiration Date'
  ShelfLifeExpirationDate : Date;
  @Common.IsUpperCase : true
  @Common.Label : 'Stock Type'
  @Common.Heading : 'Typ'
  EWMStockType : String(2) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Usage'
  @Common.Heading : 'Use'
  @Common.QuickInfo : 'Stock Usage'
  EWMStockUsage : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Character Field with Length 10'
  EWMStockOwner : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Disposal Party'
  @Common.Heading : 'Disposal'
  @Common.QuickInfo : 'Party Entitled to Dispose'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_ENTITLED'
  EntitledToDisposeParty : String(10) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'WBS Internal ID'
  @Common.Heading : 'WBS Elem'
  @Common.QuickInfo : 'WBS Element'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_S4_PSPNR'
  WBSElementInternalID : String(8) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'WBS Element'
  @Common.QuickInfo : 'Work Breakdown Structure Element (WBS Element) Edited'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_POSID_EDIT'
  WBSElementExternalID : String(24) not null;
  SpecialStockIdfgSalesOrder : String(10) not null;
  @Common.IsDigitSequence : true
  SpecialStockIdfgSalesOrderItem : String(6) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseResource'
  @Common.IsUpperCase : true
  @Common.Label : 'Resource'
  @Common.Heading : 'Executing Resource'
  @Common.QuickInfo : 'Executing Resource (Means of Transport or User)'
  ExecutingResource : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Movement Reason'
  @Common.Heading : 'Reasn'
  @Common.QuickInfo : 'Reason for Movements in the Warehouse'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_REASON'
  WarehouseMovementsReason : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Manufacturing Order'
  ProductionOrder : String(12) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Supply Area'
  @Common.Heading : 'Production Supply Area'
  @Common.QuickInfo : 'Production Supply Area'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_PSA'
  EWMProductionSupplyArea : String(15) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Document Category'
  @Common.Heading : 'Cat'
  @Common.QuickInfo : 'Doc. Category for Doc. Reference and Doc.-Related Stock'
  EWMDocumentCategory : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Document Category'
  @Common.Heading : 'Cat'
  @Common.QuickInfo : 'Doc. Category for Doc. Reference and Doc.-Related Stock'
  EWMReferenceDocumentCategory : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Document Number'
  EWMDelivery : String(35) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Item Number'
  EWMDeliveryItem : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Purchase Order'
  @Common.Heading : 'Pur. Order'
  @Common.QuickInfo : 'Purchase Order Number'
  PurchasingDocument : String(10) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Purchase Order Item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Item Number of Purchase Order'
  PurchasingDocumentItem : String(5) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'SD Document'
  @Common.Heading : 'Document'
  @Common.QuickInfo : 'Sales and Distribution Document Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VBELN'
  SalesDocument : String(10) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Sales Document Item'
  @Common.Heading : 'SDItem'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=POSNR_VA'
  SalesDocumentItem : String(6) not null;
  @Common.IsUnit : true
  @Common.Label : 'Base Unit of Measure'
  @Common.Heading : 'BUn'
  BaseUnit : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'ISO Code'
  @Common.Heading : 'ISO'
  @Common.QuickInfo : 'ISO Code for Unit of Measurement'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
  EWMBaseUnitISOCode : String(3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Alt. Unit of Measure'
  @Common.Heading : 'AUn'
  @Common.QuickInfo : 'Alternative Unit of Measure for Stockkeeping Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_AUNIT'
  AlternativeUnit : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'ISO Code'
  @Common.Heading : 'ISO'
  @Common.QuickInfo : 'ISO Code for Unit of Measurement'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
  EWMAlternativeUnitISOCode : String(3) not null;
  @Measures.Unit : BaseUnit
  @Common.Label : 'Target Quantity Base'
  @Common.Heading : 'Target Qty Bs'
  @Common.QuickInfo : 'Target Quantity in Base Unit of Measure'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VSOLM'
  TargetQuantityInBaseUnit : Decimal(31, 14) not null;
  @Measures.Unit : AlternativeUnit
  @Common.Label : 'Target Quantity Altn'
  @Common.Heading : 'Target Qty Al'
  @Common.QuickInfo : 'Target Quantity in Alternative Unit of Measure'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VSOLA'
  TargetQuantityInAltvUnit : Decimal(31, 14) not null;
  @Measures.Unit : BaseUnit
  ActualQuantityInBaseUnit : Decimal(31, 14) not null;
  @Measures.Unit : AlternativeUnit
  ActualQuantityInAltvUnit : Decimal(31, 14) not null;
  @Measures.Unit : BaseUnit
  DifferenceQuantityInBaseUnit : Decimal(31, 14) not null;
  @Measures.Unit : AlternativeUnit
  DifferenceQuantityInAltvUnit : Decimal(31, 14) not null;
  @Common.IsUnit : true
  @Common.Label : 'Weight Unit'
  @Common.Heading : 'Un'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WGT_UOM'
  WhseTaskNetWeightUnitOfMeasure : String(3) not null;
  @Measures.Unit : WhseTaskNetWeightUnitOfMeasure
  @Common.Label : 'Loading Weight'
  @Common.QuickInfo : 'Loading or Net Weight'
  WhseTaskNetWeight : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Volume Unit'
  @Common.Heading : 'VUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_VOL_UOM'
  WhseTaskNetVolumeUnitOfMeasure : String(3) not null;
  @Measures.Unit : WhseTaskNetVolumeUnitOfMeasure
  @Common.Label : 'Loading Volume'
  @Common.QuickInfo : 'Loading or Net Volume'
  WhseTaskNetVolume : Decimal(15, 3) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageType'
  @Common.IsUpperCase : true
  @Common.Label : 'Source Storage Type'
  @Common.Heading : 'Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLTYP'
  SourceStorageType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Source Stor. Section'
  @Common.Heading : 'Sec.'
  @Common.QuickInfo : 'Source Storage Section'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLBER'
  SourceStorageSection : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageBin'
  @Common.IsUpperCase : true
  @Common.Label : 'Source Storage Bin'
  @Common.Heading : 'Source Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLPLA'
  SourceStorageBin : String(18) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseResource'
  @Common.IsUpperCase : true
  @Common.Label : 'Source Resource'
  @Common.QuickInfo : 'Source Resource (Means of Transport or User)'
  SourceResource : String(18) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageType'
  @Common.IsUpperCase : true
  @Common.Label : 'Dest. Storage Type'
  @Common.Heading : 'Type'
  @Common.QuickInfo : 'Destination Storage Type'
  DestinationStorageType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Dest. Stor. Section'
  @Common.Heading : 'Sec.'
  @Common.QuickInfo : 'Destination Storage Section'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_NLBER'
  DestinationStorageSection : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageBin'
  @Common.IsUpperCase : true
  @Common.Label : 'Destination Bin'
  @Common.Heading : 'Dest. Bin'
  @Common.QuickInfo : 'Destination Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_NLPLA'
  DestinationStorageBin : String(18) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseResource'
  @Common.IsUpperCase : true
  @Common.Label : 'Dest.Resource'
  @Common.QuickInfo : 'Destination Resource (Means of Transport or User)'
  DestinationResource : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Task Type'
  @Common.Heading : 'WTType'
  @Common.QuickInfo : 'Warehouse Task Type Within Two-Step Picking'
  WhseTaskTwoStepPickingType : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Two-Step Picking'
  @Common.Heading : '2StP'
  @Common.QuickInfo : 'Relevance for Two-Step Picking'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_L2SKR'
  WhseTaskTwoStepPickingRlvnce : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Activity Area'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_AAREA'
  ActivityArea : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'HandlingUnit'
  @Common.IsUpperCase : true
  @Common.Label : 'Source Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLENR_NOCONV'
  SourceHandlingUnit : String(20) not null;
  @Common.SAPObjectNodeTypeReference : 'HandlingUnit'
  @Common.IsUpperCase : true
  @Common.Label : 'Dest. HU'
  @Common.Heading : 'Dest. Handling Unit'
  @Common.QuickInfo : 'Destination Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_DESHU_NOCONV'
  DestinationHandlingUnit : String(20) not null;
  WarehouseTaskExceptionCode : String(4) not null;
  @Common.Label : 'Sort Sequence'
  @Common.Heading : 'Sort Seq.'
  WhseTaskSortingSequenceValue : Decimal(precision: 10) not null;
  @Common.Label : 'Sequence'
  @Common.QuickInfo : 'Internal Sequence of Warehouse Order'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WHOSEQ'
  WarehouseOrderSequenceValue : Double not null;
  @Common.IsUpperCase : true
  @Common.Label : 'WO Activity Area'
  @Common.Heading : 'Activity Area'
  @Common.QuickInfo : 'Warehouse Order Activity Area'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WHOAA'
  WarehouseOrderActivityArea : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'WO Creation Rule'
  @Common.Heading : 'Warehouse Order Creation Rule'
  @Common.QuickInfo : 'Warehouse Order Creation Rule'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WCR'
  WarehouseOrderCreationRule : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Queue'
  @Common.Heading : 'Q'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_QUEUE'
  WarehouseOrderQueue : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Activity'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_ACTTY'
  WarehouseActivityType : String(4) not null;
  @Common.Label : 'Consolidation Group'
  @Common.Heading : 'CnsGrp'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_DSTGRP'
  EWMConsolidationGroup : String(10) not null;
  @odata.Type : 'Edm.Byte'
  @Common.Label : 'Priority'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_PRIOR'
  EWMWarehouseTaskPriority : Integer not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Created By'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_CREATOR'
  CreatedByUser : String(12) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Route'
  @Common.QuickInfo : 'Route Name (Identification)'
  EWMRoute : String(10) not null;
  @Common.IsDigitSequence : true
  EWMCanceledWarehouseTask : String(12) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Serial No. Requiremt'
  @Common.QuickInfo : 'Serial Number Requirement'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_SER_STOCK'
  SerialNumberRequiredLevel : String(1) not null;
  SAP__Messages : many WAREHOUSEORDER_0001.SAP__Message not null;
  _WarehouseOrder : Association to one WAREHOUSEORDER_0001.WarehouseOrder {  };
  @Common.Composition : true
  _WarehouseTaskExceptionCode : Composition of many WAREHOUSEORDER_0001.WarehouseTaskExceptionCode {  };
  @Common.Composition : true
  _WarehouseTaskSerialNumber : Composition of many WAREHOUSEORDER_0001.WarehouseTaskSerialNumber {  };
} actions {
  action AddSrlNmbrToTaskConf(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    EWMSerialNumber : String(30) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Serial No. Diff. Qty'
    @Common.QuickInfo : 'Serial Number for Difference Quantity'
    EWMSerialNumberIsForDiffQty : Boolean not null 
  );
  action ConfirmWarehouseTaskProduct(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUnit : true
    @Common.Label : 'Alt. Unit of Measure'
    @Common.Heading : 'AUn'
    @Common.QuickInfo : 'Alternative Unit of Measure for Stockkeeping Unit'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_AUNIT_NOCONV'
    AlternativeUnit : String(3) not null,
    @Common.FieldControl : #Mandatory
    @Measures.Unit : AlternativeUnit
    @Common.Label : 'Actual Quantity'
    @Common.Heading : 'Actual Qty'
    @Common.QuickInfo : 'Actual Quantity in Alternative Unit of Measure'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_NISTA'
    ActualQuantityInAltvUnit : Decimal(31, 14) not null,
    @Common.FieldControl : #Mandatory
    @Measures.Unit : AlternativeUnit
    @Common.Label : 'Difference Quantity'
    @Common.Heading : 'Difference Qty'
    @Common.QuickInfo : 'Difference quantity in alternate unit of measure'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_DMENA'
    DifferenceQuantityInAltvUnit : Decimal(31, 14) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Exception Code'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EXCCODE'
    WhseTaskExceptionCodeQtyDiff : String(4) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Destination Bin'
    @Common.Heading : 'Dest. Bin'
    @Common.QuickInfo : 'Destination Storage Bin'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_NLPLA'
    DestinationStorageBin : String(18) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Exception Code'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EXCCODE'
    WhseTaskExCodeDestStorageBin : String(4) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Source Handling Unit'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLENR_NOCONV'
    SourceHandlingUnit : String(20) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Source Handling Unit'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_VLENR_NOCONV'
    DestinationHandlingUnit : String(20) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Dest.Resource'
    @Common.QuickInfo : 'Destination Resource (Means of Transport or User)'
    DestinationResource : String(18) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Ptwy PI Done'
    @Common.Heading : 'PI Done'
    @Common.QuickInfo : 'Inventory on Putaway Performed'
    EWMPutAwayPhysInvtryExecSts : String(1) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'L.StkChk Done'
    @Common.Heading : 'L.StkChk'
    @Common.QuickInfo : 'Low Stock Check Performed'
    EWMWhseTskLowStkChkExecSts : String(1) not null ,
    @Measures.Unit : AlternativeUnit
    @Common.Label : 'Remaining Quantity'
    @Common.Heading : 'Remaining Qty'
    @Common.QuickInfo : 'Remaining Qty in Source Bin in Alternative Unit of Measure'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_RESTA'
    EWMWhseTaskLowStockCheckQty : Decimal(31, 14) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'HU Withdrawal'
    @Common.Heading : 'HU Withdrl'
    @Common.QuickInfo : 'Indicator: Handling Unit Will Be Withdrawn Completely'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_HU_HUENT'
    EWMHandlingUnitIsNotWithdrawn : Boolean not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Direct Confirmation or Cancelation'
    @Common.QuickInfo : 'Direct Confirmation or Cancelation of Whse Tasks Allowed'
    DirectWhseTaskConfIsAllowed : Boolean not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Batch'
    Batch : String(10) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Exception Code'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EXCCODE'
    EWMWhseTskExcptnCodeChgBatch : String(4) not null 
  );
  action CancelWarehouseTask(
    _it : $self not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Direct Confirmation or Cancelation'
    @Common.QuickInfo : 'Direct Confirmation or Cancelation of Whse Tasks Allowed'
    DirectWhseTaskConfIsAllowed : Boolean not null 
  );
  action ReassignToWarehouseOrder(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.Label : 'Warehouse Order'
    @Common.Heading : 'Whse Order'
    @Common.QuickInfo : 'Warehouse Order Number'
    WarehouseOrder : String(10) not null
  );
  action ConfirmWarehouseTaskHndlgUnit(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Destination Bin'
    @Common.Heading : 'Dest. Bin'
    @Common.QuickInfo : 'Destination Storage Bin'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLTAP_NLPLA'
    DestinationStorageBin : String(18) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Exception Code'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EXCCODE'
    WhseTaskExCodeDestStorageBin : String(4) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Dest.Resource'
    @Common.QuickInfo : 'Destination Resource (Means of Transport or User)'
    DestinationResource : String(18) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Direct Confirmation or Cancelation'
    @Common.QuickInfo : 'Direct Confirmation or Cancelation of Whse Tasks Allowed'
    DirectWhseTaskConfIsAllowed : Boolean not null 
  );
  action ConfirmWarehouseTaskExact(
    _it : $self not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Direct Confirmation or Cancelation'
    @Common.QuickInfo : 'Direct Confirmation or Cancelation of Whse Tasks Allowed'
    DirectWhseTaskConfIsAllowed : Boolean not null 
  );
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Task Exception Code'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WarehouseTask' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSEORDER_0001.WarehouseTaskExceptionCode {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Task'
  @Common.Heading : 'Whse Task'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTANUM_NOCONV'
  key WarehouseTask : String(12) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'WT Item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Warehouse Task Item'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTAPOS_NOCONV'
  key WarehouseTaskItem : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Exception Code'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_EXCCODE'
  key WarehouseTaskExceptionCode : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Business Context'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_BUSCON'
  key BusinessContext : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Exec. Step'
  @Common.QuickInfo : 'Execution Step in Business Context'
  key BusinessContextExecutionStep : String(2) not null;
  _WarehouseTask : Association to one WAREHOUSEORDER_0001.WarehouseTask {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Task Serial Number'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WarehouseTask' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSEORDER_0001.WarehouseTaskSerialNumber {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Task'
  @Common.Heading : 'Whse Task'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTANUM_CONV_ALPHA'
  key WarehouseTask : String(12) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'WT Item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Warehouse Task Item'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTAPOS_NOCONV'
  key WarehouseTaskItem : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : '30 Characters'
  key EWMSerialNumber : String(30) not null;
  _WarehouseTask : Association to one WAREHOUSEORDER_0001.WarehouseTask {  };
};

