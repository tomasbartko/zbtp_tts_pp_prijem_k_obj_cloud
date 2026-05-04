/* checksum : 71d4fc8e1f39c0263303178d421377e4 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_PACK_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_PACK_CDS_0001.P_Scbo_User {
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
@sap.label : 'Evidencia PACKov'
entity YY1_REZ_PACK_CDS_0001.YY1_REZ_PACK {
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
  @sap.label : 'ÄÃ­slo VZ, ktorej patrÃ­ PACK'
  ManufacturingOrder : String(12);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoradovÃ© ÄÃ­slo PACKu v rÃ¡mci danej vÃ½robnej zÃ¡kazky (ID)'
  PackID : String(10);
  @sap.label : 'PACK FinÃ¡lnej VZ'
  PackFinalPO : Boolean;
  @sap.label : 'Ä½avÃ½ / PravÃ½'
  RollSIde : Boolean;
  @sap.label : 'PC rezacieho pracoviska'
  CuttingStation : String(20);
  @sap.label : 'ÄÃ­slo palety'
  HandlingUnit : String(10);
  @sap.label : 'HmotnosÅ¥ PACKu'
  PackWeight : Decimal(13, 3);
  @sap.label : 'MernÃ¡ jednotka PACKu'
  PackMeins : String(3);
  @sap.label : 'Å Ã­rka kotÃºÄika'
  RollWidth : Decimal(13, 3);
  @sap.label : 'Jednotka Å¡Ã­rky kotÃºÄika'
  RollWidthUnit : String(20);
  @sap.label : 'Kapacita PACKu'
  PackCapacity : Decimal(5, 0);
  @sap.label : 'PoÄet kotÃºÄov'
  RollCount : Decimal(5, 0);
  @sap.label : 'PoÅ¾adovanÃ¡ DÄºÅ¾ka nÃ¡vinu'
  ReqRollWidth : Decimal(13, 3);
  @sap.label : 'Jedn. dÄºÅ¾ka nÃ¡vinu'
  ReqRollWidthUnit : String(3);
  @sap.label : 'Vytvorilo Rezacie Pracovisko'
  Machine : String(20);
  @sap.display.format : 'Date'
  @sap.label : 'PrvÃ½ KotÃºÄ DÃ¡tum'
  FirstReelPackDate : Date;
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_PACK_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_PACK_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_PACK_CDS_0001.YY1_REZ_PACKSap_upsert(
  @sap.label : 'Text s dÄºÅ¾kou 12'
  ManufacturingOrder : String(12),
  @sap.label : 'NumerickÃ¡ dÄºÅ¾ka 10'
  PackID : String(10),
  @sap.label : 'PRAVDA'
  PackFinalPO : Boolean,
  @sap.label : 'PRAVDA'
  RollSIde : Boolean,
  @sap.label : 'Text s dÄºÅ¾kou 20'
  CuttingStation : String(20),
  @sap.label : 'Text s dÄºÅ¾kou 10'
  HandlingUnit : String(10),
  @sap.label : 'HmotnosÅ¥ PACKu'
  PackWeight : Decimal(13, 3),
  @sap.label : 'Text s dÄºÅ¾kou 3'
  PackMeins : String(3),
  @sap.label : 'Å Ã­rka kotÃºÄika'
  RollWidth : Decimal(13, 3),
  @sap.label : 'Text s dÄºÅ¾kou 20'
  RollWidthUnit : String(20),
  @sap.label : 'Kapacita PACKu'
  PackCapacity : Decimal(5, 0),
  @sap.label : 'PoÄet kotÃºÄov'
  RollCount : Decimal(5, 0),
  @sap.label : 'PoÅ¾adovanÃ¡ DÄºÅ¾ka nÃ¡vinu'
  ReqRollWidth : Decimal(13, 3),
  @sap.label : 'Text s dÄºÅ¾kou 3'
  ReqRollWidthUnit : String(3),
  @sap.label : 'Text s dÄºÅ¾kou 20'
  Machine : String(20),
  @sap.label : 'PrvÃ½ KotÃºÄ DÃ¡tum'
  @sap.display.format : 'Date'
  FirstReelPackDate : Date
) returns YY1_REZ_PACK_CDS_0001.YY1_REZ_PACK;

