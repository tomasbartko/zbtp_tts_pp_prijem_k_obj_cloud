/* checksum : 8e95ec19c1fcc3f0c38a2e6070b4b3c8 */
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
service WAREHOUSEAVAILABLESTOCK_0001 {};

@cds.external : true
@cds.persistence.skip : true
@Common.Label : 'DisponibilnÃ¡ zÃ¡soba'
@Capabilities.SearchRestrictions.Searchable : false
@Capabilities.InsertRestrictions.Insertable : false
@Capabilities.DeleteRestrictions.Deletable : false
@Capabilities.UpdateRestrictions.Updatable : false
@Capabilities.UpdateRestrictions.QueryOptions.SelectSupported : true
@Capabilities.FilterRestrictions.FilterExpressionRestrictions : [ { Property: AvailableEWMStockQty, AllowedExpressions: 'MultiValue' } ]
entity WAREHOUSEAVAILABLESTOCK_0001.WarehouseAvailableStock {
  @Common.SAPObjectNodeTypeReference : 'Warehouse'
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'ÄÃ­slo skladu'
  @Common.Heading : 'Ä.s'
  @Common.QuickInfo : 'ÄÃ­slo skladu/skladovÃ½ komplex'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGNUM'
  key EWMWarehouse : String(4) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Produkt'
  @Common.QuickInfo : 'ÄÃ­slo produktu'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PRODUCTNUMBER'
  key Product : String(18) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Å arÅ¾a'
  key Batch : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'VlastnÃ­k zÃ¡soby'
  key EWMStockOwner : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Opr.disp.'
  @Common.QuickInfo : 'OprÃ¡vnenÃ½ disponent'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_ENTITLED'
  key EntitledToDisposeParty : String(10) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Druh zÃ¡sob'
  @Common.Heading : 'Dr.'
  key EWMStockType : String(2) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'PouÅ¾itie'
  @Common.Heading : 'Pou'
  @Common.QuickInfo : 'PouÅ¾itie zÃ¡sob'
  key EWMStockUsage : String(1) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Druh'
  @Common.Heading : 'Dr.'
  @Common.QuickInfo : 'Druh zvlÃ¡Å¡tnej referenÄnej zÃ¡soby'
  key StockDocumentCategory : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Typ dokl.'
  @Common.Heading : 'Typ'
  @Common.QuickInfo : 'Typ dokladu pre referenciu dokl.a zÃ¡sobu vzÅ¥ah.sa na doklad'
  key EWMDocumentCategory : String(3) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Prvok Å PP'
  @Common.QuickInfo : 'Prvok Å¡truktÃºrovanÃ©ho plÃ¡nu podniku (prvok Å PP) spracovanÃ½'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_POSID_EDIT'
  key WBSElementExternalID : String(24) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'Odbyt.doklad'
  @Common.Heading : 'Doklad'
  @Common.QuickInfo : 'ÄÃ­slo odbyt.dokladu'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=VBELN'
  key SpecialStockIdfgSalesOrder : String(10) not null;
  @Core.Computed : true
  @Common.IsDigitSequence : true
  @Common.Label : 'Pol.zÃ¡k.odber./proj.'
  @Common.Heading : 'PoloÅ¾ka zÃ¡kazky odberateÄ¾a/projektu'
  @Common.QuickInfo : 'PoloÅ¾ka zakÃ¡zky odberateÄ¾a/projektu pre zÃ¡k.odb./zÃ¡s.proj.'
  key SpecialStockIdfgSalesOrderItem : String(6) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'ManipulaÄnÃ¡ jednotka'
  key HandlingUnitExternalID : String(20) not null;
  @Core.Computed : true
  @Common.IsUpperCase : true
  @Common.Label : 'SkladovÃ© miesto'
  @Common.Heading : 'SklM'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGPLA'
  key EWMStorageBin : String(18) not null;
  @Core.Computed : true
  @Common.Label : 'Zdroj'
  @Common.QuickInfo : 'Zdroj (dopravnÃ½ prostriedok alebo uÅ¾Ã­vateÄ¾)'
  key EWMResource : String(18) not null;
  @Common.IsDigitSequence : true
  @Common.Label : 'InternÃ© ID Å PP'
  @Common.Heading : 'PrvokÅ PP'
  @Common.QuickInfo : 'Prvok Å PP'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=PS_S4_PSPNR'
  WBSElementInternalID : String(8) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Typ skl.'
  @Common.Heading : 'Dr.'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLGTYP'
  EWMStorageType : String(4) not null;
  @Measures.Unit : EWMStockQuantityBaseUnit
  @Common.Label : 'Disponib.mnoÅ¾stvo'
  @Common.Heading : 'DisponibilnÃ© mnoÅ¾stvo'
  @Common.QuickInfo : 'DisponibilnÃ© mnoÅ¾stvo'
  AvailableEWMStockQty : Decimal(31, 14) not null;
  @Common.IsUnit : true
  @Common.Label : 'ZÃ¡kl.mernÃ¡ jednotka'
  @Common.Heading : 'ZMJ'
  EWMStockQuantityBaseUnit : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'KÃ³d ISO'
  @Common.Heading : 'ISO'
  @Common.QuickInfo : 'MernÃ¡ jednotka kÃ³du ISO'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
  EWMStockQtyBaseUnitISOCode : String(3) not null;
  @Common.IsUnit : true
  @Common.Label : 'Alt.mernÃ¡ jednotka'
  @Common.Heading : 'AMJ'
  @Common.QuickInfo : 'AlternatÃ­vna mernÃ¡ jednotka k sklad.jednotke'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FDE_AUNIT'
  StockKeepingAlternativeUoM : String(3) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'KÃ³d ISO'
  @Common.Heading : 'ISO'
  @Common.QuickInfo : 'MernÃ¡ jednotka kÃ³du ISO'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=ISOCD_UNIT'
  StockKeepingAltvUnitISOCode : String(3) not null;
  @odata.Precision : 0
  @odata.Type : 'Edm.DateTimeOffset'
  @Common.Label : 'DÃ¡tum PM'
  @Common.QuickInfo : 'DÃ¡tum a Äas prÃ­jmu materiÃ¡lu'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLVS_WDATU_NOCONV'
  GoodsReceiptUTCDateTime : DateTime;
  @Common.Label : 'DÃ¡tum expirÃ¡cie'
  @Common.Heading : 'Exsp./DMT'
  @Common.QuickInfo : 'DÃ¡tum expirÃ¡cie alebo dÃ¡tum minimÃ¡lnej trvanlivosti'
  ShelfLifeExpirationDate : Date;
  @Common.Label : 'InventÃºra aktÃ­vna'
  @Common.Heading : 'IA'
  @Common.QuickInfo : 'Znak blokovania: AktuÃ¡lna inventÃºra (systÃ©m)'
  @Common.DocumentationRef : 'urn:sap-com:documentation:key?=type=DE&id=%2FSCWM%2FLQUA_SKZSI'
  EWMStockIsBlockedForInventory : Boolean not null;
  @Common.Label : 'Å arÅ¾a nie je voÄ¾.'
  @Common.Heading : 'NV'
  @Common.QuickInfo : 'Å arÅ¾e v zÃ¡sobe s obmedzenÃ½m pouÅ¾itÃ­m'
  EWMBatchIsInRestrictedUseStock : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Å tÃ¡t/regiÃ³n pÃ´vodu'
  @Common.Heading : 'PÃ´vod'
  CountryOfOrigin : String(3) not null;
  @Common.Label : 'OtvSklÃl MaJ'
  @Common.QuickInfo : 'Znak: Manipul.jednotka je v pohybe (otvor.skl.Ãºloha MaJ)'
  EWMHUHasOpenWarehouseTask : Boolean not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Typ ID kontroly'
  @Common.Heading : 'TypIDKon.'
  WhseQualityInspectionType : String(1) not null;
  @Common.IsUpperCase : true
  @Common.Label : 'Kontrola kvality'
  @Common.Heading : 'Kontr.kval.'
  @Common.QuickInfo : 'KontrolovanÃ¡ dÃ¡vka alebo ÄÃ­slo kontrolnÃ©ho dokladu'
  QualityInspectionDocument : String(35) not null;
  @Common.Label : 'Nadr.uz.'
  @Common.Heading : 'GUID nadradenÃ©ho uzla'
  @Common.QuickInfo : 'GUID nadradenÃ©ho uzla'
  ParentHandlingUnitUUID : UUID;
  @Common.Label : 'GUID - zÃ¡soba'
  @Common.QuickInfo : 'PoloÅ¾ka zÃ¡soby GUID'
  StockItemUUID : UUID;
};

