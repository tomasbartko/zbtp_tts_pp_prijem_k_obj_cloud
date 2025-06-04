/* checksum : 1fa913228ee61e014018087ab9a7eaa6 */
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
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Language'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_Language {
  @sap.text : 'Language_Text'
  @sap.label : 'Language Key'
  key Language : String(2) not null;
  @sap.label : 'Name'
  @sap.quickinfo : 'Name of Language'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  Language_Text : String(16);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Language Code'
  @sap.quickinfo : '2-Character SAP Language Code'
  LanguageISOCode : String(2);
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Unit of Measure'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {
  @sap.text : 'UnitOfMeasure_Text'
  @sap.label : 'Unit of Measure'
  @sap.semantics : 'unit-of-measure'
  key UnitOfMeasure : String(3) not null;
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  UnitOfMeasure_Text : String(30);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  UnitOfMeasureSAPCode : String(3);
  @sap.display.format : 'UpperCase'
  @sap.text : 'to_ISOCode/UnitOfMeasureISOCode_Text'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  @sap.value.list : 'standard'
  UnitOfMeasureISOCode : String(3);
  @sap.label : 'Primary code'
  @sap.quickinfo : 'Selection field for conversion from ISO code to int. code'
  IsPrimaryUnitForISOCode : Boolean;
  @sap.label : 'Decimal Rounding'
  @sap.quickinfo : 'No. of decimal places for rounding'
  UnitOfMeasureNumberOfDecimals : Integer;
  @sap.label : 'Commercial Unit'
  @sap.quickinfo : 'Commercial Measurement Unit ID'
  UnitOfMeasureIsCommercial : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.text : 'to_Dimension/UnitOfMeasureDimension_Text'
  @sap.label : 'Dimension'
  @sap.value.list : 'standard'
  UnitOfMeasureDimension : String(6);
  @sap.label : 'Numerator'
  @sap.quickinfo : 'Numerator for conversion to SI unit'
  SIUnitCnvrsnRateNumerator : Integer;
  @sap.label : 'Denominator'
  @sap.quickinfo : 'Denominator for conversion into SI unit'
  SIUnitCnvrsnRateDenominator : Integer;
  @sap.label : 'Exponent'
  @sap.quickinfo : 'base ten exponent for conversion to SI unit'
  SIUnitCnvrsnRateExponent : Integer;
  @sap.label : 'Additive constant'
  @sap.quickinfo : 'Additive constant for conversion to SI unit'
  SIUnitCnvrsnAdditiveValue : Decimal(9, 6);
  @sap.label : 'Exp. 10 Floating Pt'
  @sap.quickinfo : 'Exponent of 10 for Floating Point Format'
  UnitOfMeasureDspExponent : Integer;
  @sap.label : 'Decimal Places'
  @sap.quickinfo : 'Number of Decimal Places for Number Display'
  UnitOfMeasureDspNmbrOfDcmls : Integer;
  @sap.unit : 'UnitOfMeasureTemperatureUnit'
  @sap.label : 'Temperature'
  UnitOfMeasureTemperature : Double;
  @sap.label : 'Temperature unit'
  @sap.quickinfo : 'Temperature Unit'
  @sap.semantics : 'unit-of-measure'
  UnitOfMeasureTemperatureUnit : String(3);
  @sap.unit : 'UnitOfMeasurePressureUnit'
  @sap.label : 'Pressure Value'
  UnitOfMeasurePressure : Double;
  @sap.label : 'Unit of Pressure'
  @sap.semantics : 'unit-of-measure'
  UnitOfMeasurePressureUnit : String(3);
  to_Dimension : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureDimension {  };
  to_ISOCode : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureISOCode {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Unit of Measure Dimension'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureDimension {
  @sap.display.format : 'UpperCase'
  @sap.text : 'UnitOfMeasureDimension_Text'
  @sap.label : 'Dimension'
  key UnitOfMeasureDimension : String(6) not null;
  @sap.label : 'Dimension Text'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  UnitOfMeasureDimension_Text : String(20);
  @sap.label : 'Length'
  @sap.quickinfo : 'Length Exponent'
  LengthExponent : Integer;
  @sap.label : 'Mass'
  @sap.quickinfo : 'Mass exponent'
  MassExponent : Integer;
  @sap.label : 'Time'
  @sap.quickinfo : 'Current exponent'
  TimeExponent : Integer;
  @sap.label : 'elec. current'
  @sap.quickinfo : 'Electric current exponent'
  ElectricCurrentExponent : Integer;
  @sap.label : 'Temperature'
  @sap.quickinfo : 'Temperature exponent'
  TemperatureExponent : Integer;
  @sap.label : 'Mole quantity'
  @sap.quickinfo : 'Mole quantity exponent'
  MoleQuantityExponent : Integer;
  @sap.label : 'Luminous intensity'
  @sap.quickinfo : 'Luminosity exponent'
  LuminosityExponent : Integer;
  @sap.label : 'SI Unit'
  @sap.semantics : 'unit-of-measure'
  UnitOFMeasureSiUnit : String(3);
  @sap.label : 'Temperature-Depend.'
  @sap.quickinfo : 'Indicator: Dimension has Unit with Temperature Specification'
  HasUnitsWithTemperatureSpec : Boolean;
  @sap.label : 'Pressure-Dependent'
  @sap.quickinfo : 'Indicator: Dimension has Units with Pressure Specification'
  HasUnitsWithPressureSpec : Boolean;
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Unit of Measure ISO Code'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureISOCode {
  @sap.display.format : 'UpperCase'
  @sap.text : 'UnitOfMeasureISOCode_Text'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  key UnitOfMeasureISOCode : String(3) not null;
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code Text'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  UnitOfMeasureISOCode_Text : String(25);
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Unit of Measure Text'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureText {
  @sap.text : 'to_Language/Language_Text'
  @sap.label : 'Language Key'
  @sap.value.list : 'standard'
  key Language : String(2) not null;
  @sap.text : 'to_UnitOfMeasure/UnitOfMeasure_Text'
  @sap.label : 'Internal UoM'
  @sap.quickinfo : 'Unit of Measurement'
  @sap.value.list : 'standard'
  @sap.semantics : 'unit-of-measure'
  key UnitOfMeasure : String(3) not null;
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  UnitOfMeasureLongName : String(30);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 10 Characters)'
  UnitOfMeasureName : String(10);
  @sap.label : 'Technical'
  @sap.quickinfo : 'External Unit of Measurement in Technical Format (6-Char.)'
  UnitOfMeasureTechnicalName : String(6);
  @sap.label : 'Commercial'
  @sap.quickinfo : 'External Unit of Measurement in Commercial Format (3-Char.)'
  UnitOfMeasure_E : String(3);
  @sap.label : 'Commercial'
  @sap.quickinfo : 'External Unit of Measurement in Commercial Format (3-Char.)'
  UnitOfMeasureCommercialName : String(3);
  to_Language : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_Language {  };
  to_UnitOfMeasure : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {  };
};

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
  @sap.text : 'REZID_Text'
  @sap.label : 'IdentifikÃ¡tor rezania'
  @sap.value.list : 'standard'
  REZID : String(10);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  REZID_Text : String(80);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo ramena kotÃºÄika'
  CISRAM : String(2);
  @sap.label : 'ÄÃ­slo vÃ½robnej zÃ¡kazky'
  CISZAK : String(12);
  @sap.label : 'ÄÃ­slo materiÃ¡lu pre finÃ¡lny vÃ½robok'
  MATFI : String(18);
  @sap.label : 'OperÃ¡cia s kotÃºÄom'
  KOPER : String(1);
  @sap.text : 'KODCHYBY_Text'
  @sap.label : 'KÃ³d chyby'
  @sap.value.list : 'standard'
  KODCHYBY : String(4);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  KODCHYBY_Text : String(80);
  @sap.label : 'Sample kotÃºÄik'
  SAMKOT : String(1);
  @sap.label : 'PrÃ­znak - pre kotÃºÄik vytvoriÅ¥ kontrolnÃº dÃ¡vku'
  CRILT : String(1);
  @sap.unit : 'HMOTNOST_U'
  @sap.label : 'HmotnosÅ¥'
  HMOTNOST_V : Decimal(15, 3);
  @sap.text : 'HMOTNOST_U_Text'
  @sap.label : 'HmotnosÅ¥'
  @sap.quickinfo : 'Unit of Measure'
  @sap.value.list : 'standard'
  @sap.semantics : 'unit-of-measure'
  HMOTNOST_U : String(3);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  HMOTNOST_U_Text : String(30);
  @sap.unit : 'DLZKAN_U'
  @sap.label : 'DÄºÅ¾ka nÃ¡vinu'
  DLZKAN_V : Decimal(15, 3);
  @sap.text : 'DLZKAN_U_Text'
  @sap.label : 'DÄºÅ¾ka nÃ¡vinu'
  @sap.quickinfo : 'Unit of Measure'
  @sap.value.list : 'standard'
  @sap.semantics : 'unit-of-measure'
  DLZKAN_U : String(3);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  DLZKAN_U_Text : String(30);
  @sap.unit : 'SIRKOT_U'
  @sap.label : 'Å Ã­rka kotÃºÄika'
  SIRKOT_V : Decimal(15, 3);
  @sap.text : 'SIRKOT_U_Text'
  @sap.label : 'Å Ã­rka kotÃºÄika'
  @sap.quickinfo : 'Unit of Measure'
  @sap.value.list : 'standard'
  @sap.semantics : 'unit-of-measure'
  SIRKOT_U : String(3);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  SIRKOT_U_Text : String(30);
  @sap.unit : 'HMHRUBKA_U'
  @sap.label : 'HmotnostnÃ¡ hrÃºbka'
  HMHRUBKA_V : Decimal(15, 3);
  @sap.text : 'HMHRUBKA_U_Text'
  @sap.label : 'HmotnostnÃ¡ hrÃºbka'
  @sap.quickinfo : 'Unit of Measure'
  @sap.value.list : 'standard'
  @sap.semantics : 'unit-of-measure'
  HMHRUBKA_U : String(3);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 30 Characters)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  HMHRUBKA_U_Text : String(30);
  @sap.label : 'ÄÃ­slo VZ, ktorej patrÃ­ PACK'
  VZPCK : String(12);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoradovÃ© ÄÃ­slo PACKu v rÃ¡mci danej vÃ½robnej zÃ¡kazky (ID)'
  PCKID : String(6);
  @sap.label : 'ÄÃ­slo palety'
  CISPAL : String(10);
  @sap.label : 'Sarza odrezaneho kotuca'
  CHAFI : String(10);
  to_DLZKAN : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {  };
  to_HMHRUBKA : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {  };
  to_HMOTNOST : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {  };
  to_KODCHYBY : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBY {  };
  to_REZID : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_REZANIE {  };
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.P_Scbo_User {  };
  to_SIRKOT : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasure {  };
  to__DLZKAN : Association to many YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureText {  };
  to__HMHRUBKA : Association to many YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureText {  };
  to__HMOTNOST : Association to many YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureText {  };
  to__KODCHYBY : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_VH_REZ_KOD_CHYBY {  };
  to__REZID : Association to YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_VH_REZ_REZANIE {  };
  to__SIRKOT : Association to many YY1_REZ_KOTUCE_REZANIA_CDS_0001.I_UnitOfMeasureText {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Rezanie'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_REZANIE {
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
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'Rezanie'
entity YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_VH_REZ_REZANIE {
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
action YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBYSap_upsert(
  @sap.label : 'Text of length 4'
  KODCHYBY : String(4),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80)
) returns YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOD_CHYBY;

@cds.external : true
action YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOTUCE_REZANIASap_upsert(
  @sap.label : 'Text of length 10'
  REZID : String(10),
  @sap.label : 'Numeric length 2'
  CISRAM : String(2),
  @sap.label : 'Text of length 12'
  CISZAK : String(12),
  @sap.label : 'Text of length 18'
  MATFI : String(18),
  @sap.label : 'Text of length 1'
  KOPER : String(1),
  @sap.label : 'Text of length 4'
  KODCHYBY : String(4),
  @sap.label : 'Text of length 1'
  SAMKOT : String(1),
  @sap.label : 'Text of length 1'
  CRILT : String(1),
  @sap.label : 'HmotnosÅ¥'
  HMOTNOST_V : Decimal(15, 3),
  @sap.label : 'Unit of Measure'
  HMOTNOST_U : String(3),
  @sap.label : 'DÄºÅ¾ka nÃ¡vinu'
  DLZKAN_V : Decimal(15, 3),
  @sap.label : 'Unit of Measure'
  DLZKAN_U : String(3),
  @sap.label : 'Å Ã­rka kotÃºÄika'
  SIRKOT_V : Decimal(15, 3),
  @sap.label : 'Unit of Measure'
  SIRKOT_U : String(3),
  @sap.label : 'HmotnostnÃ¡ hrÃºbka'
  HMHRUBKA_V : Decimal(15, 3),
  @sap.label : 'Unit of Measure'
  HMHRUBKA_U : String(3),
  @sap.label : 'Text of length 12'
  VZPCK : String(12),
  @sap.label : 'Numeric length 6'
  PCKID : String(6),
  @sap.label : 'Text of length 10'
  CISPAL : String(10),
  @sap.label : 'Text of length 10'
  CHAFI : String(10)
) returns YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_KOTUCE_REZANIA;

@cds.external : true
action YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_REZANIESap_upsert(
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
) returns YY1_REZ_KOTUCE_REZANIA_CDS_0001.YY1_REZ_REZANIE;

