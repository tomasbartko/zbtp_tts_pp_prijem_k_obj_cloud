/* checksum : 082322969e4b9c738fc75e532ba25712 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service API_MRP_MATERIALS_SRV_01 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Material Coverages'
entity API_MRP_MATERIALS_SRV_01.MaterialCoverages {
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key Material : String(40) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MaterialShortageProfile : String(12) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MaterialShortageProfileCount : String(3) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPArea : String(10) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlanningSegmentNumber : String(20) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlanningSegmentType : String(2) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlant : String(4) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  HasAcceptedShortage : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Signed INT2 / int16'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  TimeHorizonInDays : Integer;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MaterialShortageDuration : Integer not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MaterialShortageDurnInWorkdays : Integer not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MRPController : String(3) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MRPSafetyDuration : String(2) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  DaysOfSupplyDuration : Integer;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  @sap.semantics : 'unit-of-measure'
  MaterialBaseUnit : String(3) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialBaseUnitSAPCode : LargeString not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialBaseUnitISOCode : LargeString not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialExternalID : String(40) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialName : String(40) not null;
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialReplnmtLeadDurnEndDate : DateTime;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialShortageDefinitionName : String(40) not null;
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialShortageEndDate : DateTime;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MaterialShortageQuantity : Decimal(21, 3);
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialShortageStartDate : DateTime;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPAreaText : String(40) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPControllerName : String(18) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPPlanningSegmentTypeDesc : String(6) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPPlantName : String(30) not null;
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPSafetyDurationEndDate : DateTime;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  VltdUnrestrictedUseStkQty : Decimal(13, 3);
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  QualityInspectionStockQuantity : Decimal(13, 3);
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialLastMRPDateTime : DateTime;
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.requires.filter : 'true'
@sap.content.version : '1'
@sap.label : 'Supply and Demand'
entity API_MRP_MATERIALS_SRV_01.SupplyDemandItems {
  @sap.unicode : 'false'
  @sap.label : 'Material'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key Material : String(40) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP Area'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPArea : String(10) not null;
  @sap.unicode : 'false'
  @sap.label : 'Plant'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlant : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'Plng Segmnt No.'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlanningSegment : String(20) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP Segment'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MRPPlanningSegmentType : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'Shortage Prf.'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  key MaterialShortageProfile : String(12) not null;
  @sap.unicode : 'false'
  @sap.label : 'Demand Groups'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  DemandCategoryGroup : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Short Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  DemandCategoryGroupName : String(60) not null;
  @sap.unicode : 'false'
  @sap.label : 'Supply Groups'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  ReceiptCategoryGroup : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Short Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  ReceiptCategoryGroupName : String(60) not null;
  @sap.unicode : 'false'
  @sap.label : 'Base Unit'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  @sap.semantics : 'unit-of-measure'
  MaterialBaseUnit : String(3) not null;
  @sap.unicode : 'false'
  @sap.label : 'ISO Code'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialBaseUnitISOCode : String(3) not null;
  @sap.unicode : 'false'
  @sap.label : '3-Byte field'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialBaseUnitSAPCode : String(3) not null;
  @sap.unicode : 'false'
  @sap.label : 'Technical'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  UnitOfMeasureName : String(6) not null;
  @sap.unicode : 'false'
  @sap.label : 'Meas. Unit Text'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  UnitOfMeasureText : String(30) not null;
  @sap.unicode : 'false'
  @sap.label : 'Material'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialExternalID : String(40) not null;
  @sap.unicode : 'false'
  @sap.label : 'Availability'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPAvailability : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Safety Stock'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MaterialSafetyStockQty : Decimal(13, 3) not null;
  @sap.unicode : 'false'
  @sap.unit : 'MaterialBaseUnit'
  @sap.label : 'Rec./reqd qty'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementOpenQuantity : Decimal(13, 3) not null;
  @sap.unicode : 'false'
  @sap.unit : 'MaterialBaseUnit'
  @sap.label : 'Avail. Quantity'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPAvailableQuantity : Decimal(13, 3) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP element number'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElement : String(12) not null;
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementAvailyOrRqmtDate : DateTime not null;
  @sap.unicode : 'false'
  @sap.label : 'BusinessPartner'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementBusinessPartner : String(10) not null;
  @sap.unicode : 'false'
  @sap.label : 'Bus.Partner Name'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementBusinessPartnerName : String(35) not null;
  @sap.unicode : 'false'
  @sap.label : 'Business Part. Type'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MRPElementBusinessPartnerType : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP Elmnt Ind.'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MRPElementCategory : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP element'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementCategoryShortName : String(10) not null;
  @sap.unicode : 'false'
  @sap.label : 'Short Description'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementCategoryName : String(60) not null;
  @sap.unicode : 'false'
  @sap.label : 'P.O./Order type'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementDocumentType : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'Document Type'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementDocumentTypeName : String(60) not null;
  @sap.unicode : 'false'
  @sap.label : 'Char01'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementIsPartiallyDelivered : Boolean not null;
  @sap.unicode : 'false'
  @sap.label : 'Char01'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementIsReleased : Boolean not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP elemnt item'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementItem : String(6) not null;
  @sap.unicode : 'false'
  @sap.label : 'Fixed Lot Size'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementQuantityIsFirm : Boolean not null;
  @sap.unicode : 'false'
  @sap.label : 'Scheduling'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementScheduleLine : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'Prod. Version'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  ProductionVersion : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP element number'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  SourceMRPElement : String(12) not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP Elmnt Ind.'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  SourceMRPElementCategory : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'Source item no.'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  SourceMRPElementItem : String(6) not null;
  @sap.unicode : 'false'
  @sap.label : 'Schedule line'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  SourceMRPElementScheduleLine : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'Location'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  StorageLocation : String(4) not null;
  @sap.unicode : 'false'
  @sap.label : 'Dyn.HorizonCode'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  TimeHorizonCode : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Exceptn message'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  ExceptionMessageNumber : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'Exceptn message'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  ExceptionMessageText : String(60) not null;
  @sap.unicode : 'false'
  @sap.label : 'Exceptn message'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  ExceptionMessageNumber2 : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'Exceptn message'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  ExceptionMessageText2 : String(60) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  PeriodType : String(1) not null;
  @sap.unicode : 'false'
  @sap.label : 'Period/Segment'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  PeriodOrSegment : String(22) not null;
  @sap.unicode : 'false'
  @sap.label : 'Signed INT2 / int16'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  NumberOfWorkdaysPerPeriod : Integer not null;
  @sap.unicode : 'false'
  @sap.label : 'Signed INT2 / int16'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  NumberOfAggregatedItems : Integer not null;
  @sap.unicode : 'false'
  @sap.label : 'MRP Controller'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MRPController : String(3) not null;
  @odata.Type : 'Edm.DateTime'
  @sap.unicode : 'false'
  @sap.label : 'Time Stamp'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementReschedulingDate : DateTime;
  @sap.unicode : 'false'
  @sap.label : 'Version'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  PlndIndepRqmtVersion : String(2) not null;
  @sap.unicode : 'false'
  @sap.label : 'Counter'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  MaterialShortageProfileCount : String(3) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementBPFullCombinedName : String(163) not null;
  @sap.unicode : 'false'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementBPShortCombinedName : String(81) not null;
  @sap.unicode : 'false'
  @sap.label : 'Name 1'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  MRPElementBPName1 : String(40) not null;
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Master Data'
entity API_MRP_MATERIALS_SRV_01.A_MRPMaterial {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material'
  @sap.quickinfo : 'Material Number'
  key Material : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Plant'
  key MRPPlant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'MRP Area'
  key MRPArea : String(10) not null;
  @sap.label : 'Product Description'
  MaterialName : String(40);
  @sap.label : 'Plant Name'
  PlantName : String(30);
  @sap.label : 'MRP Area Text'
  MRPAreaText : String(40);
  @sap.display.format : 'NonNegative'
  @sap.label : 'MRP Area Category'
  MRPAreaCategory : String(2);
  @sap.label : 'Category Name'
  @sap.quickinfo : 'MRP Area Category Name'
  MRPAreaCategoryName : String(60);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Product Group'
  MaterialGroup : String(9);
  @sap.label : 'Prod Grp Desc.'
  @sap.quickinfo : 'Product Group Description'
  MaterialGroupName : String(20);
  @sap.label : 'Marked for Deletion'
  @sap.quickinfo : 'Deletion Indicator'
  MaterialIsMarkedForDeletion : Boolean;
  @sap.label : 'DF at plant level'
  @sap.quickinfo : 'Flag Material for Deletion at Plant Level'
  PlntMatlIsMarkedForDeletion : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'CrossPlantProdStatus'
  @sap.quickinfo : 'Cross-Plant Product Status'
  CrossPlantStatus : String(2);
  @sap.label : 'Cross Plant Status Text'
  CrossPlantStatusName : String(25);
  @sap.label : 'Base Unit of Measure'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.label : 'Internal SAP Code'
  @sap.quickinfo : 'Unit of Measurement, Internal SAP Code (No Conversion)'
  @sap.semantics : 'unit-of-measure'
  BaseUnitSAPCode : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ISO Code'
  @sap.quickinfo : 'ISO Code for Unit of Measurement'
  BaseUnitISOCode : String(3);
  @sap.label : 'Meas. Unit Text'
  @sap.quickinfo : 'Unit of Measurement Text (Maximum 10 Characters)'
  UnitOfMeasureName : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Low-Level Code'
  LowLevelCode : String(3);
  @sap.label : 'Configurable'
  @sap.quickinfo : 'Product is Configurable'
  MaterialIsConfigurable : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Material Status'
  @sap.quickinfo : 'Plant-Specific Material Status'
  MaterialUsabilityProfile : String(2);
  @sap.label : 'Cross Plant Status Text'
  MaterialUsabilityProfileName : String(25);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ABC Indicator'
  MaterialABCClassification : String(1);
  @sap.label : 'Consumption Value Category Text'
  MaterialABCClassificationDesc : String(30);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Purchasing Group'
  PurchasingGroup : String(3);
  @sap.label : 'Purchasing Grp. Name'
  @sap.quickinfo : 'Purchasing Group Name'
  PurchasingGroupName : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Procurement Type'
  MaterialProcurementCategory : String(1);
  @sap.label : 'Category Name'
  @sap.quickinfo : 'Material Procurement Category Name'
  MaterialProcurementCatName : String(60);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Indiv./ Coll.'
  @sap.quickinfo : 'Indicator for Individual and Collective Requirements'
  DependentRequirementsType : String(1);
  @sap.label : 'Short Description'
  @sap.quickinfo : 'Short Text for Fixed Values'
  DependentRequirementsTypeName : String(60);
  MatlCompDiscontinuationType : String(1);
  @sap.label : 'Short Description'
  @sap.quickinfo : 'Short Text for Fixed Values'
  MatlCompDscontnTypeName : String(60);
  @sap.display.format : 'Date'
  @sap.label : 'Effective-Out Date'
  EffectiveOutDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Product Type'
  MaterialType : String(4);
  @sap.label : 'Product Type Description'
  @sap.quickinfo : 'Description of product type'
  MaterialTypeName : String(25);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MRP Group'
  MRPGroup : String(4);
  @sap.label : 'MRP Group Name'
  @sap.quickinfo : 'MRP Group Description'
  MRPGroupName : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MRP Controller'
  MRPController : String(3);
  @sap.label : 'MRP Controller Name'
  MRPControllerName : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Coverage Profile'
  @sap.quickinfo : 'Range-of-Coverage Profile'
  RangeOfCvrgPrflCode : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Margin Key'
  @sap.quickinfo : 'Scheduling Margin Key for Floats'
  SchedulingFloatProfile : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Conf. Material'
  @sap.quickinfo : 'Configurable Material'
  ConfigurableProduct : String(40);
  @sap.label : 'Product Description'
  ConfigurableProductName : String(40);
  @sap.label : 'Processing time'
  ProcessingTime : Decimal(5, 2);
  @sap.label : 'Setup time'
  @sap.quickinfo : 'Setup and teardown time'
  SetupAndTeardownTime : Decimal(5, 2);
  @sap.label : 'Interoperation'
  @sap.quickinfo : 'Interoperation time'
  TransitionTime : Decimal(5, 2);
  @sap.label : 'GR processing time'
  @sap.quickinfo : 'Goods receipt processing time in days'
  GoodsReceiptDuration : Decimal(3, 0);
  @sap.label : 'Planned Deliv. Time'
  @sap.quickinfo : 'Planned Delivery Time in Days'
  MaterialPlannedDeliveryDurn : Decimal(3, 0);
  @sap.label : 'In-house production'
  @sap.quickinfo : 'In-house production time'
  MaterialPlannedProductionDurn : Decimal(3, 0);
  @sap.label : 'Tot. repl. lead time'
  @sap.quickinfo : 'Total replenishment lead time (in workdays)'
  TotalReplenishmentLeadDuration : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Safety Time Ind'
  @sap.quickinfo : 'Safety Time Indicator (with or Without Safety Time)'
  IsSafetyTime : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Safety Time'
  @sap.quickinfo : 'Safety Time (in Workdays)'
  MRPSafetyDuration : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Time Profile'
  @sap.quickinfo : 'Period Profile for Safety Time'
  PerdPrflForSftyTme : String(3);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Reorder Point'
  ReorderThresholdQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnitSAPCode'
  SafetyStockQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Lot Sizing Procedure'
  @sap.quickinfo : 'Lot Sizing Procedure in Materials Planning'
  LotSizingProcedure : String(2);
  @sap.label : 'Lot-Sizing Name'
  @sap.quickinfo : 'Name of Lot-Sizing Procedure'
  MaterialLotSizingProcedureName : String(40);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Minimum Lot Size'
  MinimumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Maximum Lot Size'
  MaximumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Fixed lot size'
  FixedLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Maximum Stock Level'
  MaterialMaxStockLevelQuantity : Decimal(13, 3);
  @sap.unit : 'Currency'
  @sap.label : 'LS-Independent Costs'
  @sap.quickinfo : 'Lot-Size-Independent Costs'
  LotSizeIndependentCosts : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Currency'
  @sap.quickinfo : 'Currency Key'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Costs Code'
  @sap.quickinfo : 'Storage Costs Percentage Code'
  StorageCostsPercentageCode : String(1);
  @sap.label : 'Assembly scrap (%)'
  @sap.quickinfo : 'Assembly scrap in percent'
  AssemblyScrapPercent : Decimal(5, 2);
  @sap.label : 'Takt time'
  TaktTime : Decimal(3, 0);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Rounding value'
  @sap.quickinfo : 'Rounding value for purchase order quantity'
  PurOrderQtyRoundingQty : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Rounding Profile'
  RoundingProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Strategy Group'
  @sap.quickinfo : 'Planning Strategy Group'
  PlanningStrategyGroup : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Location'
  @sap.quickinfo : 'Default Storage Location for External Procurement'
  DfltStorageLocationExtProcmt : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Planning Calendar'
  MRPPlanningCalendar : String(3);
  @sap.label : 'Repet. Manufacturing'
  @sap.quickinfo : 'Indicator: Repetitive Manufacturing Allowed'
  RepetitiveManufacturingIsAllwd : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'REM Profile'
  @sap.quickinfo : 'Repetitive Manufacturing Profile'
  RepetitiveManufacturingProfile : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Planning time fence'
  PlanningTimeFenceInDays : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MRP Type'
  MRPType : String(2);
  @sap.label : 'MRP Type Name'
  @sap.quickinfo : 'Material Requirements Planning Type Description'
  MRPTypeName : String(60);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Special Procurement'
  @sap.quickinfo : 'Special Procurement Type'
  MaterialProcurementProfile : String(2);
  @sap.label : 'Profile Name'
  @sap.quickinfo : 'Material Procurement Profile Name'
  MaterialProcurementProfileName : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Prodn Supervisor'
  @sap.quickinfo : 'Production Supervisor'
  ProductionSupervisor : String(3);
  @sap.label : 'Prod. Superv. Name'
  @sap.quickinfo : 'Production Supervisor Name'
  ProductionSupervisorName : String(30);
  @sap.unit : 'BaseUnitSAPCode'
  @sap.label : 'Base quantity'
  MaterialBaseQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Storage Location'
  ProductionInvtryManagedLoc : String(4);
  @sap.label : 'Storage Loc. Name'
  @sap.quickinfo : 'Storage Location Name'
  StorageLocationName : String(16);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Authorization Group'
  AuthorizationGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Safety Stock Method'
  @sap.quickinfo : 'MRP Safety Stock Method'
  MRPSafetyStockMethod : String(2);
};

