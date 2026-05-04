/* checksum : 2e5dde56102f46ac32bf4dcb22c6395a */
@cds.external : true
type APIRESERVATIONDOCUMENT_0001.SAP__Message {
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
service APIRESERVATIONDOCUMENT_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Reservation Document Header'
@Common.Messages : SAP__Messages
@Capabilities.NavigationRestrictions.RestrictedProperties : [
  {
    NavigationProperty: _ReservationDocumentItem,
    InsertRestrictions: { Insertable: true }
  }
]
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.RequiredProperties : [ 'GoodsMovementType' ]
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_ReservationDocumentItem' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ 'LastChangeDateTime' ]
entity APIRESERVATIONDOCUMENT_0001.ReservationDocument {
  @Core.Immutable : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Reservation'
  @Common.Heading : 'Reserv.no.'
  @Common.QuickInfo : 'Number of reservation/dependent requirements'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=RSNUM'
  key Reservation : String(10) not null;
  @Common.SAPObjectNodeTypeReference : 'GoodsMovementType'
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Movement Type'
  @Common.Heading : 'MvT'
  @Common.QuickInfo : 'Movement Type (Inventory Management)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BWART'
  GoodsMovementType : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Cost Center'
  @Common.Heading : 'Cost Ctr'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KOSTL'
  CostCenter : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Asset'
  @Common.QuickInfo : 'Main Asset Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ANLN1'
  AssetNumber : String(12) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Subnumber'
  @Common.Heading : 'SNo.'
  @Common.QuickInfo : 'Asset Subnumber'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ANLN2'
  AssetSubNumber : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Receiving plant'
  @Common.Heading : 'Plant'
  @Common.QuickInfo : 'Receiving plant/issuing plant'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=UMWRK'
  IssuingOrReceivingPlant : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Receiving stor. loc.'
  @Common.Heading : 'Rec.'
  @Common.QuickInfo : 'Receiving/issuing storage location'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=UMLGO'
  IssuingOrReceivingStorageLoc : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Sales Order'
  @Common.Heading : 'Sales Ord.'
  @Common.QuickInfo : 'Sales Order Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KDAUF'
  SalesOrder : String(10) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Sales Order Item'
  @Common.Heading : 'SO Item'
  @Common.QuickInfo : 'Item Number in Sales Order'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KDPOS'
  SalesOrderItem : String(6) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Sales order schedule'
  @Common.Heading : 'Sch.'
  @Common.QuickInfo : 'Delivery schedule for sales order'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KDEIN'
  SalesOrderScheduleLine : String(4) not null;
  @Common.FieldControl : #Mandatory
  @Common.Label : 'Base date'
  @Common.QuickInfo : 'Base date for reservation'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BSTER'
  ReservationDate : Date;
  @Common.Label : 'Check against cal.'
  @Common.Heading : 'Cal'
  @Common.QuickInfo : 'Check date against factory calendar'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=XCALE'
  IsCheckedAgainstFactoryCal : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'WBS Element'
  @Common.QuickInfo : 'Work Breakdown Structure Element (WBS Element) Edited'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_POSID_EDIT'
  WBSElement : String(24) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Controlling Area'
  @Common.Heading : 'COAr'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KOKRS'
  ControllingArea : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Order'
  @Common.QuickInfo : 'Order Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=AUFNR'
  OrderID : String(12) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'User Name'
  UserID : String(12) not null;
  @odata.Precision : 7
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Created On'
  @Common.QuickInfo : 'Creation Date'
  CreationDateTime : Timestamp;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Changed By'
  @Common.QuickInfo : 'Last Changed By User'
  LastChangedByUser : String(12) not null;
  @odata.Precision : 7
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Last Changed On'
  LastChangeDateTime : Timestamp;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Clearing CoCode'
  @Common.Heading : 'ClCCd'
  @Common.QuickInfo : 'Clearing company code'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PARBU'
  ResvnVerificationCompanyCode : String(4) not null;
  SAP__Messages : many APIRESERVATIONDOCUMENT_0001.SAP__Message not null;
  @Common.Composition : true
  _ReservationDocumentItem : Composition of many APIRESERVATIONDOCUMENT_0001.ReservationDocumentItem {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Reservation Document Item'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.RequiredProperties : [ 'Product', 'Plant', 'ResvnItmRequiredQtyInEntryUnit' ]
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_ReservationDocument' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ '_ReservationDocument/LastChangeDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [
  {
    Property: ResvnItmRequiredQtyInBaseUnit,
    AllowedExpressions: 'MultiValue'
  },
  {
    Property: ResvnItmRequiredQtyInEntryUnit,
    AllowedExpressions: 'MultiValue'
  },
  {
    Property: ResvnItmWithdrawnQtyInBaseUnit,
    AllowedExpressions: 'MultiValue'
  },
  { Property: ConfdQtyForATPInBaseUoM, AllowedExpressions: 'MultiValue' }
]
entity APIRESERVATIONDOCUMENT_0001.ReservationDocumentItem {
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Reservation'
  @Common.Heading : 'Reserv.no.'
  @Common.QuickInfo : 'Number of reservation/dependent requirements'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=RSNUM'
  key Reservation : String(10) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Item no.'
  @Common.Heading : 'Itm'
  @Common.QuickInfo : 'Item Number of Reservation / Dependent Requirements'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=RSPOS'
  key ReservationItem : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Record type'
  @Common.Heading : 'RcT'
  key RecordType : String(1) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Material'
  @Common.QuickInfo : 'Material Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MATNR'
  Product : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Requirement type'
  @Common.Heading : 'RqTy'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BDART'
  RequirementType : String(2) not null;
  @Common.Label : 'Requirements date'
  @Common.Heading : 'ReqmtsDate'
  @Common.QuickInfo : 'Requirements date for the component'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BDTER'
  MatlCompRequirementDate : Date;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Plant'
  @Common.Heading : 'Plnt'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=WERKS_D'
  Plant : String(4) not null;
  @Common.Label : 'Movement Allowed'
  @Common.Heading : 'Mvt'
  @Common.QuickInfo : 'Goods Movement for Reservation Allowed'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=XWAOK'
  GoodsMovementIsAllowed : Boolean not null;
  @Common.SAPObjectNodeTypeReference : 'StorageLocation'
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Location'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LGORT_D'
  StorageLocation : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Batch'
  @Common.QuickInfo : 'Batch Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=CHARG_D'
  Batch : String(10) not null;
  @Common.SAPObjectNodeTypeReference : 'ProductValuationType'
  @Common.IsUpperCase : true
  @Common.Label : 'Valuation Type'
  @Common.Heading : 'Val. Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BWTAR_D'
  ValuationType : String(10) not null;
  @Common.SAPObjectNodeTypeReference : 'DebitCreditCode'
  @Common.IsUpperCase : true
  @Common.Label : 'Debit/Credit Ind.'
  @Common.Heading : 'D/C'
  @Common.QuickInfo : 'Debit/Credit Indicator'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=SHKZG'
  DebitCreditCode : String(1) not null;
  @Common.IsUnit : true
  @Core.Computed : true
  @Common.Label : 'Base Unit of Measure'
  @Common.Heading : 'BUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MEINS'
  BaseUnit : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'G/L Account'
  @Common.Heading : 'G/L Acct'
  @Common.QuickInfo : 'G/L Account Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=SAKNR'
  GLAccount : String(10) not null;
  @Common.Label : 'Acct manually'
  @Common.QuickInfo : 'Acct entered manually'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KTOMA'
  ResvnAccountIsEnteredManually : Boolean not null;
  @Common.SAPObjectNodeTypeReference : 'GoodsMovementType'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Movement Type'
  @Common.Heading : 'MvT'
  @Common.QuickInfo : 'Movement Type (Inventory Management)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BWART'
  GoodsMovementType : String(3) not null;
  @Common.IsUnit : true
  @Core.Immutable : true
  @Common.Label : 'Unit of Entry'
  @Common.Heading : 'EUn'
  @Common.QuickInfo : 'Unit of entry'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ERFME'
  EntryUnit : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Supplier'
  @Common.QuickInfo : 'Account Number of Supplier'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LIFNR'
  Supplier : String(10) not null;
  @Core.Computed : true
  @Measures.Unit : BaseUnit
  @Common.Label : 'Requirement Quantity'
  @Common.Heading : 'Reqmnt qty'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BDMNG'
  ResvnItmRequiredQtyInBaseUnit : Decimal(13, 3) not null;
  @Common.Label : 'Final Issue'
  @Common.Heading : 'FIs'
  @Common.QuickInfo : 'Final Issue for Reservation'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=KZEAR'
  ReservationItemIsFinallyIssued : Boolean not null;
  @Common.Label : 'Item deleted'
  @Common.Heading : 'Del'
  @Common.QuickInfo : 'Item is deleted'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=XLOEK'
  ReservationItmIsMarkedForDeltn : Boolean not null;
  @Measures.Unit : EntryUnit
  @Common.Label : 'Qty in unit of entry'
  @Common.Heading : 'Quantity'
  @Common.QuickInfo : 'Quantity in unit of entry'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ERFMG'
  ResvnItmRequiredQtyInEntryUnit : Decimal(13, 3) not null;
  @Core.Computed : true
  @Measures.Unit : BaseUnit
  @Common.Label : 'Quantity withdrawn'
  @Common.Heading : 'Qty withdrawn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ENMNG'
  ResvnItmWithdrawnQtyInBaseUnit : Decimal(13, 3) not null;
  @Common.Label : 'Goods Recipient'
  @Common.Heading : 'Recipient'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=WEMPF'
  GoodsRecipientName : String(12) not null;
  @Common.Label : 'Unloading Point'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ABLAD'
  UnloadingPointName : String(25) not null;
  @Common.Label : 'Text'
  @Common.QuickInfo : 'Item Text'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=SGTXT'
  ReservationItemText : String(50) not null;
  @Core.Computed : true
  @Measures.Unit : BaseUnit
  @Common.Label : 'Qty. for avail.check'
  @Common.Heading : 'Qty. f. avail.check'
  @Common.QuickInfo : 'Confirmed quantity for availability check in SKU'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VMENG'
  ConfdQtyForATPInBaseUoM : Decimal(15, 3) not null;
  SAP__Messages : many APIRESERVATIONDOCUMENT_0001.SAP__Message not null;
  _ReservationDocument : Association to one APIRESERVATIONDOCUMENT_0001.ReservationDocument {  };
};

