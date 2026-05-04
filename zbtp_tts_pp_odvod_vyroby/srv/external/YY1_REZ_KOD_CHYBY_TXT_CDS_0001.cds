/* checksum : 7d6967c7879432278d2b90ee9583c903 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_REZ_KOD_CHYBY_TXT_CDS_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.addressable : 'false'
@sap.content.version : '1'
@sap.label : 'User'
entity YY1_REZ_KOD_CHYBY_TXT_CDS_0001.P_Scbo_User {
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
entity YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY {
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
@sap.label : 'KÃ³d chyby text'
entity YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY_TXT {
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
  @sap.text : 'KODCHYBY_Text'
  @sap.label : 'KÃ³d chyby'
  @sap.value.list : 'standard'
  KODCHYBY : String(4);
  @sap.label : 'Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  KODCHYBY_Text : String(80);
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  SPRAS : String(1);
  @sap.label : 'Kratky text'
  STEXT : String(40);
  to_KODCHYBY : Association to  YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY {  };
  to_SAPSysAdminDataChangeUser : Association to YY1_REZ_KOD_CHYBY_TXT_CDS_0001.P_Scbo_User {  };
  to_SAPSysAdminDataCreateUser : Association to YY1_REZ_KOD_CHYBY_TXT_CDS_0001.P_Scbo_User {  };
  to__KODCHYBY : Association to YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_VH_REZ_KOD_CHYBY {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.searchable : 'true'
@sap.content.version : '1'
@sap.label : 'KÃ³d chyby'
entity YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_VH_REZ_KOD_CHYBY {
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
action YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBYSap_upsert(
  @sap.label : 'Text of length 4'
  KODCHYBY : String(4),
  @sap.label : 'Text of length 80'
  SAP_Description : String(80)
) returns YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY;

@cds.external : true
action YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY_TXTSap_upsert(
  @sap.label : 'Text of length 4'
  KODCHYBY : String(4),
  @sap.label : 'Text of length 1'
  SPRAS : String(1),
  @sap.label : 'Text of length 40'
  STEXT : String(40)
) returns YY1_REZ_KOD_CHYBY_TXT_CDS_0001.YY1_REZ_KOD_CHYBY_TXT;

