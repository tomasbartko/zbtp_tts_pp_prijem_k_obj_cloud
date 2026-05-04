/* checksum : 8f923e6e40aec3304822dda455ec22df */
@cds.external : true
type WAREHOUSEINBOUNDDELIVERY_0001.SAP__Message {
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
service WAREHOUSEINBOUNDDELIVERY_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Whse Inb Delivery Item Serial Number'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WhseInbDeliveryItem' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSEINBOUNDDELIVERY_0001.WhseInbDelivItemSerialNumber {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Number'
  key EWMInboundDelivery : String(35) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Item Number'
  key EWMInboundDeliveryItem : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Serial Number'
  @Common.Heading : 'Serial No.'
  key EWMSerialNumber : String(30) not null;
  _WhseInbDeliveryItem : Association to one WAREHOUSEINBOUNDDELIVERY_0001.WhseInboundDeliveryItem {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Inbound Delivery Head'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WhseInbDeliveryItem' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Capabilities.DeepUpdateSupport.ContentIDSupported : true
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Core.OptimisticConcurrency : [ 'EWMDelivLastChangeUTCDateTime' ]
entity WAREHOUSEINBOUNDDELIVERY_0001.WhseInboundDeliveryHead {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Number'
  key EWMInboundDelivery : String(35) not null;
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Category'
  EWMDeliveryDocumentCategory : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_DOCTYPE'
  EWMDeliveryDocumentType : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'BusinessPartner'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Business Partner'
  @Common.QuickInfo : 'Business Partner Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BU_PARTNER'
  ShipFromParty : String(10) not null;
  @Core.Computed : true
  @Common.Label : 'Ship-From Party Name'
  ShipFromPartyName : String(40) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Business Partner'
  @Common.QuickInfo : 'Business Partner Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BU_PARTNER'
  Carrier : String(10) not null;
  @Core.Computed : true
  @Common.Label : 'Carrier Name'
  CarrierName : String(40) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Number'
  AdvancedShippingNotification : String(35) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Planned Delivery Date'
  @Common.QuickInfo : 'Planned Delivery Date/Time'
  PlannedDeliveryUTCDateTime : DateTime;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Location Number'
  ReceivingOffice : String(20) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  EWMDelivLastChangeUTCDateTime : DateTime;
  SAP__Messages : many WAREHOUSEINBOUNDDELIVERY_0001.SAP__Message not null;
  @Common.Composition : true
  _WhseInbDeliveryItem : Composition of many WAREHOUSEINBOUNDDELIVERY_0001.WhseInboundDeliveryItem {  };
} actions {
  action PostGoodsReceipt(
    _it : $self not null
  );
  action ReverseGoodsReceipt(
    _it : $self not null
  );
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Inbound Delivery Item'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.DeltaUpdateSupported : true
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WhseInbDeliveryHead', '_WhseInbDeliveryItemSerialNo' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Capabilities.DeepUpdateSupport.ContentIDSupported : true
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Core.OptimisticConcurrency : [ 'EWMDelivLastChangeUTCDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [ { Property: ProductQuantity, AllowedExpressions: 'MultiValue' } ]
entity WAREHOUSEINBOUNDDELIVERY_0001.WhseInboundDeliveryItem {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Number'
  key EWMInboundDelivery : String(35) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Item Number'
  key EWMInboundDeliveryItem : String(10) not null;
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Document Category'
  EWMDeliveryDocumentCategory : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Item Category'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_ITEMCAT'
  EWMInboundDeliveryItemCategory : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Item Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_ITEMTYPE'
  EWMInboundDeliveryItemType : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Char'
  @Common.QuickInfo : 'Character field of length 40'
  Product : String(40) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Char'
  @Common.QuickInfo : 'Character field of length 40'
  ProductExternalID : String(40) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Batch'
  @Common.QuickInfo : 'Batch Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=CHARG_D'
  Batch : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Supplier Batch'
  @Common.QuickInfo : 'Supplier Batch Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LICHN'
  EWMBatchBySupplierPlanned : String(15) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Ctry/Reg. of Origin'
  @Common.Heading : 'Origin'
  @Common.QuickInfo : 'Country/Region of Origin'
  CountryOfOrigin : String(3) not null;
  @Measures.Unit : QuantityUnit
  @Common.Label : 'Quantity'
  ProductQuantity : Decimal(31, 14) not null;
  @Common.IsUnit : true
  @Common.Label : 'Base Unit of Measure'
  @Common.Heading : 'BUn'
  QuantityUnit : String(3) not null;
  @Core.Computed : true
  @Common.Label : 'Internal SAP Code'
  @Common.QuickInfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  EWMInbDelivItmQuantitySAPCode : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'ISO Code'
  @Common.Heading : 'ISO'
  @Common.QuickInfo : 'ISO Code for Unit of Measurement'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
  EWMInbDelivItmQuantityISOCode : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Staging Area Group'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_STAREA_GR'
  StagingAreaGroup : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Staging Area'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_STAREA'
  StagingArea : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageBin'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Staging Bay'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_STABAY'
  StagingBay : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Status Value'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_STATUS_VALUE'
  GoodsReceiptStatus : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Status Value'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_STATUS_VALUE'
  PlanningPutawayStatus : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Status Value'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_STATUS_VALUE'
  PutawayStatus : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Status Value'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_STATUS_VALUE'
  CompletionStatus : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Whse Process Type'
  @Common.Heading : 'Proc. Type'
  @Common.QuickInfo : 'Warehouse Process Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_PROCTY'
  WarehouseProcessType : String(4) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageBin'
  @Common.IsUpperCase : true
  @Common.Label : 'Stor. Bin GM Posting'
  @Common.Heading : 'Stor. Bin of Goods Mvt Posting'
  @Common.QuickInfo : 'Storage Bin of Goods Movement Posting'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDL_GMBIN'
  GoodsMovementBin : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'PSA'
  @Common.Heading : 'Production Supply Area'
  @Common.QuickInfo : 'Production Supply Area (PSA)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDL_PSA'
  EWMProductionSupplyArea : String(15) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  EWMDelivLastChangeUTCDateTime : DateTime;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Disposal Party'
  @Common.Heading : 'Disposal'
  @Common.QuickInfo : 'Party Entitled to Dispose'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_ENTITLED'
  EntitledToDisposeParty : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Stock Usage'
  EWMStockUsage : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Stock Type'
  EWMStockType : String(2) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Character Field with Length 10'
  EWMStockOwner : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Determin. Ind.'
  @Common.Heading : 'In.'
  @Common.QuickInfo : 'Value Determination Indicator'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCDL%2FDL_INDICATOR'
  DeliveryItemStockTypeDetnCode : String(1) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'WBS Internal ID'
  @Common.Heading : 'WBS Elem'
  @Common.QuickInfo : 'WBS Element'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_S4_PSPNR'
  WBSElementInternalID : String(8) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'WBS Element'
  @Common.QuickInfo : 'Work Breakdown Structure Element (WBS Element) Edited'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_POSID_EDIT'
  WBSElementExternalID : String(24) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Stock Ident Header'
  @Common.Heading : 'Special Stock Identification Header'
  @Common.QuickInfo : 'Special Stock Identification Header'
  SpecialStockIdfgSalesOrder : String(10) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Stock Ident Item'
  @Common.Heading : 'Special Stock Identification Item'
  @Common.QuickInfo : 'Special Stock Identification Item'
  SpecialStockIdfgSalesOrderItem : String(6) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Purchasing Document'
  PurchasingDocument : String(10) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Purchase Order Item'
  PurchasingDocumentItem : String(5) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Manufacturing Order'
  @Common.QuickInfo : 'Manufacturing Order ID'
  ManufacturingOrder : String(12) not null;
  SAP__Messages : many WAREHOUSEINBOUNDDELIVERY_0001.SAP__Message not null;
  _WhseInbDeliveryHead : Association to one WAREHOUSEINBOUNDDELIVERY_0001.WhseInboundDeliveryHead {  };
  @Common.Composition : true
  _WhseInbDeliveryItemSerialNo : Composition of many WAREHOUSEINBOUNDDELIVERY_0001.WhseInbDelivItemSerialNumber {  };
} actions {
  action AdjustDeliveryItemQuantity(
    _it : $self not null
  );
};

