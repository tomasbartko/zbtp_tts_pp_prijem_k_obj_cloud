/* checksum : e74c8d4f0914541f7717b91b340b2226 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_ZAKAZKY_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_ZAKAZKY_CDS_0001.P_Scbo_User {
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
@sap.label : 'Rezanie zÃ¡kazka'
entity YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_ZAKAZKY {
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
  @sap.display.format : 'NonNegative'
  @sap.label : 'IdentifikÃ¡tor rezania'
  CutID : String(10);
  @sap.label : 'ÄÃ­slo zÃ¡kazky'
  ManufacturingOrder : String(12);
  @sap.label : 'Rezanie StornovanÃ©'
  @sap.quickinfo : 'PrÃ­znak - rezanie bolo stornovanÃ©'
  IsCuttingCancelled : Boolean;
  @sap.label : 'Storno Doklad'
  @sap.quickinfo : 'PrÃ­znak - rezanie je storno dokladom'
  IsCuttingCancellationDoc : Boolean;
  @sap.label : 'Stav Rezania'
  @sap.quickinfo : 'Stav spracovania daneho rezania v standarde'
  CutState : String(1);
  @sap.label : 'ÄÃ­slo materiÃ¡lu'
  Material : String(18);
  @sap.label : 'HmotnosÅ¥ odpadu'
  @sap.quickinfo : 'Odpad, okraje rezy zadanÃ© ruÄne'
  Waste : Decimal(13, 3);
  @sap.label : 'MernÃ¡ jednotka pre mnoÅ¾stvo odpadu'
  WasteUnit : String(3);
  @sap.label : 'ÄÃ­slo spÃ¤t.hlÃ¡senia operÃ¡cie'
  ConfirmationGroup : String(10);
  @sap.label : 'ÄÃ­taÄ spÃ¤tnÃ©ho hlÃ¡senia'
  ConfirmationCount : String(8);
  @sap.label : 'NespracovateÄ¾nÃ½ odpad'
  @sap.quickinfo : 'HmotnosÅ¥ nespracovateÄ¾nÃ©ho odpadu pri rezanÃ­ metaliz.kotÃºÄov'
  UnusableWasteWeight : Decimal(13, 3);
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_ZAKAZKY_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_ZAKAZKY_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_ZAKAZKYSap_upsert(
  @sap.label : 'Numeric length 10'
  CutID : String(10),
  @sap.label : 'Text of length 12'
  ManufacturingOrder : String(12),
  @sap.label : 'Text of length 1'
  IsCuttingCancelled : Boolean,
  @sap.label : 'Text of length 1'
  IsCuttingCancellationDoc : Boolean,
  @sap.label : 'Text of length 1'
  CutState : String(1),
  @sap.label : 'Text of length 18'
  Material : String(18),
  @sap.label : 'HmotnosÅ¥ odpadu'
  Waste : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  WasteUnit : String(3),
  @sap.label : 'Text of length 10'
  ConfirmationGroup : String(10),
  @sap.label : 'Text of length 8'
  ConfirmationCount : String(8),
  @sap.label : 'NespracovateÄ¾nÃ½ odpad'
  UnusableWasteWeight : Decimal(13, 3)
) returns YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_ZAKAZKY;

