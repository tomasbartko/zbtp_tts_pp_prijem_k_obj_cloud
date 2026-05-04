/* checksum : 2832a7ba9d898ea50e5fae69c3bb201b */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_PALETY_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_PALETY_CDS_0001.P_Scbo_User {
  @sap.display.format : 'UpperCase'
  @sap.label : 'User'
  @sap.quickinfo : 'User Name in User Master Record'
  key name : String(12) not null;
  @sap.label : 'Description'
  @sap.quickinfo : 'Description of the Technical User Account'
  description : String(80);
};

@cds.external : true
@cds.persistence.skip : true
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Paleta vytvorenÃ¡ rezacou aplikÃ¡ciou'
entity YY1_REZ_PALETY_CDS_0001.YY1_REZ_PALETY {
  @sap.label : 'UUID'
  @sap.quickinfo : '16 Byte UUID in 16 Bytes (Raw Format)'
  key SAP_UUID : UUID not null;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Created On'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.text : 'SAP_CreatedByUser_Text'
  @sap.label : 'Created By'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedByUser : String(12);
  @sap.label : 'Description'
  @sap.quickinfo : 'Description of the Technical User Account'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedByUser_Text : String(80);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Changed On'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.text : 'SAP_LastChangedByUser_Text'
  @sap.label : 'Last Changed By'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser : String(12);
  @sap.label : 'Description'
  @sap.quickinfo : 'Description of the Technical User Account'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser_Text : String(80);
  @sap.label : 'ÄÃ­slo zÃ¡kazky'
  ManufacturingOrder : String(12);
  @sap.label : 'ÄÃ­slo materiÃ¡lu'
  Material : String(18);
  @sap.label : 'ManipulaÄnÃ¡ jednotka'
  @sap.quickinfo : 'ÄÃ­slo Å¡arÅ¾e'
  HandlingUnitExternalID : String(20);
  @sap.label : 'Kapacita palety'
  Capacity : Decimal(3, 0);
  @sap.label : 'AktuÃ¡lny poÄet kotÃºÄikov na palete'
  RollCount : Decimal(3, 0);
  @sap.label : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  Unit : String(3);
  @sap.label : 'Nazov PC rezacieho pracoviska'
  CuttingWorkstation : String(20);
  @sap.label : 'ZÃ¡kazka odberateÄ¾a'
  SalesOrder : String(10);
  @sap.label : 'PoloÅ¾ka zÃ¡kazky odberateÄ¾a'
  SalesOrderItem : String(6);
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_PALETY_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_PALETY_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_PALETY_CDS_0001.YY1_REZ_PALETYSap_upsert(
  @sap.label : 'Text of length 12'
  ManufacturingOrder : String(12),
  @sap.label : 'Text of length 18'
  Material : String(18),
  @sap.label : 'Text of length 20'
  HandlingUnitExternalID : String(20),
  @sap.label : 'Kapacita palety'
  Capacity : Decimal(3, 0),
  @sap.label : 'AktuÃ¡lny poÄet kotÃºÄikov na palete'
  RollCount : Decimal(3, 0),
  @sap.label : 'Text of length 3'
  Unit : String(3),
  @sap.label : 'Text of length 20'
  CuttingWorkstation : String(20),
  @sap.label : 'Text of length 10'
  SalesOrder : String(10),
  @sap.label : 'Text of length 6'
  SalesOrderItem : String(6)
) returns YY1_REZ_PALETY_CDS_0001.YY1_REZ_PALETY;

