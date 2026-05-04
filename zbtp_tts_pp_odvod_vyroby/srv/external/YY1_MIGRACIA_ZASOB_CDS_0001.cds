/* checksum : 4c3dcc1caa29f2486edc7a20370b1192 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service YY1_MIGRACIA_ZASOB_CDS_0001 {
  @cds.external : true
  @cds.persistence.skip : true
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.deletable : 'false'
  @sap.addressable : 'false'
  @sap.content.version : '1'
  @sap.label : 'User'
  entity P_Scbo_User {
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
  @sap.label : 'Migracia zasob'
  entity YY1_MIGRACIA_ZASOB {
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
    @sap.label : 'Material'
    MATNR : String(18);
    @sap.label : 'Popis materiÃ¡lu'
    MAKTX : String(40);
    @sap.label : 'ZÃ¡vod'
    WERKS : String(4);
    @sap.label : 'Sklad'
    @sap.quickinfo : 'SKlad'
    LGORT : String(4);
    @sap.label : 'Å arÅ¾a'
    CHARG : String(10);
    @sap.label : 'Odbyt.doklad'
    VBELN : String(10);
    @sap.label : 'PoloÅ¾ka (SD)'
    POSNR : String(6);
    @sap.label : 'VoÄ¾ne pouÅ¾iteÄ¾nÃ©'
    LABST : Decimal(13, 3);
    @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
    MEINS : String(3);
    @sap.label : 'Celk.hodn.'
    SALK3 : Decimal(15, 2);
    @sap.label : 'ÄÃ­slo palety'
    CISPAL : String(10);
    @sap.label : 'PackID'
    PCKID : String(10);
    @sap.label : 'ÄÃ­slo skladu'
    LGNUM : String(10);
    @sap.label : 'Typ skladu'
    LGTYP : String(4);
    @sap.label : 'Skl.miesto'
    LGPLA : String(10);
    @sap.label : 'Å arÅ¾a dodÃ¡vateÄ¾a'
    LICHA : String(18);
    @sap.label : 'NovÃ¡ Å¡arÅ¾a'
    Batch : String(10);
    @sap.label : 'Riad. sklad EWM'
    @sap.quickinfo : 'EWMWarehouse'
    EWMWarehouse : String(4);
    @sap.label : 'Sklad novÃ½'
    @sap.quickinfo : 'StorageLocation'
    StorageLocation : String(4);
    @sap.label : 'Typ skladu novÃ½'
    @sap.quickinfo : 'StorageType'
    StorageType : String(4);
    @sap.label : 'Äislo bunky'
    @sap.quickinfo : 'EWMStorageBin'
    EWMStorageBin : String(18);
    @sap.label : 'PackID novÃ©'
    PackID_new : String(10);
    @sap.label : 'Äislo palety novÃ©'
    CISPAL_new : String(10);
    @sap.label : 'Stav'
    State : Decimal(2, 0);
    @sap.label : 'SprÃ¡va'
    Message : String(100);
    to_SAPSysAdminDataChangeUser : Association to P_Scbo_User {  };
    to_SAPSysAdminDataCreateUser : Association to P_Scbo_User {  };
  };
};

