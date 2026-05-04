/* checksum : 20d56117e0f98af84edb661aded40732 */
@cds.external : true
type HANDLINGUNIT_0001.HandlingUnitRepackItemResult_Type {
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin'
  @Common.Heading : 'Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
  EWMStorageBin : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  EWMWarehouse : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  ParentHandlingUnitNumber : String(20) not null;
  @Common.Label : 'Parent'
  @Common.Heading : 'Parent GUID'
  @Common.QuickInfo : 'Parent GUID'
  ParentHandlingUnitUUID : UUID;
  @Common.Label : 'LIME GUID'
  @Common.QuickInfo : 'LIME GUID for HUs, Locations or Stock Items'
  StockItemUUID : UUID;
};

@cds.external : true
type HANDLINGUNIT_0001.D_HNDLGUNITITMREPACKSRLNMBRP {
  @Common.IsUpperCase : true
  @Common.Label : 'Serial Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=GERNR'
  SerialNumber : String(18) not null;
};

@cds.external : true
type HANDLINGUNIT_0001.HandlingUnitMoveResult_Type {
  @Common.IsUpperCase : true
  @Common.Label : 'Created By'
  @Common.QuickInfo : 'Name of Person Responsible for Creating the Object'
  CreatedByUser : String(12) not null;
  @odata.Precision : 7
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'Created On'
  @Common.QuickInfo : 'Creation Date'
  CreationDateTime : Timestamp;
  @Measures.Unit : WeightUnit
  @Common.Label : 'Total Weight'
  @Common.QuickInfo : 'Total Weight of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BRGEW_VEKP'
  GrossWeight : Decimal(15, 3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'UUID'
  @Common.QuickInfo : 'Type of Date used in the Shipping Label for Handling Units'
  HandlingUnitCharUUID : UUID;
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  HandlingUnitExternalID : String(20) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'HU Status'
  @Common.Heading : 'MovmtStatus'
  @Common.QuickInfo : 'Handling Unit Status'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HU_STATUS'
  HandlingUnitInternalStatus : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Object Key'
  @Common.QuickInfo : 'Key for Object to Which the Handling Unit is Assigned'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VPOBJKEY'
  HandlingUnitReferenceDocument : String(20) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Packaging Material'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VHILM'
  PackagingMaterial : String(40) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Packaging matl type'
  @Common.Heading : 'PkMtT'
  @Common.QuickInfo : 'Packaging Material Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VHART'
  PackagingMaterialType : String(4) not null;
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'Handling Unit Identification'
  ParentHandlingUnitNumber : String(20) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Plant'
  @Common.Heading : 'Plnt'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HUM_WERKS'
  Plant : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin'
  @Common.Heading : 'Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
  ReceivingStorageBin : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Receiving stor. loc.'
  @Common.Heading : 'Rec.'
  @Common.QuickInfo : 'Receiving/issuing storage location'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=UMLGO'
  ReceivingStorageLocation : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number / Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LGNUM'
  Warehouse : String(3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Unit of Weight'
  @Common.Heading : 'WUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=GEWEI'
  WeightUnit : String(3) not null;
};

@cds.external : true
type HANDLINGUNIT_0001.SAP__Message {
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
service HANDLINGUNIT_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Handling Unit'
@Common.Messages : SAP__Messages
@Capabilities.NavigationRestrictions.RestrictedProperties : [
  {
    NavigationProperty: _HandlingUnitItem,
    InsertRestrictions: { Insertable: true }
  }
]
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [
  '_HandlingUnitAlternativeID',
  '_HandlingUnitItem',
  '_HandlingUnitReferenceDoc'
]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ 'LastChangeDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [
  { Property: GrossWeight, AllowedExpressions: 'MultiValue' },
  { Property: NetWeight, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitMaxWeight, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitTareWeight, AllowedExpressions: 'MultiValue' },
  { Property: GrossVolume, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitNetVolume, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitMaxVolume, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitTareVolume, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitLength, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitWidth, AllowedExpressions: 'MultiValue' },
  { Property: HandlingUnitHeight, AllowedExpressions: 'MultiValue' }
]
entity HANDLINGUNIT_0001.HandlingUnit {
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key Warehouse : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Packaging Material'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VHILM'
  PackagingMaterial : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Packaging Mat. Type'
  @Common.Heading : 'PkMtT'
  @Common.QuickInfo : 'Packaging Material Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VHIART'
  PackagingMaterialType : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Plant'
  @Common.Heading : 'Plnt'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HUM_WERKS'
  Plant : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Location'
  @Common.Heading : 'SLoc'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HUM_LGORT'
  StorageLocation : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Shipping Point'
  @Common.Heading : 'ShPt'
  @Common.QuickInfo : 'Shipping Point / Receiving Point'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VSTEL'
  ShippingPoint : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  ParentHandlingUnitNumber : String(20) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  HighestLevelHandlingUnitNumber : String(20) not null;
  @Measures.Unit : WeightUnit
  @Common.Label : 'Total Weight'
  @Common.QuickInfo : 'Total Weight of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BRGEW_VEKP'
  GrossWeight : Decimal(15, 3) not null;
  @Measures.Unit : WeightUnit
  @Common.Label : 'Loading Weight'
  @Common.QuickInfo : 'Loading Weight of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=NTGEW_VEKP'
  NetWeight : Decimal(15, 3) not null;
  @Measures.Unit : WeightUnit
  @Common.Label : 'Allowed Load Weight'
  @Common.Heading : 'Allowed Loading Weight'
  @Common.QuickInfo : 'Allowed Loading Weight of a Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MAGEW_VEKP'
  HandlingUnitMaxWeight : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Unit of Weight'
  @Common.Heading : 'WUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=GEWEI'
  WeightUnit : String(3) not null;
  @Measures.Unit : HandlingUnitTareWeightUnit
  @Common.Label : 'Tare Weight'
  @Common.QuickInfo : 'Tare Weight of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TARAG_VEKP'
  HandlingUnitTareWeight : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Unit of Weight'
  @Common.Heading : 'WUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=GEWEI'
  HandlingUnitTareWeightUnit : String(3) not null;
  @Measures.Unit : VolumeUnit
  @Common.Label : 'Total Volume'
  @Common.QuickInfo : 'Total Volume of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BTVOL_VEKP'
  GrossVolume : Decimal(15, 3) not null;
  @Measures.Unit : VolumeUnit
  @Common.Label : 'Loading Volume'
  @Common.QuickInfo : 'Loading Volume of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=NTVOL_VEKP'
  HandlingUnitNetVolume : Decimal(15, 3) not null;
  @Measures.Unit : VolumeUnit
  @Common.Label : 'Allowed Volume'
  @Common.QuickInfo : 'Allowed Loading Volume for Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MAVOL_VEKP'
  HandlingUnitMaxVolume : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Volume Unit'
  @Common.Heading : 'VUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VOLEH'
  VolumeUnit : String(3) not null;
  @Measures.Unit : HandlingUnitTareVolumeUnit
  @Common.Label : 'Tare Volume'
  @Common.QuickInfo : 'Tare Volume of Handling Unit'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TAVOL_VEKP'
  HandlingUnitTareVolume : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Volume Unit'
  @Common.Heading : 'VUn'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VOLEH'
  HandlingUnitTareVolumeUnit : String(3) not null;
  @Measures.Unit : UnitOfMeasureDimension
  @Common.Label : 'Length'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LAENG'
  HandlingUnitLength : Decimal(13, 3) not null;
  @Measures.Unit : UnitOfMeasureDimension
  @Common.Label : 'Width'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=BREIT'
  HandlingUnitWidth : Decimal(13, 3) not null;
  @Measures.Unit : UnitOfMeasureDimension
  @Common.Label : 'Height'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HOEHE'
  HandlingUnitHeight : Decimal(13, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Unit of Dimension'
  @Common.QuickInfo : 'Unit of Dimension for Length/Width/Height'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MEABM'
  UnitOfMeasureDimension : String(3) not null;
  @Core.Computed : true
  HandlingUnitReferenceDocument : String(20) not null;
  @Common.Label : 'Reference document for handling unit'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Heading : 'Ob'
  @Common.QuickInfo : 'Packing Object'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VPOBJ'
  HandlingUnitRefDocType : String(2) not null;
  @Common.Label : 'Truth Value'
  @Common.QuickInfo : 'Truth Value: True/False'
  HandlingUnitHasCrossRefDoc : Boolean not null;
  @Common.Label : 'Packing object'
  @Common.Heading : 'Pack.obj.'
  @Common.QuickInfo : 'Unique internal packing object number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PL_PACKNR'
  PackingInstruction : UUID;
  @Common.Label : 'Packing Instruction'
  @Common.IsUpperCase : true
  @Common.Heading : 'HU identification 2'
  @Common.QuickInfo : 'Handling Unit''s 2nd External Identification'
  HandlingUnitSecondExternalId : String(20) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Created By'
  @Common.QuickInfo : 'Name of Person Responsible for Creating the Object'
  CreatedByUser : String(12) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  CreationDateTime : DateTime;
  @Common.Label : 'Date and time of creation'
  @Core.Computed : true
  LastChangedByUser : String(12) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  LastChangeDateTime : DateTime;
  @Common.Label : 'Date and time of last change'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Heading : 'Ty.'
  @Common.QuickInfo : 'Storage Type'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGTYP'
  StorageType : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Section'
  @Common.Heading : 'Sec.'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGBER'
  StorageSection : String(4) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Bin'
  @Common.Heading : 'Bin'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
  StorageBin : String(18) not null;
  @Core.Immutable : true
  @Common.Label : 'Resource'
  @Common.QuickInfo : 'Resource (Means of Transportation or User)'
  EWMResource : String(18) not null;
  @Common.Label : 'Consolidation Group'
  @Common.Heading : 'CnsGrp'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_DSTGRP'
  EWMConsolidationGroup : String(10) not null;
  @Core.Computed : true
  @Common.Label : 'Closed Pack Material'
  @Common.Heading : 'C'
  @Common.QuickInfo : 'Closed Packaging Material'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_CLOSED_PM'
  HandlingUnitIsClosed : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'HU Planned/Notified'
  @Common.Heading : 'Handling Unit Is Planned or Notified'
  @Common.QuickInfo : 'Handling Unit Is Planned or Notified'
  EWMHandlingUnitIsPlanned : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'Is HU in Stock'
  @Common.Heading : 'Is Handling Unit in Stock'
  @Common.QuickInfo : 'Handling Unit Is in Stock'
  EWMHandlingUnitIsInStock : Boolean not null;
  @Core.Computed : true
  @Common.Label : 'Is HU Loaded'
  @Common.Heading : 'Is Handling Unit Loaded'
  @Common.QuickInfo : 'Handling Unit Is Loaded'
  EWMHandlingUnitIsLoaded : Boolean not null;
  @Common.Label : 'Content Chg. Blocked'
  @Common.Heading : 'Is Content Change Blocked'
  @Common.QuickInfo : 'Handling Unit Content Change Is Blocked'
  EWMHUContentChangeIsBlocked : Boolean not null;
  @Common.Label : 'Is Movement Blocked'
  @Common.QuickInfo : 'Handling Unit Movement Is Blocked'
  EWMHUMovementChangeIsBlocked : Boolean not null;
  @Common.Label : 'Attr. Change Blocked'
  @Common.Heading : 'Is Attribute Change Blocked'
  @Common.QuickInfo : 'Handling Unit Attribute Change Is Blocked'
  EWMHUAttributeChangeIsBlocked : Boolean not null;
  @Common.Label : 'Posting Change Block'
  @Common.Heading : 'Is Handling Unit Blocked for Posting Change'
  @Common.QuickInfo : 'Handling Unit Is Blocked for Posting Change'
  EWMHUPostingChangeIsBlocked : Boolean not null;
  @Common.Label : 'Customs Block'
  @Common.Heading : 'Is Handling Unit Blocked by Customs'
  @Common.QuickInfo : 'Handling Unit Is Blocked by Customs'
  EWMHUIsBlockedByCustoms : Boolean not null;
  SAP__Messages : many HANDLINGUNIT_0001.SAP__Message not null;
  @Common.Composition : true
  _HandlingUnitAlternativeID : Composition of many HANDLINGUNIT_0001.HandlingUnitAlternativeID {  };
  @Common.Composition : true
  _HandlingUnitItem :  composition of many HANDLINGUNIT_0001.HandlingUnitItem
  on HandlingUnitExternalID = HandlingUnitExternalID
  and Warehouse = Warehouse;
  @Common.Composition : true
  _HandlingUnitReferenceDoc : Composition of many HANDLINGUNIT_0001.HandlingUnitReferenceDocument {  };
} actions {
  action PostDiscreteMfgGoodsReceipt(
    _it : $self not null
  );
  action MoveHandlingUnits(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Handling Unit'
    @Common.QuickInfo : 'External Handling Unit Identification'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
    HandlingUnitExternalID : String(20) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Process'
    @Common.QuickInfo : 'Process That Uniquely Identifies an HU Goods Movement'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=HUWBEVENT'
    HandlingUnitGoodsMovementEvent : String(4) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Receiving plant'
    @Common.Heading : 'Plant'
    @Common.QuickInfo : 'Receiving plant/issuing plant'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=UMWRK'
    ReceivingPlant : String(4) not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Receiving stor. loc.'
    @Common.Heading : 'Rec.'
    @Common.QuickInfo : 'Receiving/issuing storage location'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=UMLGO'
    ReceivingStorageLocation : String(4) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Storage Bin'
    @Common.Heading : 'Bin'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
    ReceivingStorageBin : String(18) not null 
  ) returns HANDLINGUNIT_0001.HandlingUnitMoveResult_Type not null;
  action CreateSituation(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Measures.Unit : UnitOfMeasureSAPCode
    @Common.IsUpperCase : true
    @Common.Label : 'Sensor Value'
    SensorMeasuredQuantity : Decimal(15, 3) not null,
    @Common.FieldControl : #Mandatory
    @Measures.Unit : UnitOfMeasureSAPCode
    @Common.IsUpperCase : true
    @Common.Label : 'Sensor Value'
    SensorThresholdQuantity : Decimal(15, 3) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Sensor Unit'
    @Common.QuickInfo : 'Unit of sensor value'
    UnitOfMeasureSAPCode : String(3) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'ISO Code'
    @Common.Heading : 'ISO'
    @Common.QuickInfo : 'ISO Code for Unit of Measurement'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
    UnitOfMeasureISOCode : String(3) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Longitude'
    @Common.Heading : 'Geocoordinates: Longitude'
    @Common.QuickInfo : 'EPM: Longitude'
    Longitude : Decimal(15, 12) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Latitude'
    @Common.Heading : 'Geocoordinates: Latiude'
    @Common.QuickInfo : 'EPM: Latitude'
    Latitude : Decimal(15, 12) not null 
  );
  action ReverseHandlingUnitLoading(
    _it : $self not null
  );
  action RepackHandlingUnitHeader(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Handling Unit'
    @Common.QuickInfo : 'External Handling Unit Identification'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
    ParentHandlingUnitNumber : String(20) not null,
    @Common.IsUpperCase : true
    @Common.Label : 'Work Center'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WORKSTATION'
    EWMWorkCenter : String(4) not null 
  );
  action PostGoodsReceipt(
    _it : $self not null
  );
  action PackDiscreteMfgAutomatically(
    _it : many $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Order'
    @Common.QuickInfo : 'Order Number'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=AUFNR'
    ProductionOrder : String(12) not null,
    @Measures.Unit : UnitOfMeasure
    @Common.IsUpperCase : true
    @Common.Label : 'Packed Quantity'
    @Common.QuickInfo : 'Base Quantity Packed in the Handling Unit Item'
    Quantity : Decimal(15, 3) not null ,
    @Common.Label : 'Handling unit UoM'
    @Common.Heading : 'UoM'
    @Common.QuickInfo : 'Base Unit of Measure of the Quantity to be Packed (VEMNG)'
    UnitOfMeasure : String(3) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Storage Location'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LGORT_D'
    StorageLocation : String(4) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Batch'
    @Common.QuickInfo : 'Batch Number'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=CHARG_D'
    Batch : String(10) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Packing object'
    @Common.Heading : 'Pack.obj.'
    @Common.QuickInfo : 'Identification number of packing object'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PL_POBJID'
    PackingInstructionNumber : String(20) not null 
  ) returns many HANDLINGUNIT_0001.HandlingUnit not null;
  action LoadHandlingUnit(
    _it : $self not null
  );
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Handling Unit Alternative Identification'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_HandlingUnit' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ '_HandlingUnit/LastChangeDateTime' ]
entity HANDLINGUNIT_0001.HandlingUnitAlternativeID {
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key Warehouse : String(4) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Identification Type'
  @Common.Heading : 'IDTpe'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_HUIDART'
  key EWMHndlgUnitAltvIDType : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Alternative HU ID'
  @Common.Heading : 'Alternative Handling Unit Identification'
  @Common.QuickInfo : 'Alternative Handling Unit Identification'
  EWMHndlgUnitAltvID : String(40) not null;
  SAP__Messages : many HANDLINGUNIT_0001.SAP__Message not null;
  _HandlingUnit : Association to one HANDLINGUNIT_0001.HandlingUnit {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Handling Unit Item'
@Common.Messages : SAP__Messages
@Capabilities.NavigationRestrictions.RestrictedProperties : [
  {
    NavigationProperty: _HandlingUnitItemSerialNumber,
    InsertRestrictions: { Insertable: true }
  }
]
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_HandlingUnit', '_HandlingUnitItemSerialNumber' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ '_HandlingUnit/LastChangeDateTime' ]
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [ { Property: HandlingUnitQuantity, AllowedExpressions: 'MultiValue' } ]
entity HANDLINGUNIT_0001.HandlingUnitItem {
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key Warehouse : String(4) not null;
  @Core.Computed : true
  @Common.Label : 'GUID Stock'
  @Common.QuickInfo : 'GUID Stock Item'
  key StockItemUUID : UUID not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'HU item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Handling Unit Item'
  HandlingUnitItem : String(6) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Item type'
  @Common.Heading : 'I'
  @Common.QuickInfo : 'Type of Handling-unit Item Content'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VELIN'
  HandlingUnitTypeOfContent : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  HandlingUnitNestedExternalID : String(20) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Delivery'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VBELN_VL'
  HandlingUnitReferenceDocument : String(10) not null;
  HandlingUnitRefDocumentItem : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Material'
  @Common.QuickInfo : 'Material Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=MATNR'
  Material : String(18) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Batch'
  @Common.QuickInfo : 'Batch Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=CHARG_D'
  Batch : String(10) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Plant'
  @Common.Heading : 'Plnt'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=WERKS_D'
  Plant : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Location'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=LGORT_D'
  StorageLocation : String(4) not null;
  @Measures.Unit : HandlingUnitQuantityUnit
  @Common.Label : 'Packed Quantity'
  @Common.QuickInfo : 'Base Quantity Packed in the Handling Unit Item'
  HandlingUnitQuantity : Decimal(15, 3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Handling unit UoM'
  @Common.Heading : 'UoM'
  @Common.QuickInfo : 'Base Unit of Measure of the Quantity to be Packed (VEMNG)'
  HandlingUnitQuantityUnit : String(3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Unit of measure'
  @Common.Heading : 'UoM'
  @Common.QuickInfo : 'Alternative unit of measure for stock unit of measure'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VV_ALTME'
  HandlingUnitAltUnitOfMeasure : String(3) not null;
  @Core.Computed : true
  @Common.Label : 'No. aux.packg. matls'
  @Common.Heading : 'No.AuxPckM'
  @Common.QuickInfo : 'Number of Auxiliary Packaging Materials in the HU Item'
  HandlingUnitNrOfAuxPackgMat : Integer not null;
  @Core.Computed : true
  @Common.Label : 'No.serial numbers'
  @Common.Heading : 'NoSNo.'
  @Common.QuickInfo : 'Number of serial numbers'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ANZSN'
  HandlingUnitNumberOfSerialNumb : Integer not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Serial No. Profile'
  @Common.Heading : 'Profl.'
  @Common.QuickInfo : 'Serial Number Profile'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=SERAIL'
  SerialNumberProfile : String(4) not null;
  SAP__Messages : many HANDLINGUNIT_0001.SAP__Message not null;
  _HandlingUnit : Association to one HANDLINGUNIT_0001.HandlingUnit {  };
  @Common.Composition : true
  _HandlingUnitItemSerialNumber : Composition of many HANDLINGUNIT_0001.HandlingUnitSerialNumber {  };
} actions {
  action RepackHandlingUnitItem(
    _it : $self not null,
    @Common.FieldControl : #Mandatory
    @Common.IsUpperCase : true
    @Common.Label : 'Handling Unit'
    @Common.QuickInfo : 'External Handling Unit Identification'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
    ParentHandlingUnitNumber : String(20) not null,
    @Measures.Unit : HandlingUnitQuantityUnit
    @Common.IsUpperCase : true
    @Common.Label : 'Packed Quantity'
    @Common.QuickInfo : 'Base Quantity Packed in the Handling Unit Item'
    HandlingUnitQuantity : Decimal(15, 3) not null ,
    @Common.Label : 'Handling unit UoM'
    @Common.Heading : 'UoM'
    @Common.QuickInfo : 'Base Unit of Measure of the Quantity to be Packed (VEMNG)'
    HandlingUnitQuantityUnit : String(3) not null ,
    @Common.Label : 'Internal SAP Code'
    @Common.QuickInfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
    UnitOfMeasureSAPCode : String(3) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'ISO Code'
    @Common.Heading : 'ISO'
    @Common.QuickInfo : 'ISO Code for Unit of Measurement'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
    UnitOfMeasureISOCode : String(3) not null ,
    @Common.IsUpperCase : true
    @Common.Label : 'Work Center'
    @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_WORKSTATION'
    EWMWorkCenter : String(4) not null ,
    _SerialNumber : many HANDLINGUNIT_0001.D_HNDLGUNITITMREPACKSRLNMBRP not null
  ) returns HANDLINGUNIT_0001.HandlingUnitRepackItemResult_Type not null;
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Handling Unit Reference Document'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_HandlingUnit' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity HANDLINGUNIT_0001.HandlingUnitReferenceDocument {
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key Warehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Computed : true
  key HandlingUnitReferenceDocument : String(20) not null;
  _HandlingUnit : Association to one HANDLINGUNIT_0001.HandlingUnit {  };
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Serial Number of Handling Unit Item'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_HandlingUnit', '_HandlingUnitItem' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Core.OptimisticConcurrency : [ '_HandlingUnit/LastChangeDateTime' ]
entity HANDLINGUNIT_0001.HandlingUnitSerialNumber {
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'HU item'
  @Common.Heading : 'Item'
  @Common.QuickInfo : 'Handling Unit Item'
  key HandlingUnitItem : String(6) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Handling Unit'
  @Common.QuickInfo : 'External Handling Unit Identification'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EXIDV'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key Warehouse : String(4) not null;
  @Core.Computed : true
  @Common.Label : 'GUID Stock'
  @Common.QuickInfo : 'GUID Stock Item'
  key StockItemUUID : UUID not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Serial Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=GERNR'
  key SerialNumber : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Equipment'
  @Common.QuickInfo : 'Equipment Number'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=EQUNR'
  Equipment : String(18) not null;
  _HandlingUnit : Association to one HANDLINGUNIT_0001.HandlingUnit {  };
  _HandlingUnitItem : Association to one HANDLINGUNIT_0001.HandlingUnitItem {  };
};

