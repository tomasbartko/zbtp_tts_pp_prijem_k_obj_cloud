/* checksum : 2b95998a9867a84d28d991b8e0ac654e */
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
@sap.label : 'Rezanie'
entity YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_REZANIE {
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
  @sap.label : 'IdentifikÃ¡tor rezania'
  REZID : String(10);
  @sap.label : 'Description'
  SAP_Description : String(80);
  @sap.label : 'Druh rezacieho dokladu'
  RZTYP : String(1);
  @sap.label : 'Stav spracovania daneho rezania v standarde'
  REZST : String(1);
  @sap.label : 'PrÃ­znak - rezanie bolo stornovanÃ©'
  CNSGN : String(1);
  @sap.label : 'PrÃ­znak - rezanie je storno dokladom'
  STSGN : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo stornovanÃ©ho rezania - uvÃ¡dza sa v storno dokladoch'
  CNREZ : String(10);
  @sap.label : 'ZÃ¡vod'
  WERKS : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Identifikator operatora'
  OPRID : String(3);
  @sap.label : 'ÄÃ­slo materiÃ¡lu zÃ¡kladnÃ©ho valca'
  MATVL : String(18);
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
  @sap.text : 'REZID_Text'
  @sap.label : 'IdentifikÃ¡tor rezania'
  @sap.value.list : 'standard'
  REZID : String(10);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  REZID_Text : String(80);
  @sap.label : 'ÄÃ­slo zÃ¡kazky'
  AUFNR : String(12);
  @sap.label : 'PrÃ­znak - rezanie bolo stornovanÃ©'
  CNSGN : String(1);
  @sap.label : 'PrÃ­znak - rezanie je storno dokladom'
  STSGN : String(1);
  @sap.label : 'Stav spracovania daneho rezania v standarde'
  REZST : String(1);
  @sap.label : 'ÄÃ­slo materiÃ¡lu'
  MATNR : String(18);
  @sap.label : 'Odpad, okraje rezy zadanÃ© ruÄne'
  ODPAD : Decimal(13, 3);
  @sap.label : 'MernÃ¡ jednotka pre mnoÅ¾stvo odpadu'
  ODPME : String(3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo spÃ¤t.hlÃ¡senia operÃ¡cie'
  CONF_NO : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­taÄ spÃ¤tnÃ©ho hlÃ¡senia'
  CONF_CNT : String(8);
  @sap.label : 'HmotnosÅ¥ nespracovateÄ¾nÃ©ho odpadu pri rezanÃ­ metaliz.kotÃºÄov'
  ODPNS : Decimal(13, 3);
  to_REZID : Association to YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_REZANIE {  };
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_ZAKAZKY_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_ZAKAZKY_CDS_0001.P_Scbo_User {  };
  to__REZID : Association to YY1_REZ_ZAKAZKY_CDS_0001.YY1_VH_REZ_REZANIE {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Rezanie'
entity YY1_REZ_ZAKAZKY_CDS_0001.YY1_VH_REZ_REZANIE {
  @sap.text : 'SAP_Description'
  @sap.label : 'IdentifikÃ¡tor rezania'
  key REZID : String(10) not null;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Created On'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Created By'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_CreatedByUser : String(12);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Changed On'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedDateTime : Timestamp;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Last Changed By'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SAP_LastChangedByUser : String(12);
  @sap.label : 'Description'
  SAP_Description : String(80);
  @sap.label : 'UUID'
  @sap.quickinfo : '16 Byte UUID in 16 Bytes (Raw Format)'
  sap_uuid : UUID;
};

@cds.external : true
action YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_REZANIESap_upsert(
  @sap.label : 'Text of length 10'
  REZID : String(10),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80),
  @sap.label : 'Text of length 1'
  RZTYP : String(1),
  @sap.label : 'Text of length 1'
  REZST : String(1),
  @sap.label : 'Text of length 1'
  CNSGN : String(1),
  @sap.label : 'Text of length 1'
  STSGN : String(1),
  @sap.label : 'Numeric length 10'
  CNREZ : String(10),
  @sap.label : 'Text of length 4'
  WERKS : String(4),
  @sap.label : 'Numeric length 3'
  OPRID : String(3),
  @sap.label : 'Text of length 18'
  MATVL : String(18)
) returns YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_REZANIE;

@cds.external : true
action YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_ZAKAZKYSap_upsert(
  @sap.label : 'Text of length 10'
  REZID : String(10),
  @sap.label : 'Text of length 12'
  AUFNR : String(12),
  @sap.label : 'Text of length 1'
  CNSGN : String(1),
  @sap.label : 'Text of length 1'
  STSGN : String(1),
  @sap.label : 'Text of length 1'
  REZST : String(1),
  @sap.label : 'Text of length 18'
  MATNR : String(18),
  @sap.label : 'Odpad, okraje rezy zadanÃ© ruÄne'
  ODPAD : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  ODPME : String(3),
  @sap.label : 'Numeric length 10'
  CONF_NO : String(10),
  @sap.label : 'Numeric length 8'
  CONF_CNT : String(8),
  @sap.label : 'HmotnosÅ¥ nespracovateÄ¾nÃ©ho odpadu pri rezanÃ­ metaliz.kotÃºÄov'
  ODPNS : Decimal(13, 3)
) returns YY1_REZ_ZAKAZKY_CDS_0001.YY1_REZ_ZAKAZKY;

