/* checksum : 748915df2633d329d7b0b8e8c4c00222 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service API_BATCH_SRV {};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Batches'
entity API_BATCH_SRV.Batch {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key BatchIdentifyingPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.label : 'Batch Deletion Flag'
  @sap.quickinfo : 'Deletion Flag for All Data in a Batch'
  BatchIsMarkedForDeletion : Boolean;
  @sap.label : 'Batch Restricted'
  @sap.quickinfo : 'Batch in Restricted-Use Stock'
  MatlBatchIsInRstrcdUseStock : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Supplier'
  @sap.quickinfo : 'Supplier''s Account Number'
  Supplier : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Supplier Batch'
  @sap.quickinfo : 'Supplier Batch Number'
  BatchBySupplier : String(15);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Cntry/Reg of Origin'
  @sap.quickinfo : 'Country/Region of Origin of Material (Non-Preferential Ori.)'
  CountryOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Region of Origin'
  @sap.quickinfo : 'Region of Origin of Material (Non-Preferential Origin)'
  RegionOfOrigin : String(3);
  @sap.display.format : 'Date'
  @sap.label : 'Available from'
  @sap.quickinfo : 'Availability date'
  MatlBatchAvailabilityDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'SLED/BBD'
  @sap.quickinfo : 'Shelf Life Expiration or Best-Before Date'
  ShelfLifeExpirationDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date of Manufacture'
  ManufactureDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 1'
  FreeDefinedDate1 : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 2'
  FreeDefinedDate2 : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 3'
  FreeDefinedDate3 : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 4'
  FreeDefinedDate4 : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 5'
  FreeDefinedDate5 : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date for Free Use 6'
  FreeDefinedDate6 : Date;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Created On'
  @sap.quickinfo : 'Created On Timestamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDateTime : Timestamp;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Last Change Timestamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDateTime : Timestamp;
  @sap.label : 'Batch ID'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  BatchExtWhseMgmtInternalId : UUID;
  to_BatchCharc : Composition of many API_BATCH_SRV.BatchCharc {  };
  to_BatchClass : Composition of API_BATCH_SRV.BatchClass {  };
  to_BatchPlant : Composition of many API_BATCH_SRV.BatchPlant {  };
  to_BatchText : Composition of many API_BATCH_SRV.BatchText {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Batch Characteristics'
entity API_BATCH_SRV.BatchCharc {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key BatchIdentifyingPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Characteristic Internal ID'
  @sap.updatable : 'false'
  key CharcInternalID : String(10) not null;
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Last Change Timestamp'
  LastChangeDateTime : Timestamp;
  to_Batch : Association to API_BATCH_SRV.Batch {  };
  to_BatchCharcValue : Composition of many API_BATCH_SRV.BatchCharcValue {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Batch Characteristics Valuation'
entity API_BATCH_SRV.BatchCharcValue {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key BatchIdentifyingPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Characteristic Internal ID'
  @sap.updatable : 'false'
  key CharcInternalID : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Counter'
  @sap.quickinfo : 'Characteristic value counter'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key CharcValuePositionNumber : String(3) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Code'
  @sap.quickinfo : 'Code for value dependency'
  CharcValueDependency : String(1);
  @sap.label : 'Characteristic Value'
  CharcValue : String(70);
  @sap.label : 'Value from'
  @sap.quickinfo : 'Internal floating point from'
  CharcFromNumericValue : Double;
  @sap.label : 'Internal UoM'
  @sap.quickinfo : 'Unit of Measurement'
  @sap.semantics : 'unit-of-measure'
  CharcFromNumericValueUnit : String(3);
  @sap.label : 'Value to'
  @sap.quickinfo : 'Internal floating point value to'
  CharcToNumericValue : Double;
  @sap.label : 'Internal UoM'
  @sap.quickinfo : 'Unit of Measurement'
  @sap.semantics : 'unit-of-measure'
  CharcToNumericValueUnit : String(3);
  @sap.label : 'LowrBndry Nmrc'
  @sap.quickinfo : 'Lower Boundary for Numeric Field'
  CharcFromDecimalValue : Decimal(31, 14);
  @sap.label : 'UprBndry Nmrc'
  @sap.quickinfo : 'Upper Boundary for Numeric Field'
  CharcToDecimalValue : Decimal(31, 14);
  @sap.unit : 'Currency'
  @sap.variable.scale : 'true'
  @sap.label : 'LowrBndry Crcy'
  @sap.quickinfo : 'Lower Boundary for Currency Field'
  CharcFromAmount : Decimal(23, 3);
  @sap.unit : 'Currency'
  @sap.variable.scale : 'true'
  @sap.label : 'UprBndry Crcy'
  @sap.quickinfo : 'Upper Boundary for Currency Field'
  CharcToAmount : Decimal(23, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Currency'
  @sap.quickinfo : 'Currency Key'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.display.format : 'Date'
  @sap.label : 'LowrBndry Date'
  @sap.quickinfo : 'Lower Boundary for Date-Interval'
  CharcFromDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'UprBndry Date'
  @sap.quickinfo : 'Upper Boundary for Date-Interval'
  CharcToDate : Date;
  @sap.label : 'LowrBndry Time'
  @sap.quickinfo : 'Lower Boundary for Time-Interval'
  CharcFromTime : Time;
  @sap.label : 'UprBndry Time'
  @sap.quickinfo : 'Upper Boundary for Time-Interval'
  CharcToTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Author'
  @sap.quickinfo : 'Classification: Author'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CharacteristicAuthor : String(1);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Last Change Timestamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDateTime : Timestamp;
  to_BatchCharc : Association to API_BATCH_SRV.BatchCharc {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.updatable : 'false'
@sap.content.version : '1'
@sap.label : 'Batch Class Assignments'
entity API_BATCH_SRV.BatchClass {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key BatchIdentifyingPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Internal class no.'
  @sap.quickinfo : 'Internal Class Number'
  ClassInternalID : String(10);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Last Change Timestamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDateTime : Timestamp;
  to_Batch : Association to API_BATCH_SRV.Batch {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Plant-specific Batch Information'
entity API_BATCH_SRV.BatchPlant {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  BatchIdentifyingPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Valuation Type'
  InventoryValuationType : String(10);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Last Change Timestamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDateTime : Timestamp;
  to_Batch : Association to API_BATCH_SRV.Batch {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.content.version : '1'
@sap.label : 'Batch Texts'
entity API_BATCH_SRV.BatchText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.updatable : 'false'
  key Material : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  @sap.updatable : 'false'
  key BatchIdentifyingPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.label : 'Language Key'
  @sap.updatable : 'false'
  key Language : String(2) not null;
  @sap.label : 'Batch Description'
  BatchDescription : String(40);
  to_Batch : Association to API_BATCH_SRV.Batch {  };
};

