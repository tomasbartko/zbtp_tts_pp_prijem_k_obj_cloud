/* checksum : ce76e5877dbb263634e8107309e91188 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_STROJ_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_STROJ_CDS_0001.P_Scbo_User {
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
@sap.label : 'Stroj'
entity YY1_REZ_STROJ_CDS_0001.YY1_REZ_STROJ {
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
  @sap.label : 'Stroj - oznaÄenie stroja, na ktorom sa vykonÃ¡va rezanie'
  ENGID : String(10);
  @sap.label : 'Description'
  SAP_Description : String(80);
  @sap.label : 'Druh rezacieho dokladu'
  RZTYP : String(1);
  @sap.label : 'VÃ½stupnÃ© zariadenie pre tlaÄ PACK etikiet'
  PRINT_PACK : String(4);
  @sap.label : 'VÃ½stupnÃ© zariadenie pre tlaÄ kotÃºÄovej etikety - zelenÃ¡'
  PRINT_ROLL_GREEN : String(4);
  @sap.label : 'VÃ½stupnÃ© zariadenie pre tlaÄ kotÃºÄovej etikety - ÄervenÃ¡'
  PRINT_ROLL_RED : String(4);
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_STROJ_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_STROJ_CDS_0001.P_Scbo_User {  };
};

@cds.external : true
action YY1_REZ_STROJ_CDS_0001.YY1_REZ_STROJSap_upsert(
  @sap.label : 'Text of length 10'
  ENGID : String(10),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80),
  @sap.label : 'Text of length 1'
  RZTYP : String(1),
  @sap.label : 'Text of length 4'
  PRINT_PACK : String(4),
  @sap.label : 'Text of length 4'
  PRINT_ROLL_GREEN : String(4),
  @sap.label : 'Text of length 4'
  PRINT_ROLL_RED : String(4)
) returns YY1_REZ_STROJ_CDS_0001.YY1_REZ_STROJ;

