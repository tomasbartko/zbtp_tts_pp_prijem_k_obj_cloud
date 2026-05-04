/* checksum : 1841561ed8f2cf1a5965c426d288aa4f */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_PACK_KOTUCE_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_PACK_KOTUCE_CDS_0001.P_Scbo_User {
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
@sap.label : 'REZ_PACK_KOTUCE'
entity YY1_REZ_PACK_KOTUCE_CDS_0001.YY1_REZ_PACK_KOTUCE {
  @sap.label : 'UUID'
  @sap.quickinfo : '16 Byte UUID in 16 Bytes (Raw Format)'
  key SAP_UUID : UUID not null;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'VytvorenÃ© dÅa'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.text : 'SAP_CreatedByUser_Text'
  @sap.label : 'Vytvoril'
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
  @sap.label : 'Naposledy zmenenÃ© dÅa'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.text : 'SAP_LastChangedByUser_Text'
  @sap.label : 'Naposledy zmenil'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser : String(12);
  @sap.label : 'Popis'
  @sap.quickinfo : 'Popis technickÃ©ho konta uÅ¾Ã­vateÄ¾a'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser_Text : String(80);
  @sap.label : 'ÄÃ­slo materiÃ¡lu'
  Material : String(18);
  @sap.label : 'Å arÅ¾a KotÃºÄa'
  Batch : String(10);
  @sap.label : 'VÃ½r. ZÃ¡k. PACKu'
  ManufacturingOrder : String(12);
  @sap.label : 'Pack ID'
  PackID : String(20);
  @sap.display.format : 'NonNegative'
  @sap.label : 'IdentifikÃ¡tor rezania'
  CutID : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo ramena'
  ArmNumber : String(2);
  @sap.label : 'KotÃºÄ Ä½avÃ½ / PravÃ½'
  RollSide : String(1);
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_PACK_KOTUCE_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_PACK_KOTUCE_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_PACK_KOTUCE_CDS_0001.YY1_REZ_PACK_KOTUCESap_upsert(
  @sap.label : 'Text s dÄºÅ¾kou 18'
  Material : String(18),
  @sap.label : 'Text s dÄºÅ¾kou 10'
  Batch : String(10),
  @sap.label : 'Text s dÄºÅ¾kou 12'
  ManufacturingOrder : String(12),
  @sap.label : 'Text s dÄºÅ¾kou 20'
  PackID : String(20),
  @sap.label : 'NumerickÃ¡ dÄºÅ¾ka 10'
  CutID : String(10),
  @sap.label : 'NumerickÃ¡ dÄºÅ¾ka 2'
  ArmNumber : String(2),
  @sap.label : 'Text s dÄºÅ¾kou 1'
  RollSide : String(1)
) returns YY1_REZ_PACK_KOTUCE_CDS_0001.YY1_REZ_PACK_KOTUCE;

