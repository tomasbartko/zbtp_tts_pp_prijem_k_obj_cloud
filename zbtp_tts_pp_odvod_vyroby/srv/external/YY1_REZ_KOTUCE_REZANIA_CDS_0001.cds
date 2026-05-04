/* checksum : 58d2b6645cb2402b76157e474ce778fd */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_KOTUCE_REZANIA_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.P_Scbo_User {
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
@sap.label : 'KÃ³d chyby'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBY {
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
  @sap.label : 'KÃ³d chyby'
  KODCHYBY : String(4);
  @sap.label : 'Description'
  SAP_Description : String(80);
};

@cds.external : true
@cds.persistence.skip : true
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'KotÃºÄe rezania'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOTUCE_REZANIA {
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
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo ramena kotÃºÄika'
  ArmNumber : String(2);
  @sap.label : 'ÄÃ­slo vÃ½robnej zÃ¡kazky'
  ManufacturingOrder : String(12);
  @sap.label : 'ÄÃ­slo materiÃ¡lu pre finÃ¡lny vÃ½robok'
  FinalMaterial : String(18);
  @sap.label : 'OperÃ¡cia s kotÃºÄom'
  OperationCode : String(1);
  @sap.text : 'ErrorCode_Text'
  @sap.label : 'KÃ³d chyby'
  @sap.value.list : 'standard'
  ErrorCode : String(4);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ErrorCode_Text : String(80);
  @sap.label : 'Sample kotÃºÄik'
  Sample : Boolean;
  @sap.label : 'PrÃ­znak - pre kotÃºÄik vytvoriÅ¥ kontrolnÃº dÃ¡vku'
  CreateControlBatch : Boolean;
  @sap.label : 'ID kontrolonej dÃ¡vky'
  ControlBatchID : String(12);
  @sap.label : 'HmotnosÅ¥'
  ConfirmationYieldQuantity : Decimal(13, 3);
  @sap.label : 'Jednotka ku hmotnosti'
  QuantityUnit : String(3);
  @sap.label : 'DÄºÅ¾ka nÃ¡vinu'
  RollLength : Decimal(13, 3);
  @sap.label : 'Jednotka dÄºÅ¾ky nÃ¡vinu'
  RollLengthUnit : String(3);
  @sap.label : 'Å Ã­rka kotÃºÄika'
  RollWidth : Decimal(13, 3);
  @sap.label : 'Jednotka Å¡Ã­rky kotÃºÄika'
  RollWidthUnit : String(3);
  @sap.label : 'HmotnostnÃ¡ hrÃºbka'
  MassThickness : Decimal(13, 3);
  @sap.label : 'Jednotka hmotnostnej hrÃºbky'
  @sap.quickinfo : 'Jednotka hmotnsnej hrÃºbky'
  MassThicknessUnit : String(3);
  @sap.label : 'Miesto prietrhu 1'
  Rupture1 : String(13);
  @sap.label : 'Miesto prietrhu 2'
  Rupture2 : String(13);
  @sap.label : 'Jednotky miesta prietrhu'
  RuptureUnit : String(3);
  @sap.label : 'Balanc'
  Balanc : String(1);
  @sap.label : 'PozmÃ¡ka'
  Note : String(50);
  @sap.label : 'ÄÃ­slo palety'
  HandlingUnit : String(10);
  @sap.label : 'TvrdosÅ¥ valca MAX'
  RollHardnessMax : Decimal(13, 3);
  @sap.label : 'TvrdosÅ¥ valca MIn'
  RollHardnessMin : Decimal(13, 3);
  @sap.label : 'TvrdosÅ¥ valca X'
  RollHardnessX : Decimal(13, 3);
  @sap.label : 'TvrdosÅ¥ valca DELTA'
  RollHardnessDelta : Decimal(13, 3);
  @sap.label : 'Jednotky pre tvrdosÅ¥ valca'
  RollHardnessMaxUnit : String(3);
  @sap.label : 'KotÃºÄ Ä½avÃ½ / PravÃ½'
  RollSide : String(1);
  @sap.label : 'Polotovar'
  SemiProduct : Boolean;
  @sap.label : 'PÃ¡rovÃ½ kotÃºÄ'
  PairRoll : String(2);
  @sap.label : 'VÃ½r. ZÃ¡k. PACKu'
  @sap.quickinfo : 'ÄÃ­slo VZ, ktorej patrÃ­ PACK'
  ManufacturingOrderPack : String(12);
  @sap.label : 'PoradovÃ© ÄÃ­slo PACKu v rÃ¡mci danej vÃ½robnej zÃ¡kazky (ID)'
  PackID : Decimal(6, 0);
  @sap.label : 'Polotovar Å arÅ¾a'
  SemiProductCharg : String(10);
  @sap.label : 'HmotnosÅ¥ Odpadu'
  WasteWeight : Decimal(13, 3);
  @sap.label : 'Å½ltÃ¡ etiketa'
  YellowLabel : Boolean;
  @sap.label : 'Delta Thickness'
  DeltaThickness : Decimal(13, 3);
  @sap.label : 'MikrometrickÃ¡ hrÃºbka'
  MicrometricThickness : Decimal(13, 3);
  @sap.label : 'JadrovÃ¡ hmotnosÅ¥'
  CoreWeight : Decimal(13, 3);
  @sap.label : 'Rezanie StornovanÃ©'
  IsCuttingCancelled : Boolean;
  @sap.label : 'Storno Doklad'
  IsCuttingCancellationDoc : Boolean;
  @sap.label : 'Stav Rezania'
  @sap.quickinfo : 'Stav spracovania daneho rezania v standarde'
  CutState : String(1);
  @sap.label : 'Sarza odrezaneho kotuca'
  FinalBatch : String(10);
  @sap.label : 'Mater.doklad'
  MaterialDocumentNumber : String(10);
  @sap.label : 'Rok mater.dokladu'
  @sap.quickinfo : 'Stav Rezania'
  MaterialDocumentYear : String(4);
  @sap.label : 'Äis spÃ¤t.hlÃ¡senia operÃ¡cie'
  ConfirmationGroup : String(10);
  @sap.label : 'ÄÃ­taÄ spÃ¤tnÃ©ho hlÃ¡senia'
  ConfirmationCount : String(8);
  @sap.label : 'ZhodiÅ¥ v akt. rezanÃ­'
  DropDuringCurrentCut : Boolean;
  @sap.label : 'ÄÃ­slo Presunu'
  @sap.quickinfo : 'VstupnÃ½ Å¡arÅ¾a'
  MoveID : String(10);
  @sap.label : 'Mater.doklad'
  WMMaterialDocument : String(10);
  @sap.label : 'Rok mater.dokladu'
  @sap.quickinfo : 'Vstupny material'
  WMMaterialDocumentYear : String(4);
  @sap.label : 'ÄÃ­slo skladovÃ©ho prÃ­kazu'
  @sap.quickinfo : 'Text of length 10'
  StockOrderID : String(10);
  to_ErrorCode : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBY {  };
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.P_Scbo_User {  };
  to__ErrorCode : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_VH_REZ_KOD_CHYBY {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'KÃ³d chyby'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_VH_REZ_KOD_CHYBY {
  @sap.text : 'SAP_Description'
  @sap.label : 'KÃ³d chyby'
  key KODCHYBY : String(4) not null;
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
action YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBYSap_upsert(
  @sap.label : 'Text of length 4'
  KODCHYBY : String(4),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80)
) returns YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBY;

@cds.external : true
action YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOTUCE_REZANIASap_upsert(
  @sap.label : 'Numeric length 10'
  CutID : String(10),
  @sap.label : 'Numeric length 2'
  ArmNumber : String(2),
  @sap.label : 'Text of length 12'
  ManufacturingOrder : String(12),
  @sap.label : 'Text of length 18'
  FinalMaterial : String(18),
  @sap.label : 'Text of length 1'
  OperationCode : String(1),
  @sap.label : 'Text of length 4'
  ErrorCode : String(4),
  @sap.label : 'TRUE'
  Sample : Boolean,
  @sap.label : 'TRUE'
  CreateControlBatch : Boolean,
  @sap.label : 'Text of length 12'
  ControlBatchID : String(12),
  @sap.label : 'HmotnosÅ¥'
  ConfirmationYieldQuantity : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  QuantityUnit : String(3),
  @sap.label : 'DÄºÅ¾ka nÃ¡vinu'
  RollLength : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  RollLengthUnit : String(3),
  @sap.label : 'Å Ã­rka kotÃºÄika'
  RollWidth : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  RollWidthUnit : String(3),
  @sap.label : 'HmotnostnÃ¡ hrÃºbka'
  MassThickness : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  MassThicknessUnit : String(3),
  @sap.label : 'Text of length 13'
  Rupture1 : String(13),
  @sap.label : 'Text of length 13'
  Rupture2 : String(13),
  @sap.label : 'Text of length 3'
  RuptureUnit : String(3),
  @sap.label : 'Text of length 1'
  Balanc : String(1),
  @sap.label : 'Text of length 50'
  Note : String(50),
  @sap.label : 'Text of length 10'
  HandlingUnit : String(10),
  @sap.label : 'TvrdosÅ¥ valca MAX'
  RollHardnessMax : Decimal(13, 3),
  @sap.label : 'TvrdosÅ¥ valca MIn'
  RollHardnessMin : Decimal(13, 3),
  @sap.label : 'TvrdosÅ¥ valca X'
  RollHardnessX : Decimal(13, 3),
  @sap.label : 'TvrdosÅ¥ valca DELTA'
  RollHardnessDelta : Decimal(13, 3),
  @sap.label : 'Text of length 3'
  RollHardnessMaxUnit : String(3),
  @sap.label : 'Text of length 1'
  RollSide : String(1),
  @sap.label : 'TRUE'
  SemiProduct : Boolean,
  @sap.label : 'Text of length 2'
  PairRoll : String(2),
  @sap.label : 'Text of length 12'
  ManufacturingOrderPack : String(12),
  @sap.label : 'PoradovÃ© ÄÃ­slo PACKu v rÃ¡mci danej vÃ½robnej zÃ¡kazky (ID)'
  PackID : Decimal(6, 0),
  @sap.label : 'Text of length 10'
  SemiProductCharg : String(10),
  @sap.label : 'HmotnosÅ¥ Odpadu'
  WasteWeight : Decimal(13, 3),
  @sap.label : 'TRUE'
  YellowLabel : Boolean,
  @sap.label : 'Delta Thickness'
  DeltaThickness : Decimal(13, 3),
  @sap.label : 'MikrometrickÃ¡ hrÃºbka'
  MicrometricThickness : Decimal(13, 3),
  @sap.label : 'JadrovÃ¡ hmotnosÅ¥'
  CoreWeight : Decimal(13, 3),
  @sap.label : 'TRUE'
  IsCuttingCancelled : Boolean,
  @sap.label : 'TRUE'
  IsCuttingCancellationDoc : Boolean,
  @sap.label : 'Text of length 1'
  CutState : String(1),
  @sap.label : 'Text of length 10'
  FinalBatch : String(10),
  @sap.label : 'Text of length 10'
  MaterialDocumentNumber : String(10),
  @sap.label : 'Text of length 4'
  MaterialDocumentYear : String(4),
  @sap.label : 'Text of length 10'
  ConfirmationGroup : String(10),
  @sap.label : 'Text of length 8'
  ConfirmationCount : String(8),
  @sap.label : 'TRUE'
  DropDuringCurrentCut : Boolean,
  @sap.label : 'Text of length 10'
  MoveID : String(10),
  @sap.label : 'Text of length 10'
  WMMaterialDocument : String(10),
  @sap.label : 'Text of length 4'
  WMMaterialDocumentYear : String(4),
  @sap.label : 'Text of length 10'
  StockOrderID : String(10)
) returns YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOTUCE_REZANIA;

