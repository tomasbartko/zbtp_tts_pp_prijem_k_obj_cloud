/* checksum : 230693b44c6f1bef3c1aae86311dd5a2 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_LOCK_ODVOD_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_LOCK_ODVOD_CDS_0001.P_Scbo_User {
  @sap.display.format : 'UpperCase'
  @sap.label : 'UÅ¾Ã­vateÄ¾'
  @sap.quickinfo : 'Meno uÅ¾Ã­vateÄ¾a v kmeÅovom sÃºbore uÅ¾Ã­vateÄ¾ov'
  key name : String(12) not null;
  @sap.label : 'Popis'
  @sap.quickinfo : 'Popis technickÃ©ho konta uÅ¾Ã­vateÄ¾a'
  description : String(80);
};

@cds.external : true
@cds.persistence.skip : true
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'REZ_LOCK_ODVOD'
entity YY1_REZ_LOCK_ODVOD_CDS_0001.YY1_REZ_LOCK_ODVOD {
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
  @sap.label : 'Popis'
  @sap.quickinfo : 'Popis technickÃ©ho konta uÅ¾Ã­vateÄ¾a'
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
  @sap.label : 'Popis'
  @sap.quickinfo : 'Popis technickÃ©ho konta uÅ¾Ã­vateÄ¾a'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser_Text : String(80);
  @sap.label : 'OrderID'
  OrderID : String(12);
  @sap.label : 'EngID'
  EngID : String(20);
  @sap.label : 'Operator'
  Operator : String(40);
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_LOCK_ODVOD_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_LOCK_ODVOD_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_LOCK_ODVOD_CDS_0001.YY1_REZ_LOCK_ODVODSap_upsert(
  @sap.label : 'Text s dÄºÅ¾kou 12'
  OrderID : String(12),
  @sap.label : 'Text s dÄºÅ¾kou 20'
  EngID : String(20),
  @sap.label : 'Text s dÄºÅ¾kou 40'
  Operator : String(40)
) returns YY1_REZ_LOCK_ODVOD_CDS_0001.YY1_REZ_LOCK_ODVOD;

