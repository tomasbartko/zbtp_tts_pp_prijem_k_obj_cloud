/* checksum : 3c97b6520c22cb8ca5f9a5b068048fb9 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service API_PROD_ORDER_CONFIRMATION_2_SRV {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Material Movements for Confirmation'
entity API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrdConfMatlDocItm {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Confirmation Group'
  @sap.quickinfo : 'Collective ID of Order Confirmations'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationGroup : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Order Confirmation'
  @sap.quickinfo : 'Identifier of Single Order Confirmation'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationCount : String(8) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material Document'
  @sap.quickinfo : 'Number of Material Document'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocument : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Material Document Item'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocumentItem : String(4) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Material Document Year'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocumentYear : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Order Type'
  @sap.quickinfo : 'Manufacturing Order Type'
  OrderType : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Manufacturing Order'
  @sap.quickinfo : 'Manufacturing Order ID'
  OrderID : String(12);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Order Item'
  OrderItem : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Order Category'
  @sap.quickinfo : 'Manufacturing Order Category'
  ManufacturingOrderCategory : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number for Order'
  Material : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  Plant : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Reservation'
  @sap.quickinfo : 'Number of Reservation/Dependent Requirements'
  Reservation : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Reservation Item'
  @sap.quickinfo : 'Item Number of Reservation / Dependent Requirements'
  ReservationItem : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Location'
  StorageLocation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Prodn Supply Area'
  @sap.quickinfo : 'Production Supply Area'
  ProductionSupplyArea : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  Batch : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Valuation Type'
  @sap.quickinfo : 'Inventory Valuation Type'
  InventoryValuationType : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Goods Movement Type'
  GoodsMovementType : String(3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Reason for Movement'
  GoodsMovementReasonCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Reference Document Type'
  @sap.quickinfo : 'Goods Movement Reference Document Type'
  GoodsMovementRefDocType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Inventory Usability'
  @sap.quickinfo : 'Inventory Usability Code'
  InventoryUsabilityCode : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Special Stock Type'
  @sap.quickinfo : 'Inventory Special Stock Type'
  InventorySpecialStockType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sales Order'
  SalesOrder : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Sales Order Item'
  SalesOrderItem : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'WBS Element'
  @sap.quickinfo : 'Work Breakdown Structure Element (WBS Element) Edited'
  WBSElementExternalID : String(24);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Supplier'
  @sap.quickinfo : 'Supplier''s Account Number'
  Supplier : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Customer'
  @sap.quickinfo : 'Account Number of Customer'
  Customer : String(10);
  @sap.label : 'Final-Issue Reservation'
  @sap.quickinfo : 'Final Issue for Reservation'
  ReservationIsFinallyIssued : Boolean;
  @sap.label : 'Delivery Completed'
  @sap.quickinfo : '&quot;Delivery Completed&quot; Indicator'
  IsCompletelyDelivered : Boolean;
  @sap.display.format : 'Date'
  @sap.label : 'SLED/BBD'
  @sap.quickinfo : 'Shelf Life Expiration or Best-Before Date'
  ShelfLifeExpirationDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Date of Manufacture'
  ManufactureDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Type'
  StorageType : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Bin'
  StorageBin : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Warehouse Number'
  @sap.quickinfo : 'Warehouse Number/Warehouse Complex'
  EWMWarehouse : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Bin'
  EWMStorageBin : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Handling Unit'
  @sap.quickinfo : 'External Handling Unit Identification'
  HandlingUnitExternalID : String(20);
  @sap.label : 'Text'
  @sap.quickinfo : 'Item Text'
  MaterialDocumentItemText : String(50);
  @sap.label : 'Unit of Entry'
  @sap.semantics : 'unit-of-measure'
  EntryUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  EntryUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  EntryUnitSAPCode : String(3);
  @sap.unit : 'EntryUnit'
  @sap.label : 'Quantity in Unit of Entry'
  QuantityInEntryUnit : Decimal(13, 3);
  to_ProdnOrderConfBatchCharc : Composition of many API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrderConfBatchCharc {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Batch Characteristics for Material Movements'
entity API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrderConfBatchCharc {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Confirmation Group'
  @sap.quickinfo : 'Collective ID of Order Confirmations'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationGroup : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Order Confirmation'
  @sap.quickinfo : 'Identifier of Single Order Confirmation'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationCount : String(8) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material Document'
  @sap.quickinfo : 'Number of Material Document'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocument : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Material Document Item'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocumentItem : String(4) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Material Document Year'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key MaterialDocumentYear : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch Plant'
  @sap.quickinfo : 'Plant of a Batch'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key Material : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Batch'
  @sap.quickinfo : 'Batch Number'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key Batch : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Characteristic Internal ID'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key CharcInternalID : String(10) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Characteristic Name'
  Characteristic : String(30);
  @sap.label : 'Characteristic Value'
  CharcValue : String(70);
};

@cds.external : true
@cds.persistence.skip : true
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Production Order Confirmation'
entity API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrdConf2 {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Confirmation Group'
  @sap.quickinfo : 'Collective ID of Order Confirmations'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationGroup : String(10) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Order Confirmation'
  @sap.quickinfo : 'Identifier of Single Order Confirmation'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key ConfirmationCount : String(8) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Manufacturing Order'
  @sap.quickinfo : 'Manufacturing Order ID'
  OrderID : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sequence'
  @sap.quickinfo : 'Manufacturing Order Sequence'
  Sequence : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Operation'
  @sap.quickinfo : 'Manufacturing Order Operation'
  OrderOperation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Suboperation'
  @sap.quickinfo : 'Manufacturing Order Suboperation'
  OrderSuboperation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Order Type'
  @sap.quickinfo : 'Manufacturing Order Type'
  OrderType : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Operation Internal ID'
  @sap.quickinfo : 'Internal Identifier of an Operation or Activity'
  OrderOperationInternalID : String(8);
  @sap.label : 'Confirmation Text'
  ConfirmationText : String(40);
  @sap.label : 'Language Key'
  Language : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number for Order'
  Material : String(40);
  @sap.unit : 'ProductionUnit'
  @sap.label : 'Total Quantity'
  @sap.quickinfo : 'Manufacturing Order Planned Total Quantity'
  OrderPlannedTotalQty : Decimal(13, 3);
  @sap.label : 'Production Unit'
  @sap.quickinfo : 'Production Unit of Measure'
  @sap.semantics : 'unit-of-measure'
  ProductionUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Final Confirmation Type'
  FinalConfirmationType : String(1);
  @sap.label : 'Final Confirmation'
  @sap.quickinfo : 'Activation of Final Confirmation'
  IsFinalConfirmation : Boolean;
  @sap.label : 'Clear Open Reservs.'
  @sap.quickinfo : 'Clear Open Reservations'
  OpenReservationsIsCleared : Boolean;
  @sap.label : 'Reversed'
  @sap.quickinfo : 'Indicator: Document was reversed'
  IsReversed : Boolean;
  @sap.label : 'Is a Cancellation'
  @sap.quickinfo : 'Confirmation record is a Cancellation'
  IsReversal : Boolean;
  @sap.label : 'No Goods Movement'
  @sap.quickinfo : 'Confirmation: No Goods Movement via API'
  APIConfHasNoGoodsMovements : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Record Type'
  @sap.quickinfo : 'Record Type for Confirmation'
  OrderConfirmationRecordType : String(3);
  @sap.display.format : 'Date'
  @sap.label : 'Entry Date'
  @sap.quickinfo : 'Entry Date of Confirmation'
  ConfirmationEntryDate : Date;
  @sap.label : 'Entry Time'
  @sap.quickinfo : 'Confirmation Entry Time'
  ConfirmationEntryTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Entered by User'
  @sap.quickinfo : 'User who Entered the Confirmation'
  EnteredByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'Last Change'
  @sap.quickinfo : 'Date of Last Change'
  LastChangeDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Changed By'
  @sap.quickinfo : 'Name of Person Who Changed Object'
  LastChangedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'Created on'
  @sap.quickinfo : 'External date of entry for confirmation'
  ConfirmationExternalEntryDate : Date;
  @sap.label : 'Time'
  @sap.quickinfo : 'External time of entry for confirmation'
  ConfirmationExternalEntryTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Created by'
  @sap.quickinfo : 'External creator of confirmation'
  EnteredByExternalUser : String(12);
  @sap.label : 'External Key'
  @sap.quickinfo : 'External Key for Confirmation (for example, from PDC System)'
  ExternalSystemConfirmation : UUID;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  Plant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Resource Object Type'
  @sap.quickinfo : 'Object Type of the Resource'
  WorkCenterTypeCode : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Work Center'
  WorkCenter : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Capacity Category'
  CapacityCategoryCode : String(3);
  @odata.Type : 'Edm.Byte'
  @sap.label : 'Split Number'
  @sap.quickinfo : 'Capacity Split Number'
  CapacityRequirementSplit : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Shift Grouping'
  @sap.quickinfo : 'Grouping for Shift Definitions and Shift Sequences'
  ShiftGrouping : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Shift Definition'
  ShiftDefinition : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Personnel'
  @sap.quickinfo : 'Personnel Number'
  Personnel : String(8);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Time Recording'
  @sap.quickinfo : 'Time Recording ID'
  TimeRecording : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Employee Wage Type'
  EmployeeWageType : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Employee Wage Group'
  EmployeeWageGroup : String(3);
  @sap.label : 'Break Time Unit'
  @sap.quickinfo : 'Unit for a Break Time'
  @sap.semantics : 'unit-of-measure'
  BreakDurationUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  BreakDurationUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  BreakDurationUnitSAPCode : String(3);
  @sap.unit : 'BusinessProcessEntryUnit'
  @sap.label : 'Confirmed Break Time'
  ConfirmedBreakDuration : Decimal(9, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Employee Suitability'
  EmployeeSuitability : String(2);
  @sap.label : 'Number of Employees'
  NumberOfEmployees : Decimal(5, 2);
  @sap.display.format : 'Date'
  @sap.label : 'Posting Date'
  PostingDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Execution Start Date'
  @sap.quickinfo : 'Confirmed Start Date of Execution'
  ConfirmedExecutionStartDate : Date;
  @sap.label : 'Confirmed Execution Start Time'
  @sap.quickinfo : 'Confirmed Start Time of Execution'
  ConfirmedExecutionStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Setup End Date'
  @sap.quickinfo : 'Confirmed End Date of Setup'
  ConfirmedSetupEndDate : Date;
  @sap.label : 'Confirmed Setup End Time'
  @sap.quickinfo : 'Confirmed End Time of Setup'
  ConfirmedSetupEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Processing Start Date'
  @sap.quickinfo : 'Confirmed Start Date of Processing'
  ConfirmedProcessingStartDate : Date;
  @sap.label : 'Confirmed Processing Start Time'
  @sap.quickinfo : 'Confirmed Start Time of Processing'
  ConfirmedProcessingStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Processing End Date'
  @sap.quickinfo : 'Confirmed End Date of Processing'
  ConfirmedProcessingEndDate : Date;
  @sap.label : 'Confirmed Processing End Time'
  @sap.quickinfo : 'Confirmed End Time of Processing'
  ConfirmedProcessingEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Teardown Start Date'
  @sap.quickinfo : 'Confirmed Start Date of Teardown'
  ConfirmedTeardownStartDate : Date;
  @sap.label : 'Confirmed Teardown Start Time'
  @sap.quickinfo : 'Confirmed Start Time of Teardown'
  ConfirmedTeardownStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Execution End Date'
  @sap.quickinfo : 'Confirmed End Date of Execution'
  ConfirmedExecutionEndDate : Date;
  @sap.label : 'Confirmed Execution End Time'
  @sap.quickinfo : 'Confirmed End Time of Execution'
  ConfirmedExecutionEndTime : Time;
  @sap.label : 'Confirmation Unit'
  @sap.quickinfo : 'Confirmation Unit of Measure'
  @sap.semantics : 'unit-of-measure'
  ConfirmationUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  ConfirmationUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  ConfirmationUnitSAPCode : String(3);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Yield Quantity'
  @sap.quickinfo : 'Yield to be Confirmed'
  ConfirmationYieldQuantity : Decimal(13, 3);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Scrap Quantity'
  @sap.quickinfo : 'Scrap to Be Confirmed'
  ConfirmationScrapQuantity : Decimal(13, 3);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Rework Quantity'
  @sap.quickinfo : 'Current Confirmation Rework Quantity'
  ConfirmationReworkQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Variance Reason'
  @sap.quickinfo : 'Reason for Variance'
  VarianceReasonCode : String(4);
  @sap.label : 'Confirmed Work Quantity Unit 1'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 1'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit1 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit1ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit1SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit1'
  @sap.label : 'Confirmed Work Quantity 1'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 1'
  OpConfirmedWorkQuantity1 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 1 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 1 is Expected'
  NoFurtherOpWorkQuantity1IsExpd : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 2'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 2'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit2 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit2ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit2SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit2'
  @sap.label : 'Confirmed Work Quantity 2'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 2'
  OpConfirmedWorkQuantity2 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 2 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 2 is Expected'
  NoFurtherOpWorkQuantity2IsExpd : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 3'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 3'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit3 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit3ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit3SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit3'
  @sap.label : 'Confirmed Work Quantity 3'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 3'
  OpConfirmedWorkQuantity3 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 3 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 3 is Expected'
  NoFurtherOpWorkQuantity3IsExpd : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 4'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 4'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit4 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit4ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit4SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit4'
  @sap.label : 'Confirmed Work Quantity 4'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 4'
  OpConfirmedWorkQuantity4 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 4 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 4 is Expected'
  NoFurtherOpWorkQuantity4IsExpd : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 5'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 5'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit5 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit5ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit5SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit5'
  @sap.label : 'Confirmed Work Quantity 5'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 5'
  OpConfirmedWorkQuantity5 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 5 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 5 is Expected'
  NoFurtherOpWorkQuantity5IsExpd : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 6'
  @sap.quickinfo : 'Unit of Measure for Confirmed Work Quantity 6'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit6 : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  WorkQuantityUnit6ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  WorkQuantityUnit6SAPCode : String(3);
  @sap.unit : 'OpWorkQuantityUnit6'
  @sap.label : 'Confirmed Work Quantity 6'
  @sap.quickinfo : 'Already Confirmed Work Quantity (Activity) 6'
  OpConfirmedWorkQuantity6 : Decimal(13, 3);
  @sap.label : 'No Remaining Work Quantity 6 Expected'
  @sap.quickinfo : 'Indicator: No Remaining Work Quantity 6 is Expected'
  NoFurtherOpWorkQuantity6IsExpd : Boolean;
  @sap.label : 'Process Unit'
  @sap.quickinfo : 'Unit of Measure for Business Process Quantity'
  @sap.semantics : 'unit-of-measure'
  BusinessProcessEntryUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  BusProcessEntrUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  BusProcessEntryUnitSAPCode : String(3);
  @sap.unit : 'BusinessProcessEntryUnit'
  @sap.label : 'Process Quantity'
  @sap.quickinfo : 'Current Quantity for Business Process'
  BusinessProcessConfirmedQty : Decimal(13, 3);
  @sap.label : 'No Remaining Act.'
  @sap.quickinfo : 'No Remaining Quantity Expected for Business Process'
  NoFurtherBusinessProcQtyIsExpd : Boolean;
  to_ProdnOrdConfMatlDocItm : Association to many API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrdConfMatlDocItm {  };
} actions {
  action CancelProdnOrdConf(
    @sap.label : 'Posting Date'
    @sap.display.format : 'Date'
    PostingDate : Date,
    @sap.label : 'Confirmation Text'
    ConfirmationText : String(40),
    @sap.label : 'External Key'
    ExternalSystemConfirmation : UUID
  ) returns API_PROD_ORDER_CONFIRMATION_2_SRV.ProdnOrdConf2;
};

@cds.external : true
type API_PROD_ORDER_CONFIRMATION_2_SRV.AProductionorderconf2 {
  @sap.label : 'No Goods Movement'
  APIConfHasNoGoodsMovements : Boolean;
  @sap.label : 'Break Time Unit'
  @sap.semantics : 'unit-of-measure'
  BreakDurationUnit : String(3);
  @sap.label : 'ISO Code'
  BreakDurationUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  BreakDurationUnitSAPCode : String(3);
  @sap.unit : 'BusinessProcessEntryUnit'
  @sap.label : 'Process Quantity'
  BusinessProcessConfirmedQty : Decimal(13, 3);
  @sap.label : 'Process Unit'
  @sap.semantics : 'unit-of-measure'
  BusinessProcessEntryUnit : String(3);
  @sap.label : 'ISO Code'
  BusProcessEntrUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  BusProcessEntryUnitSAPCode : String(3);
  @sap.label : 'Capacity Category'
  CapacityCategoryCode : String(3);
  @odata.Type : 'Edm.Byte'
  @sap.label : 'Split Number'
  CapacityRequirementSplit : Integer;
  @sap.label : 'Order Confirmation'
  ConfirmationCount : String(8);
  @sap.display.format : 'Date'
  @sap.label : 'Entry Date'
  ConfirmationEntryDate : Date;
  @sap.label : 'Entry Time'
  ConfirmationEntryTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Created on'
  ConfirmationExternalEntryDate : Date;
  @sap.label : 'Time'
  ConfirmationExternalEntryTime : Time;
  @sap.label : 'Confirmation Group'
  ConfirmationGroup : String(10);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Rework Quantity'
  ConfirmationReworkQuantity : Decimal(13, 3);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Scrap Quantity'
  ConfirmationScrapQuantity : Decimal(13, 3);
  @sap.label : 'Confirmation Text'
  ConfirmationText : String(40);
  @sap.label : 'Confirmation Unit'
  @sap.semantics : 'unit-of-measure'
  ConfirmationUnit : String(3);
  @sap.label : 'ISO Code'
  ConfirmationUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  ConfirmationUnitSAPCode : String(3);
  @sap.unit : 'ConfirmationUnit'
  @sap.label : 'Yield Quantity'
  ConfirmationYieldQuantity : Decimal(13, 3);
  @sap.unit : 'BusinessProcessEntryUnit'
  @sap.label : 'Confirmed Break Time'
  ConfirmedBreakDuration : Decimal(9, 3);
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Execution End Date'
  ConfirmedExecutionEndDate : Date;
  @sap.label : 'Confirmed Execution End Time'
  ConfirmedExecutionEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Execution Start Date'
  ConfirmedExecutionStartDate : Date;
  @sap.label : 'Confirmed Execution Start Time'
  ConfirmedExecutionStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Processing End Date'
  ConfirmedProcessingEndDate : Date;
  @sap.label : 'Confirmed Processing End Time'
  ConfirmedProcessingEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Processing Start Date'
  ConfirmedProcessingStartDate : Date;
  @sap.label : 'Confirmed Processing Start Time'
  ConfirmedProcessingStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Setup End Date'
  ConfirmedSetupEndDate : Date;
  @sap.label : 'Confirmed Setup End Time'
  ConfirmedSetupEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'Confirmed Teardown Start Date'
  ConfirmedTeardownStartDate : Date;
  @sap.label : 'Confirmed Teardown Start Time'
  ConfirmedTeardownStartTime : Time;
  @sap.label : 'Employee Suitability'
  EmployeeSuitability : String(2);
  @sap.label : 'Employee Wage Group'
  EmployeeWageGroup : String(3);
  @sap.label : 'Employee Wage Type'
  EmployeeWageType : String(4);
  @sap.label : 'Created by'
  EnteredByExternalUser : String(12);
  @sap.label : 'Entered by User'
  EnteredByUser : String(12);
  @sap.label : 'External Key'
  ExternalSystemConfirmation : UUID;
  @sap.label : 'Final Confirmation Type'
  FinalConfirmationType : String(1);
  @sap.label : 'Final Confirmation'
  IsFinalConfirmation : Boolean;
  @sap.label : 'Is a Cancellation'
  IsReversal : Boolean;
  @sap.label : 'Reversed'
  IsReversed : Boolean;
  @sap.label : 'Language Key'
  Language : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'Last Change'
  LastChangeDate : Date;
  @sap.label : 'Changed By'
  LastChangedByUser : String(12);
  @sap.label : 'Material'
  Material : String(40);
  @sap.label : 'No Remaining Act.'
  NoFurtherBusinessProcQtyIsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 1 Expected'
  NoFurtherOpWorkQuantity1IsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 2 Expected'
  NoFurtherOpWorkQuantity2IsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 3 Expected'
  NoFurtherOpWorkQuantity3IsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 4 Expected'
  NoFurtherOpWorkQuantity4IsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 5 Expected'
  NoFurtherOpWorkQuantity5IsExpd : Boolean;
  @sap.label : 'No Remaining Work Quantity 6 Expected'
  NoFurtherOpWorkQuantity6IsExpd : Boolean;
  @sap.label : 'Number of Employees'
  NumberOfEmployees : Decimal(5, 2);
  @sap.unit : 'OpWorkQuantityUnit1'
  @sap.label : 'Confirmed Work Quantity 1'
  OpConfirmedWorkQuantity1 : Decimal(13, 3);
  @sap.unit : 'OpWorkQuantityUnit2'
  @sap.label : 'Confirmed Work Quantity 2'
  OpConfirmedWorkQuantity2 : Decimal(13, 3);
  @sap.unit : 'OpWorkQuantityUnit3'
  @sap.label : 'Confirmed Work Quantity 3'
  OpConfirmedWorkQuantity3 : Decimal(13, 3);
  @sap.unit : 'OpWorkQuantityUnit4'
  @sap.label : 'Confirmed Work Quantity 4'
  OpConfirmedWorkQuantity4 : Decimal(13, 3);
  @sap.unit : 'OpWorkQuantityUnit5'
  @sap.label : 'Confirmed Work Quantity 5'
  OpConfirmedWorkQuantity5 : Decimal(13, 3);
  @sap.unit : 'OpWorkQuantityUnit6'
  @sap.label : 'Confirmed Work Quantity 6'
  OpConfirmedWorkQuantity6 : Decimal(13, 3);
  @sap.label : 'Clear Open Reservs.'
  OpenReservationsIsCleared : Boolean;
  @sap.label : 'Confirmed Work Quantity Unit 1'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit1 : String(3);
  @sap.label : 'Confirmed Work Quantity Unit 2'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit2 : String(3);
  @sap.label : 'Confirmed Work Quantity Unit 3'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit3 : String(3);
  @sap.label : 'Confirmed Work Quantity Unit 4'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit4 : String(3);
  @sap.label : 'Confirmed Work Quantity Unit 5'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit5 : String(3);
  @sap.label : 'Confirmed Work Quantity Unit 6'
  @sap.semantics : 'unit-of-measure'
  OpWorkQuantityUnit6 : String(3);
  @sap.label : 'Record Type'
  OrderConfirmationRecordType : String(3);
  @sap.label : 'Manufacturing Order'
  OrderID : String(12);
  @sap.label : 'Operation'
  OrderOperation : String(4);
  @sap.label : 'Operation Internal ID'
  OrderOperationInternalID : String(8);
  @sap.unit : 'ProductionUnit'
  @sap.label : 'Total Quantity'
  OrderPlannedTotalQty : Decimal(13, 3);
  @sap.label : 'Suboperation'
  OrderSuboperation : String(4);
  @sap.label : 'Order Type'
  OrderType : String(4);
  @sap.label : 'Personnel'
  Personnel : String(8);
  @sap.label : 'Plant'
  Plant : String(4);
  @sap.display.format : 'Date'
  @sap.label : 'Posting Date'
  PostingDate : Date;
  @sap.label : 'Production Unit'
  @sap.semantics : 'unit-of-measure'
  ProductionUnit : String(3);
  @sap.label : 'Sequence'
  Sequence : String(6);
  @sap.label : 'Shift Definition'
  ShiftDefinition : String(4);
  @sap.label : 'Shift Grouping'
  ShiftGrouping : String(2);
  @sap.label : 'Time Recording'
  TimeRecording : String(8);
  @sap.label : 'Variance Reason'
  VarianceReasonCode : String(4);
  @sap.label : 'Work Center'
  WorkCenter : String(8);
  @sap.label : 'Resource Object Type'
  WorkCenterTypeCode : String(2);
  @sap.label : 'ISO Code'
  WorkQuantityUnit1ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit1SAPCode : String(3);
  @sap.label : 'ISO Code'
  WorkQuantityUnit2ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit2SAPCode : String(3);
  @sap.label : 'ISO Code'
  WorkQuantityUnit3ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit3SAPCode : String(3);
  @sap.label : 'ISO Code'
  WorkQuantityUnit4ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit4SAPCode : String(3);
  @sap.label : 'ISO Code'
  WorkQuantityUnit5ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit5SAPCode : String(3);
  @sap.label : 'ISO Code'
  WorkQuantityUnit6ISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  WorkQuantityUnit6SAPCode : String(3);
};

@cds.external : true
type API_PROD_ORDER_CONFIRMATION_2_SRV.AProdnordconfmatldocitem {
  @sap.label : 'Batch'
  Batch : String(10);
  @sap.label : 'Order Confirmation'
  ConfirmationCount : String(8);
  @sap.label : 'Confirmation Group'
  ConfirmationGroup : String(10);
  @sap.label : 'Customer'
  Customer : String(10);
  @sap.label : 'Unit of Entry'
  @sap.semantics : 'unit-of-measure'
  EntryUnit : String(3);
  @sap.label : 'ISO Code'
  EntryUnitISOCode : String(3);
  @sap.label : 'Internal SAP Code'
  EntryUnitSAPCode : String(3);
  @sap.label : 'Storage Bin'
  EWMStorageBin : String(18);
  @sap.label : 'Warehouse Number'
  EWMWarehouse : String(4);
  @sap.label : 'Reason for Movement'
  GoodsMovementReasonCode : String(4);
  @sap.label : 'Reference Document Type'
  GoodsMovementRefDocType : String(1);
  @sap.label : 'Goods Movement Type'
  GoodsMovementType : String(3);
  @sap.label : 'Handling Unit'
  HandlingUnitExternalID : String(20);
  @sap.label : 'Special Stock Type'
  InventorySpecialStockType : String(1);
  @sap.label : 'Inventory Usability'
  InventoryUsabilityCode : String(1);
  @sap.label : 'Valuation Type'
  InventoryValuationType : String(10);
  @sap.label : 'Delivery Completed'
  IsCompletelyDelivered : Boolean;
  @sap.display.format : 'Date'
  @sap.label : 'Date of Manufacture'
  ManufactureDate : Date;
  @sap.label : 'Order Category'
  ManufacturingOrderCategory : String(2);
  @sap.label : 'Material'
  Material : String(40);
  @sap.label : 'Material Document'
  MaterialDocument : String(10);
  @sap.label : 'Material Document Item'
  MaterialDocumentItem : String(4);
  @sap.label : 'Text'
  MaterialDocumentItemText : String(50);
  @sap.label : 'Material Document Year'
  MaterialDocumentYear : String(4);
  @sap.label : 'Manufacturing Order'
  OrderID : String(12);
  @sap.label : 'Order Item'
  OrderItem : String(4);
  @sap.label : 'Order Type'
  OrderType : String(4);
  @sap.label : 'Plant'
  Plant : String(4);
  @sap.label : 'Prodn Supply Area'
  ProductionSupplyArea : String(10);
  @sap.unit : 'EntryUnit'
  @sap.label : 'Quantity in Unit of Entry'
  QuantityInEntryUnit : Decimal(13, 3);
  @sap.label : 'Reservation'
  Reservation : String(10);
  @sap.label : 'Final-Issue Reservation'
  ReservationIsFinallyIssued : Boolean;
  @sap.label : 'Reservation Item'
  ReservationItem : String(4);
  @sap.label : 'Sales Order'
  SalesOrder : String(10);
  @sap.label : 'Sales Order Item'
  SalesOrderItem : String(6);
  @sap.display.format : 'Date'
  @sap.label : 'SLED/BBD'
  ShelfLifeExpirationDate : Date;
  @sap.label : 'Storage Bin'
  StorageBin : String(10);
  @sap.label : 'Storage Location'
  StorageLocation : String(4);
  @sap.label : 'Storage Type'
  StorageType : String(3);
  @sap.label : 'Supplier'
  Supplier : String(10);
  @sap.label : 'WBS Element'
  WBSElementExternalID : String(24);
};

@cds.external : true
action API_PROD_ORDER_CONFIRMATION_2_SRV.GetConfProposal(
  @sap.label : 'Confirmation Group'
  ConfirmationGroup : String(10),
  @sap.label : 'Manufacturing Order'
  OrderID : String(12),
  @sap.label : 'Operation or Phase'
  OrderOperation : String(4),
  @sap.label : 'Sequence'
  Sequence : String(6),
  @sap.label : 'Suboperation or Secondary Resource'
  OrderSuboperation : String(4),
  @sap.label : 'Record Type'
  OrderConfirmationRecordType : String(3),
  @sap.label : 'Display Unit/Measure'
  ConfirmationUnit : String(3),
  @sap.label : 'ISO Code'
  ConfirmationUnitISOCode : String(3),
  @sap.label : 'Internal SAP Code'
  ConfirmationUnitSAPCode : String(3),
  @sap.label : 'Yield Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationYieldQuantity : Decimal(13, 3),
  @sap.label : 'Scrap Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationScrapQuantity : Decimal(13, 3),
  @sap.label : 'Rework Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationReworkQuantity : Decimal(13, 3),
  @sap.label : 'Propose Quantities'
  QuantityIsToBeProposed : Boolean,
  @sap.label : 'Propose Activities'
  ActivityIsToBeProposed : Boolean,
  @sap.label : 'Propose Dates'
  DateAndTimeIsToBeProposed : Boolean,
  @sap.label : 'Propose Personnel'
  PersonnelIsToBeProposed : Boolean
) returns API_PROD_ORDER_CONFIRMATION_2_SRV.AProductionorderconf2;

@cds.external : true
action API_PROD_ORDER_CONFIRMATION_2_SRV.GetGdsMvtProposal(
  @sap.label : 'Confirmation Group'
  ConfirmationGroup : String(10),
  @sap.label : 'Manufacturing Order'
  OrderID : String(12),
  @sap.label : 'Operation or Phase'
  OrderOperation : String(4),
  @sap.label : 'Sequence'
  Sequence : String(6),
  @sap.label : 'Suboperation or Secondary Resource'
  OrderSuboperation : String(4),
  @sap.label : 'Record Type'
  OrderConfirmationRecordType : String(3),
  @sap.label : 'Display Unit/Measure'
  ConfirmationUnit : String(3),
  @sap.label : 'ISO Code'
  ConfirmationUnitISOCode : String(3),
  @sap.label : 'Internal SAP Code'
  ConfirmationUnitSAPCode : String(3),
  @sap.label : 'Yield Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationYieldQuantity : Decimal(13, 3),
  @sap.label : 'Scrap Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationScrapQuantity : Decimal(13, 3),
  @sap.label : 'Rework Quantity'
  @sap.unit : 'ConfirmationUnit'
  ConfirmationReworkQuantity : Decimal(13, 3),
  @sap.label : 'Propose Quantities'
  QuantityIsToBeProposed : Boolean,
  @sap.label : 'Propose Activities'
  ActivityIsToBeProposed : Boolean,
  @sap.label : 'Propose Dates'
  DateAndTimeIsToBeProposed : Boolean,
  @sap.label : 'Propose Personnel'
  PersonnelIsToBeProposed : Boolean
) returns many API_PROD_ORDER_CONFIRMATION_2_SRV.AProdnordconfmatldocitem;

