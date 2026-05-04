/* checksum : e49e44ae40fd55439eb18db82ec33828 */
@cds.external : true
type WAREHOUSERESOURCE_0001.SAP__Message {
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
service WAREHOUSERESOURCE_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Resource'
@Common.Messages : SAP__Messages
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.RequiredProperties : [ 'EWMWarehouse', 'EWMResource' ]
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WhseResourceGroupQueueSqnc' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSERESOURCE_0001.WarehouseResource {
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Immutable : true
  @Common.Label : 'Resource'
  @Common.QuickInfo : 'Resource (Means of Transportation or User)'
  key EWMResource : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'User'
  @Common.Heading : 'User Name'
  @Common.QuickInfo : 'User Name in User Master Record'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=XUBNAME'
  UserName : String(12) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Resource Group'
  EWMResourceGroup : String(4) not null;
  @Core.Immutable : true
  @Common.IsUpperCase : true
  @Common.Label : 'Resource Type'
  EWMResourceType : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Queue'
  @Common.Heading : 'Q'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_QUEUE'
  WarehouseOrderQueue : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Actual Queue'
  @Common.Heading : 'Act.Queue'
  @Common.QuickInfo : 'Actual Queue of Resource'
  EWMCurrentQueue : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Storage Type'
  @Common.Heading : 'Stor. Type'
  @Common.QuickInfo : 'Storage Type of Last Removal'
  EWMStorTypeOfLastWhseTaskConf : String(4) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Core.Computed : true
  @Common.Label : 'Short Time Stamp'
  @Common.Heading : 'Short Form of Time Stamp'
  @Common.QuickInfo : 'UTC Time Stamp in Short Form (YYYYMMDDhhmmss)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=TZNTSTMPS'
  EWMResourceLogonDateTime : DateTime;
  @Core.Computed : true
  @Common.Label : 'Truth Value'
  @Common.QuickInfo : 'Truth Value: True/False'
  EWMRsceIsLoggedOntoByCurUser : Boolean not null;
  SAP__Messages : many WAREHOUSERESOURCE_0001.SAP__Message not null;
  _WhseResourceGroupQueueSqnc : Association to many WAREHOUSERESOURCE_0001.WhseResourceGroupQueueSqnc {  };
} actions {
  action LogonToWarehouseResource(
    _it : $self not null
  ) returns WAREHOUSERESOURCE_0001.WarehouseResource not null;
  action LogoffFromWarehouseResource(
    _it : $self not null
  ) returns WAREHOUSERESOURCE_0001.WarehouseResource not null;
};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'Warehouse Resource Group Queue Sequence'
@Capabilities.NavigationRestrictions.RestrictedProperties : [
  {
    NavigationProperty: _WarehouseResource,
    InsertRestrictions: { Insertable: true }
  }
]
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.NonUpdatableNavigationProperties : [ '_WarehouseResource' ]
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
entity WAREHOUSERESOURCE_0001.WhseResourceGroupQueueSqnc {
  @Common.IsUpperCase : true
  @Common.Label : 'Warehouse Number'
  @Common.Heading : 'WhN'
  @Common.QuickInfo : 'Warehouse Number/Warehouse Complex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Resource Group'
  key EWMResourceGroup : String(4) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'Sequence Number'
  @Common.Heading : 'Seq. No.'
  key EWMResourceGroupQueueSqncNmbr : String(5) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Queue'
  @Common.Heading : 'Q'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_QUEUE'
  WarehouseOrderQueue : String(10) not null;
  _WarehouseResource : Association to many WAREHOUSERESOURCE_0001.WarehouseResource {  };
};

