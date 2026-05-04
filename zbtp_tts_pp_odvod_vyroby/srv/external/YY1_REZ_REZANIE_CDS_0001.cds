/* checksum : b713ccd61e7e47421dfbccc88ab9510f */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_REZANIE_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_REZANIE_CDS_0001.P_Scbo_User {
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
@sap.label : 'OperÃ¡tor'
entity YY1_REZ_REZANIE_CDS_0001.YY1_REZ_OPERATOR {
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
  @sap.label : 'Identifikator operatora'
  OPRID : String(3);
  @sap.label : 'Description'
  SAP_Description : String(80);
};

@cds.external : true
@cds.persistence.skip : true
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Rezanie'
entity YY1_REZ_REZANIE_CDS_0001.YY1_REZ_REZANIE {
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
  @sap.label : 'Description'
  SAP_Description : String(80);
  @sap.label : 'Druh rezacieho dokladu'
  CutType : String(1);
  @sap.label : 'Stav Rezania'
  @sap.quickinfo : 'Stav spracovania daneho rezania v standarde'
  CutState : String(1);
  @sap.label : 'Rezanie StornovanÃ©'
  @sap.quickinfo : 'PrÃ­znak - rezanie bolo stornovanÃ©'
  IsCuttingCancelled : Boolean;
  @sap.label : 'Storno Doklad'
  @sap.quickinfo : 'PrÃ­znak - rezanie je storno dokladom'
  IsCuttingCancellationDoc : Boolean;
  @sap.display.format : 'NonNegative'
  @sap.label : 'StornovanÃ© Rezanie'
  @sap.quickinfo : 'ÄÃ­slo stornovanÃ©ho rezania - uvÃ¡dza sa v storno dokladoch'
  StornoDocumentNumber : String(10);
  @sap.label : 'ZÃ¡vod'
  Plant : String(4);
  @sap.display.format : 'NonNegative'
  @sap.text : 'Operator_Text'
  @sap.label : 'Identifikator operatora'
  @sap.value.list : 'standard'
  Operator : String(3);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  Operator_Text : String(80);
  @sap.label : 'ÄÃ­slo materiÃ¡lu zÃ¡kladnÃ©ho valca'
  EntryMaterial : String(18);
  @sap.label : 'ÄÃ­slo Å¡arÅ¾e hlavnÃ©ho valca'
  EntryBatch : String(10);
  @sap.label : 'ÄÃ­slo zhodu valca z rezania'
  DropNumber : String(20);
  @sap.label : 'ÄÃ­slo zmeny'
  @sap.quickinfo : 'ÄÃ­slo tmeny'
  ShiftChange : String(4);
  @sap.label : 'Okruh pracovnÃ­kov'
  RangeWorkers : String(1);
  @sap.label : 'PC rezacieho pracoviska'
  @sap.quickinfo : 'PC rezacieho Pracoviska'
  CuttingStation : String(20);
  @sap.label : 'Odpad, okraje rezy zadanÃ© ruÄne'
  Waste : Decimal(13, 3);
  @sap.label : 'MernÃ¡ jednotka pre mn. odpadu'
  WasteUnit : String(3);
  @sap.label : 'Rezanie rÃ´znych dÄºÅ¾ok nÃ¡vinu'
  VarCutLengthIndic : Boolean;
  @sap.label : 'DÄ¾Å¾ka nÃ¡vinu'
  ReelLength : Decimal(13, 3);
  @sap.label : 'Jednotky pre dÄºÅ¾ku nÃ¡vinu'
  ReelLengthUnit : String(3);
  @sap.label : 'Rezanie bez uÄtovania vÃ½konov'
  IsCuttingWithoutLog : Boolean;
  @sap.label : 'Stroj'
  Machine : String(10);
  @sap.label : 'NespracovateÄ¾nÃ½ odpad'
  UnusableWasteWeight : Decimal(13, 3);
  @sap.label : 'Å Ã­rka Ä¾avÃ©ho okraja'
  LeftMarginWidth : Decimal(13, 3);
  to_Operator : Association to YY1_REZ_REZANIE_CDS_0001.YY1_REZ_OPERATOR {  };
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_REZANIE_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_REZANIE_CDS_0001.P_Scbo_User {  };
  to__Operator : Association to YY1_REZ_REZANIE_CDS_0001.YY1_VH_REZ_OPERATOR {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'OperÃ¡tor'
entity YY1_REZ_REZANIE_CDS_0001.YY1_VH_REZ_OPERATOR {
  @sap.display.format : 'NonNegative'
  @sap.text : 'SAP_Description'
  @sap.label : 'Identifikator operatora'
  key OPRID : String(3) not null;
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
action YY1_REZ_REZANIE_CDS_0001.YY1_REZ_OPERATORSap_upsert(
  @sap.label : 'Numeric length 3'
  OPRID : String(3),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80)
) returns YY1_REZ_REZANIE_CDS_0001.YY1_REZ_OPERATOR;

@cds.external : true
action YY1_REZ_REZANIE_CDS_0001.YY1_REZ_REZANIESap_upsert(
  @sap.label : 'Numeric length 10'
  CutID : String(10),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80),
  @sap.label : 'Text of length 1'
  CutType : String(1),
  @sap.label : 'Text of length 1'
  CutState : String(1),
  @sap.label : 'TRUE'
  IsCuttingCancelled : Boolean,
  @sap.label : 'TRUE'
  IsCuttingCancellationDoc : Boolean,
  @sap.label : 'Numeric length 10'
  StornoDocumentNumber : String(10),
  @sap.label : 'Text of length 4'
  Plant : String(4),
  @sap.label : 'Numeric length 3'
  Operator : String(3),
  @sap.label : 'Text of length 18'
  EntryMaterial : String(18),
  @sap.label : 'Text of length 10'
  EntryBatch : String(10),
  @sap.label : 'Text of length 20'
  DropNumber : String(20),
  @sap.label : 'Text of length 4'
  ShiftChange : String(4),
  @sap.label : 'Text of length 1'
  RangeWorkers : String(1),
  @sap.label : 'Text of length 20'
  CuttingStation : String(20),
  @sap.label : 'Odpad, okraje rezy zadanÃ© ruÄne'
  Waste : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  WasteUnit : String(3),
  @sap.label : 'TRUE'
  VarCutLengthIndic : Boolean,
  @sap.label : 'DÄ¾Å¾ka nÃ¡vinu'
  ReelLength : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  ReelLengthUnit : String(3),
  @sap.label : 'TRUE'
  IsCuttingWithoutLog : Boolean,
  @sap.label : 'Text of length 10'
  Machine : String(10),
  @sap.label : 'NespracovateÄ¾nÃ½ odpad'
  UnusableWasteWeight : Decimal(13, 3),
  @sap.label : 'Å Ã­rka Ä¾avÃ©ho okraja'
  LeftMarginWidth : Decimal(13, 3)
) returns YY1_REZ_REZANIE_CDS_0001.YY1_REZ_REZANIE;

