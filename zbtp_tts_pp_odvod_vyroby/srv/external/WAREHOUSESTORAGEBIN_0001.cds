/* checksum : bae8dac90230415f7f1c6bb0e2756b0a */
@cds.external : true
type WAREHOUSESTORAGEBIN_0001.SAP__Message {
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
service WAREHOUSESTORAGEBIN_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Storage Bin'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.RequiredProperties : [ 'EWMWarehouse', 'EWMStorageBin', 'EWMStorageType' ]
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [
  {
    Property: EWMStorageBinMaximumWeight,
    AllowedExpressions: 'MultiValue'
  },
  { Property: EWMStorageBinUsedWeight, AllowedExpressions: 'MultiValue' },
  {
    Property: EWMStorageBinMaximumVolume,
    AllowedExpressions: 'MultiValue'
  },
  {
    Property: EWMStorageBinOccupiedVolume,
    AllowedExpressions: 'MultiValue'
  }
]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSESTORAGEBIN_0001.WarehouseStorageBin {
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin'
  @Common.Heading : 'Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
  key EWMStorageBin : String(18) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehouseStorageType'
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Type'
  @Common.Heading : 'Ty.'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGTYP'
  EWMStorageType : String(4) not null;
  @Core.Computed : true
  @Common.Label : 'Empty Storage Bin'
  @Common.Heading : 'Empty'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_KZLER'
  EWMStorageBinIsEmpty : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'Full Indicator'
  @Common.Heading : 'Full'
  @Common.QuickInfo : 'Indicator Whether Storage Bin is Full'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_KZVOL'
  EWMStorageBinIsFull : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Verification'
  @Common.Heading : 'Verification Field for Mobile Data Entry'
  @Common.QuickInfo : 'Verification Field for Mobile Data Entry'
  EWMStorBinVerifiedByMobileID : String(18) not null;
  @Core.Computed : true
  @Common.Label : 'Stock Removal Block'
  @Common.Heading : 'RB'
  @Common.QuickInfo : 'Block Indicator: For Stock Removals'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_SKZUA'
  EWMStorBinIsBlockedForRemoval : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'Putaway Block'
  @Common.Heading : 'PB'
  @Common.QuickInfo : 'Block Indicator: For Putaways'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_SKZUE'
  EWMStorBinIsBlockedForPutaway : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'Inventory Active'
  @Common.Heading : 'IA'
  @Common.QuickInfo : 'Storage Bin Blocked Because of Physical Inventory'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_SKZSI'
  EWMStorBinIsBlockedDueToPInv : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin Aisle'
  @Common.Heading : 'Bin Aisle'
  EWMStorBinFreeDefinedAisleText : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin Stack'
  @Common.Heading : 'Stack'
  EWMStorBinFreeDefinedStackText : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin Level'
  @Common.Heading : 'Bin Level'
  EWMStorBinFreeDefinedLevelText : String(18) not null;
  @Common.IsUnit : true
  @Core.Computed : true
  @Common.Label : 'Weight Unit'
  @Common.Heading : 'Un'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WGT_UOM'
  WeightUnit : String(3) not null;
  @Measures.Unit : WeightUnit
  @Common.Label : 'Maximum Weight'
  @Common.Heading : 'Max. Wt'
  @Common.QuickInfo : 'Maximum Weight of Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_LGEWI'
  EWMStorageBinMaximumWeight : Decimal(15, 3) not null;
  @Core.Computed : true
  @Measures.Unit : WeightUnit
  @Common.Label : 'Weight Used'
  @Common.QuickInfo : 'Weight of Materials in Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_MGEWI'
  EWMStorageBinUsedWeight : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Core.Computed : true
  @Common.Label : 'Volume Unit'
  @Common.Heading : 'VUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_VOL_UOM'
  VolumeUnit : String(3) not null;
  @Measures.Unit : VolumeUnit
  @Common.Label : 'Maximum Volume'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_MAXV'
  EWMStorageBinMaximumVolume : Decimal(15, 3) not null;
  @Core.Computed : true
  @Measures.Unit : VolumeUnit
  @Common.Label : 'Loading Volume'
  @Common.QuickInfo : 'Loading or Net Volume'
  EWMStorageBinOccupiedVolume : Decimal(15, 3) not null;
  @Common.Label : 'Total Capacity'
  @Common.QuickInfo : 'Total Capacity of Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_LKAPV'
  EWMStorBinTotalCapacityValue : Decimal(15, 3) not null;
  @Core.Computed : true
  @Common.Label : 'Remaining Capacity'
  @Common.Heading : 'Remain.Capacity'
  @Common.QuickInfo : 'Available Capacity in Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_RKAPV'
  EWMStorBinAvailCapacityValue : Decimal(15, 3) not null;
  @Common.Label : 'X Coordinate'
  @Common.Heading : 'X Coord.'
  EWMStorBinWidthCoordinateValue : Decimal(10, 3) not null;
  @Common.Label : 'Y Coordinate'
  @Common.Heading : 'Y Coord.'
  EWMStorBinLengthCoordinateVal : Decimal(10, 3) not null;
  @Common.Label : 'Z Coordinate'
  @Common.Heading : 'Z Coord.'
  EWMStorBinHeightCoordinateVal : Decimal(10, 3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'PI Type'
  @Common.Heading : 'Ty.'
  @Common.QuickInfo : 'Physical Inventory Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_KZINV'
  EWMPhysicalInventoryType : String(2) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehousePhysicalInventoryDoc'
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'PI Document Number'
  @Common.QuickInfo : 'Physical Inventory Document Number'
  PhysicalInventoryDocNumber : String(20) not null;
  @Common.SAPObjectNodeTypeReference : 'WarehousePhysicalInventoryDoc'
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Item'
  PhysicalInventoryItemNumber : String(6) not null;
  @odata.Precision : 7
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Count Date PhysInv'
  @Common.Heading : 'Date of Last Phys. Inv. Count'
  @Common.QuickInfo : 'Entered Date of Physical Inventory Count (Time Stamp)'
  PInvCountedUTCDateTime : Timestamp;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Last Changed By'
  @Common.Heading : 'Last Changer'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_UNAME'
  EWMStorageBinLastChangedByUser : String(12) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TIMESTAMP'
  EWMStorageBinLastChgDateTime : DateTime;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Warehouse Task'
  @Common.Heading : 'Whse Task'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FTANUM_NOCONV'
  EWMStorageBinLastWarehouseTask : String(12) not null;
  @Core.Computed : true
  @Common.Label : 'First Putaway'
  @Common.Heading : 'First Ptwy'
  @Common.QuickInfo : 'Date of First Putaway'
  EWMStorageBinFirstPutawayDate : Date;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Last Movement'
  @Common.QuickInfo : 'Last Movement to Bin'
  EWMStorageBinLastMvtDateTime : DateTime;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Last Clearing'
  @Common.Heading : 'Last Clrg'
  @Common.QuickInfo : 'Last Bin Clearing'
  EWMStorageBinLastClrgDateTime : DateTime;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Fixed Stor. Bin Type'
  @Common.Heading : 'FBinTp'
  @Common.QuickInfo : 'Fixed Storage Bin Type'
  EWMStorageBinFixedBinType : String(1) not null;
  @Common.Label : 'Bin Angle for Align.'
  @Common.Heading : 'Angle'
  @Common.QuickInfo : 'Angle for Alignment of a Storage Bin (Degrees)'
  EWMStorageBinAngleValue : Decimal(4, 1) not null;
  @Core.Computed : true
  @Common.Label : 'No. of HUs'
  @Common.QuickInfo : 'Number of Handling Units in Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_ANZLE'
  EWMStorBinNumberOfHndlgUnits : Decimal(precision: 6) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Maximum No. of HUs'
  @Common.Heading : 'Max HUs'
  @Common.QuickInfo : 'Maximum Number of Handling Units in Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLAGP_MAXLE'
  EWMStorBinMaxNmbrOfHndlgUnits : String(6) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Section'
  @Common.Heading : 'Sec.'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGBER'
  EWMStorageSection : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin Type'
  @Common.Heading : 'BT'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_LPTYP'
  EWMStorageBinType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Bin Access Type'
  EWMStorageBinAccessType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin Section'
  @Common.Heading : 'S'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_PLAUF'
  EWMStorageBinSection : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Bin position'
  @Common.Heading : 'Pos'
  @Common.QuickInfo : 'Position in Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_PLPOS'
  EWMStorageBinPosition : String(2) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Bin Section'
  @Common.QuickInfo : 'Bin Section of a Storage Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_BINSC'
  EWMStorBinFreeDfndSectionText : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Division'
  @Common.Heading : 'A'
  @Common.QuickInfo : 'Storage Bin is Subdivided'
  EWMStorageBinSubdivision : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Group'
  @Common.Heading : 'StGrp'
  @Common.QuickInfo : 'Storage Group for Layout-Oriented Storage Control'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_LGBER_LGST'
  EWMStorageGroup : String(4) not null;
  SAP__Messages : many WAREHOUSESTORAGEBIN_0001.SAP__Message not null;
} actions {
  action UnblockStockRemoval(
    _it : $self not null
  );
  action UnblockPutaway(
    _it : $self not null
  );
  action BlockStockRemoval(
    _it : $self not null
  );
  action BlockPutawayAndStockRemoval(
    _it : $self not null
  );
  action UnblockPutawayAndStockRemoval(
    _it : $self not null
  );
  action BlockPutaway(
    _it : $self not null
  );
};

