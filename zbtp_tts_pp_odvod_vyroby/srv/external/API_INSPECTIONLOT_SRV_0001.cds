/* checksum : 83fdf7a2d84de50600eeb1585671315e */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.message.scope.supported : 'true'
@sap.supported.formats : 'atom json xlsx'
service API_INSPECTIONLOT_SRV_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'AtribÃºty kontroly'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionCharacteristic {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AtribÃºt kontroly'
  @sap.quickinfo : 'ÄÃ­slo atribÃºtu kontroly'
  key InspectionCharacteristic : String(4) not null;
  @sap.label : 'KrÃ¡tky text atribÃºtu'
  @sap.quickinfo : 'KrÃ¡tky text k atribÃºtu kontroly'
  InspectionSpecificationText : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄiastkovÃ© vzorky'
  @sap.quickinfo : 'ÄiastkovÃ© vzorky sÃº moÅ¾nÃ©'
  HasInspCharcPrtlSmpl : String(1);
  @sap.label : 'Je kvantitatÃ­vny atribÃºt'
  InspSpecIsQuantitative : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zaznamen.namer.hodn.'
  @sap.quickinfo : 'NameranÃ© hodnoty musia byÅ¥ zaznamenanÃ©'
  InspSpecIsMeasuredValueRqd : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'AtribÃºt charakter.'
  @sap.quickinfo : 'PoÅ¾aduje sa referencia na vlastnosÅ¥ atribÃºtu'
  InspSpecIsSelectedSetRequired : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DlhodobÃ¡ kontrola'
  InspSpecIsLongTermInspection : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh zÃ¡znamu'
  InspSpecRecordingType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Dokum.vÃ½sledkov'
  @sap.quickinfo : 'PoÅ¾adovanÃ¡ dokumentÃ¡cia pre vÃ½sledky kontroly'
  InspResultIsDocumentationRqd : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KategÃ³ria atribÃºtu'
  InspSpecCharcCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VypoÄÃ­tanÃ½ atribÃºt'
  @sap.quickinfo : 'AtribÃºt vzorca'
  InspSpecResultCalculation : String(1);
  @sap.label : 'NeplÃ¡novanÃ½ atribÃºt'
  InspCharcIsNotPlanned : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'MetÃ³da kontroly'
  InspectionMethod : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod pre metÃ³du kontroly'
  InspectionMethodPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Verzia'
  @sap.quickinfo : 'ÄÃ­slo verzie metÃ³dy kontroly'
  InspectionMethodVersion : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod pre kmeÅovÃ½ atribÃºt'
  @sap.quickinfo : 'ZÃ¡vod pre kmeÅovÃ½ atribÃºt kontroly'
  InspectionSpecificationPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KmeÅ.atrib.kont.'
  @sap.quickinfo : 'KmeÅovÃ½ atribÃºt kontroly'
  InspectionSpecification : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Verzia'
  @sap.quickinfo : 'ÄÃ­slo verzie kmeÅovÃ©ho atribÃºtu kontroly'
  InspectionSpecificationVersion : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stat.Å¡td.hodn.'
  @sap.quickinfo : 'Status zÃ¡znamu Å¡tandardnej hodnoty'
  InspectionCharacteristicStatus : String(1);
  @odata.Type : 'Edm.Byte'
  @sap.label : 'DesatinnÃ© miesta'
  @sap.quickinfo : 'PoÄet desatinnÃ½ch miest (presnosÅ¥)'
  InspSpecDecimalPlaces : Integer;
  @sap.label : 'MernÃ¡ jednotka'
  @sap.quickinfo : 'MernÃ¡ jednotka, v ktorej sa uloÅ¾ia kvantitatÃ­vne dÃ¡ta'
  @sap.semantics : 'unit-of-measure'
  InspectionSpecificationUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pravidlo vyhodn.'
  InspSampleValuationRule : String(2);
  @sap.label : 'MernÃ¡ jedn.vzorky'
  @sap.quickinfo : 'MernÃ¡ jednotka vzorky'
  @sap.semantics : 'unit-of-measure'
  QuantityUnit : String(3);
  @sap.label : 'Na kontrolu'
  @sap.quickinfo : 'VeÄ¾kosÅ¥ vzorky k atribÃºtu na kontrolu'
  InspCharacteristicSampleSize : Integer;
  @sap.label : 'MernÃ¡ jedn.vzorky'
  @sap.quickinfo : 'MernÃ¡ jednotka vzorky'
  @sap.semantics : 'unit-of-measure'
  InspCharacteristicSampleUnit : String(3);
  @sap.label : 'ZÃ¡kl.mnoÅ¾st.vzoriek'
  @sap.quickinfo : 'Koeficient mnoÅ¾stva vzoriek pre vzorku (viacerÃ© MJ vzorky)'
  InspSpecSampleQuantityFactor : Decimal(5, 2);
  @sap.unit : 'InspectionSpecificationUnit'
  @sap.label : 'CieÄ¾ovÃ¡ hodnota'
  @sap.quickinfo : 'CieÄ¾ovÃ¡ hodnota pre kvantitatÃ­vny atribÃºt'
  InspSpecTargetValue : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'CieÄ¾ovÃ¡ hodnota'
  @sap.quickinfo : 'CieÄ¾ovÃ¡ hodnota pre kvantitatÃ­vny atribÃºt (formÃ¡tov.)'
  InspSpecFrmtdTargetValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  InspSpecHasTargetValue : String(1);
  @sap.unit : 'InspectionSpecificationUnit'
  @sap.label : 'Hor.hran.hodnota'
  @sap.quickinfo : 'HornÃ¡ hraniÄnÃ¡ hodnota'
  InspSpecUpperLimit : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Hor.hran.hodnota'
  @sap.quickinfo : 'HornÃ¡ hraniÄnÃ¡ hodnota (formÃ¡tov.)'
  InspSpecFrmtdUpperLimit : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  InspSpecHasUpperLimit : String(1);
  @sap.unit : 'InspectionSpecificationUnit'
  @sap.label : 'DolnÃ¡.hraniÄ.hodnota'
  @sap.quickinfo : 'DolnÃ¡ hraniÄnÃ¡ hodnota'
  InspSpecLowerLimit : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DolnÃ¡ hraniÄ.hodnota'
  @sap.quickinfo : 'DolnÃ¡ hraniÄnÃ¡ hodnota (formÃ¡tov.)'
  InspSpecFrmtdLowerLimit : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  InspSpecHasLowerLimit : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ¡ha atribÃºtu'
  @sap.quickinfo : 'VÃ½znamnosÅ¥ atribÃºtu'
  InspSpecImportanceCode : String(2);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Prostriedok kontroly'
  @sap.quickinfo : 'Prirad.prostr.kontroly'
  InspLotTestEquipInternalID : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sk.kÃ³dov/vÃ½b.mnoÅ¾ina'
  @sap.quickinfo : 'PriradenÃ¡ skupina kÃ³dov alebo vybranÃ¡ mnoÅ¾ina'
  SelectedCodeSet : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  @sap.quickinfo : 'ZÃ¡vod priradenej vybranej mnoÅ¾iny'
  SelectedCodeSetPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kvalif.kontrolÃ³ra'
  @sap.quickinfo : 'KvalifikÃ¡cia kontrolÃ³ra'
  InspectorQualification : String(5);
  @sap.label : 'Inform.pole 1'
  @sap.quickinfo : 'TextovÃ½ riadok pre dodatoÄnÃ© informÃ¡cie'
  InspSpecInformationField1 : String(10);
  @sap.label : 'Inform.pole 2'
  @sap.quickinfo : 'TextovÃ½ riadok pre dodatoÄnÃ© informÃ¡cie'
  InspSpecInformationField2 : String(20);
  @sap.label : 'Inform.pole 3'
  @sap.quickinfo : 'TextovÃ½ riadok pre dodatoÄnÃ© informÃ¡cie'
  InspSpecInformationField3 : String(40);
  @sap.unit : 'InspCharacteristicSampleUnit'
  @sap.label : 'Kontrol.mnoÅ¾stvo'
  @sap.quickinfo : 'MnoÅ¾stvo na kontrolu'
  InspectionScope : Decimal(13, 3);
  @sap.unit : 'QuantityUnit'
  @sap.label : 'Kontrol.mnoÅ¾stvo'
  @sap.quickinfo : 'MnoÅ¾stvo na kontrolu'
  InspCharcQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riad.ZnakAtribÃºtu'
  @sap.quickinfo : 'Maska riadiacich znakov pre atribÃºt kontr/kmeÅ.atrib.kontr.'
  InspSpecControlIndicators : String(30);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  CharacteristicAttributeCatalog : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'NeplAtrÄVz'
  @sap.quickinfo : 'NeplÃ¡novanÃ½ atribÃºt bol zaloÅ¾enÃ½ pri tomto ÄÃ­sle vzorky'
  UnplndCharcInspSubsetIntID : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pravidlo dynamickej modifikÃ¡cie'
  InspLotDynamicRule : String(3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo potvrdenia'
  @sap.quickinfo : 'ÄÃ­slo potvrdenia atribÃºtu kontroly'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspCharcConfirmationNumber : String(8);
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  ChangedDateTime : DateTime;
  to_InspResultValue : Composition of many API_INSPECTIONLOT_SRV_0001.A_InspectionResultValue {  };
  to_InspSmplResult : Composition of many API_INSPECTIONLOT_SRV_0001.A_InspSampleResult {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta kontrolovanej dÃ¡vky'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionLot {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  Material : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å arÅ¾a'
  @sap.quickinfo : 'ÄÃ­slo Å¡arÅ¾e'
  Batch : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  Plant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PÃ´vod kontrolovanej dÃ¡vky'
  InspectionLotOrigin : String(2);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo post.operÃ¡ciÃ­'
  @sap.quickinfo : 'ÄÃ­slo postupu pre operÃ¡cie v zÃ¡kazke'
  OrderInternalBillOfOperations : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robnÃ¡ zÃ¡kazka'
  @sap.quickinfo : 'ÄÃ­slo zÃ¡kazky (vÃ½robnÃ¡ zÃ¡kazka)'
  ManufacturingOrder : String(12);
  @sap.label : 'Text kontrolovanej dÃ¡vky'
  InspectionLotText : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DrKontr'
  InspectionLotType : String(8);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'MnoÅ¾stvo kontrolovanÃ½ch dÃ¡vok'
  InspectionLotQuantity : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'SkutoÄnÃ© mnoÅ¾stvo dÃ¡vky'
  InspectionLotActualQuantity : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'ChybnÃ© mnoÅ¾stvo'
  InspectionLotDefectiveQuantity : Decimal(13, 3);
  @sap.label : 'ZÃ¡kl.mer.jednotka'
  @sap.quickinfo : 'ZÃ¡kl.mernÃ¡ jednotka pre mnoÅ¾stvo kontrolovanej dÃ¡vky'
  @sap.semantics : 'unit-of-measure'
  InspectionLotQuantityUnit : String(3);
  @sap.display.format : 'Date'
  @sap.label : 'VytvorenÃ¡ dÃ¡vka'
  @sap.quickinfo : 'DÃ¡tum v Äasovom pÃ¡sme vytvorenia dÃ¡vky'
  InspLotCreatedOnLocalDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'KombinÃ¡cia pouÅ¾.polÃ­'
  @sap.quickinfo : 'IdentifikÃ¡tor pre kombinÃ¡ciu polÃ­ kontrolnÃ½ch bodov'
  InspSubsetFieldCombination : String(3);
  @sap.label : 'Otvor.dlhodobÃ© atribÃºty'
  InspLotNmbrOpenLongTermCharc : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­s.objektu'
  @sap.quickinfo : 'ÄÃ­slo objektu'
  StatusObject : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ objektu'
  StatusObjectCategory : String(3);
  @sap.label : 'KrÃ¡tky text objektu'
  @sap.quickinfo : 'KrÃ¡tky text objektu kontroly'
  InspectionLotObjectText : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'SchÃ©ma statusu'
  StatusProfile : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OprÃ¡vnenie pre materiÃ¡l QM'
  @sap.quickinfo : 'Skupina oprÃ¡vnenÃ­ pre materiÃ¡l pre aktivity v QM'
  MatlQualityAuthorizationGroup : String(6);
  @sap.label : 'ZaÃºÄtovanÃ© na zÃ¡sobu v kontrole kvality'
  InspectionLotHasQuantity : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontr.dÃ¡vka vytvor.'
  @sap.quickinfo : 'KontrolovanÃ¡ dÃ¡vka je automaticky vytvorenÃ¡'
  InspLotIsCreatedAutomatically : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Exist.Äiastk.dÃ¡vky'
  InspectionLotHasPartialLots : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Individ.zÃ¡kazka QM'
  @sap.quickinfo : 'ZÃ¡znam nÃ¡kl.na kontrolu na individuÃ¡lnej zÃ¡kazke QM'
  InspectionLotHasAppraisalCosts : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontr.s kontr.bodmi'
  @sap.quickinfo : 'Kontrola s kontrolnÃ½mi bodmi'
  InspLotHasSubsets : Boolean;
  @sap.label : 'PredpokladÃ¡ sa automa.rozhodn.o plÃ¡nov.'
  @sap.quickinfo : 'PredpokladÃ¡ sa automatickÃ© rozhodnutie o pouÅ¾itÃ­'
  InspLotIsAutomUsgeDcsnPossible : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Prebierka'
  PurchasingDocumentCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontr.podÄ¾a konfig.'
  @sap.quickinfo : 'Ãdaje pre kontrolu z konfigurÃ¡cie'
  InspLotHasConfignSpecification : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Blok.zÃ¡soba PM'
  @sap.quickinfo : 'BlokovanÃ¡ zÃ¡soba prÃ­jmu materiÃ¡lu'
  GoodsReceiptIsMovedToBlkdStock : String(1);
  @sap.label : 'DokumentÃ¡cia poÅ¾adovanÃ¡'
  InspLotIsDocumentationRequired : Boolean;
  @sap.label : 'PlÃ¡n kontroly je nutnÃ½'
  InspLotIsTaskListRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ManZaloÅ¾Vzorky'
  @sap.quickinfo : 'ManuÃ¡lne zaloÅ¾enie vzorky'
  InspLotHasManualSampleSize : Boolean;
  @sap.label : 'Kontrola so Å¡pecifikÃ¡ciou materiÃ¡lu'
  InspLotHasMaterialSpec : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Povolenie kontrolovanej dÃ¡vky'
  InspectionLotApproval : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Dig.podpis ZV'
  @sap.quickinfo : 'DigitÃ¡lny podpis v kontr.dÃ¡vke pri zÃ¡zname vÃ½sledkov'
  InspLotDigitalSgntrResultsRecg : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ digit.podpisu'
  @sap.quickinfo : 'Rozhodnutie o pouÅ¾itÃ­ digitÃ¡lneho podpisu'
  InspLotDigitalSgntrInUsgeDcsn : String(1);
  @sap.label : 'Schv.prot.Å¡arÅ¾e pot.'
  @sap.quickinfo : 'SchvÃ¡lenÃ½ protokol Å¡arÅ¾e je potrebnÃ½'
  InspLotIsBatchRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontr.dÃ¡v.stab.'
  @sap.quickinfo : 'KontrolovanÃ¡ dÃ¡vka k Å¡tÃºdii stability'
  InspLotUsageInStabilityStudy : String(1);
  @sap.label : 'UkonÄenÃ© zaÃºÄtovania zÃ¡sob'
  InspLotIsStockPostingCompleted : Boolean;
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ vykonanÃ©'
  InspectionLotHasUsageDecision : Boolean;
  @sap.label : 'PoÄet sÃ©r.ÄÃ­sel'
  @sap.quickinfo : 'PoÄet sÃ©riovÃ½ch ÄÃ­sel'
  NumberOfSerialNumbers : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'SÃ©riovÃ© ÄÃ­sla moÅ¾nÃ©'
  @sap.quickinfo : 'MoÅ¾nÃ© sÃ©riovÃ© ÄÃ­sla pre kontrolovanÃº dÃ¡vku'
  InspLotIsSerialNmbrPossible : Boolean;
  @sap.label : 'VynechaÅ¥ dÃ¡vku'
  InspectionLotIsSkipped : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : '100%-nÃ¡ kontrola'
  InspectionLotIsFullInspection : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÃroveÅ dynamickej modifikÃ¡cie'
  @sap.quickinfo : 'ÃroveÅ, na kt.sÃº definovanÃ© parametre dynamickej modifikÃ¡cie'
  InspectionLotDynamicLevel : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Postup vzorkovania'
  SamplingProcedure : String(8);
  @sap.label : 'VytvorenÃ© o (miestny Äas)'
  @sap.quickinfo : 'Äas v Äasovom pÃ¡sme vytvorenia dÃ¡vky'
  InspLotCreatedOnLocalTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Autor dÃ¡tovÃ©ho zÃ¡znamu'
  InspectionLotCreatedBy : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  InspectionLotCreatedOn : Date;
  @sap.label : 'VytvorenÃ© o'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas vytvorenia'
  InspectionLotCreatedOnTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno pouÅ¾Ã­vateÄ¾a, ktorÃ½ naposledy zmenil dÃ¡tovÃ½ zÃ¡znam'
  InspectionLotChangedBy : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  InspectionLotChangeDate : Date;
  @sap.label : 'ZmenenÃ© o'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas zmeny'
  InspectionLotChangeTime : Time;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  ChangedDateTime : DateTime;
  @sap.display.format : 'Date'
  @sap.label : 'ZaÄatie kontroly'
  @sap.quickinfo : 'DÃ¡tum zaÄatia kontroly v miestnom Äasovom pÃ¡sme'
  InspectionLotStartDate : Date;
  @sap.label : 'Kontrola spustenÃ¡ o'
  InspectionLotStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'UkonÄenie kontroly'
  @sap.quickinfo : 'DÃ¡tum ukonÄenia kontroly v miestnom Äasovom pÃ¡sme'
  InspectionLotEndDate : Date;
  @sap.label : 'Äas ukonÄenia kontroly'
  InspectionLotEndTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh pracovnÃ©ho postupu'
  BillOfOperationsType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina pracovnÃ½ch post.'
  @sap.quickinfo : 'Skupina pracovnÃ½ch postupov'
  BillOfOperationsGroup : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾itie pracovnÃ©ho postupu'
  BillOfOperationsUsage : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­taÄ skupÃ­n pracovnÃ½ch postupov'
  BillOfOperationsVariant : String(2);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­taÄ'
  @sap.quickinfo : 'InternÃ½ ÄÃ­taÄ'
  BillOfOperationsChangeStateID : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ kontr.bodu'
  InspectionSubsetType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MetÃ³da odberu vzorky'
  SmplDrawingProcedure : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Verzia'
  @sap.quickinfo : 'ÄÃ­slo verzie metÃ³dy odberu vzoriek'
  SmplDrawingProcedureVersion : String(6);
  @sap.label : 'VyÅ¾aduje sa potvrdenie'
  @sap.quickinfo : 'PoÅ¾adovanÃ© potvrdenie pre odber vzorky'
  SmplDrwgProcedIsConfRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  InspLotSelectionMaterial : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stav revÃ­zie'
  InspLotSelMatlRevisionLvl : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  InspLotSelectionPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DodÃ¡vateÄ¾'
  @sap.quickinfo : 'ÄÃ­slo ÃºÄtu dodÃ¡vateÄ¾a'
  InspLotSelectionSupplier : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robca'
  @sap.quickinfo : 'ÄÃ­slo vÃ½robcu'
  InspLotSelectionManufacturer : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kaznÃ­k'
  @sap.quickinfo : 'ÄÃ­slo ÃºÄtu zÃ¡kaznÃ­ka'
  InspLotSelectionCustomer : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾itie'
  @sap.quickinfo : 'PouÅ¾itie postupu'
  InspLotSelBillOfOperationsUsge : String(3);
  @sap.display.format : 'Date'
  @sap.label : 'RozhodujÃºci deÅ'
  @sap.quickinfo : 'RozhodujÃºci deÅ pre vÃ½ber zÃ¡znamov alebo zmenu plÃ¡nov'
  InspLotSelectionValidFromDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robnÃ¡ verzia'
  ProductionVersion : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'HlaviÄka plÃ¡nu spustenia'
  SalesOperationsPlanningOrder : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÃÄel splnenÃ½'
  @sap.quickinfo : 'Znak pre splnenÃ½ obchodnÃ½ ÃºÄel'
  IsBusinessPurposeCompleted : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kaznÃ­k (prÃ­jemca materiÃ¡lu)'
  Customer : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DodÃ¡vateÄ¾'
  @sap.quickinfo : 'ÄÃ­slo ÃºÄtu dodÃ¡vateÄ¾a'
  Supplier : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å arÅ¾a dodÃ¡vateÄ¾a'
  @sap.quickinfo : 'ÄÃ­slo Å¡arÅ¾e dodÃ¡vateÄ¾a'
  BatchBySupplier : String(15);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robca'
  @sap.quickinfo : 'ÄÃ­slo vÃ½robcu'
  Manufacturer : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l vÃ½robcu'
  ManufacturerPartNmbr : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stav revÃ­zie'
  MaterialRevisionLevel : String(2);
  @sap.label : 'DÃ¡vka povinnÃ¡'
  MaterialIsBatchManaged : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad pre Å¡arÅ¾u'
  BatchStorageLocation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZvlÃ¡Å¡t.zÃ¡soba'
  @sap.quickinfo : 'Znak zvlÃ¡Å¡tnej zÃ¡soby'
  MaterialCompIsSpecialStock : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡kupnÃ¡ organizÃ¡cia'
  PurchasingOrganization : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡kupnÃ½ doklad'
  PurchasingDocument : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka nÃ¡kupnÃ©ho dokladu'
  PurchasingDocumentItem : String(5);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Rozvrhnutie'
  @sap.quickinfo : 'ÄÃ­taÄ rozvrhnutia'
  ScheduleLine : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ dokumentu'
  AccountingDocumentType : String(2);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Rok materiÃ¡lovÃ©ho dokladu'
  MaterialDocumentYear : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mater.doklad'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lovÃ©ho dokladu'
  MaterialDocument : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka materiÃ¡lovÃ©ho dokladu'
  MaterialDocumentItem : String(4);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum ÃºÄtovania'
  @sap.quickinfo : 'DÃ¡tum ÃºÄtovania v doklade'
  MatlDocLatestPostgDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh pohybu'
  @sap.quickinfo : 'Druh pohybu (vedenie zÃ¡sob)'
  GoodsMovementType : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod pre kontrolovanÃº dÃ¡vku'
  InspectionLotPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad pre zÃ¡sobu ku kontr.dÃ¡vke'
  @sap.quickinfo : 'Sklad, v ktorom sa nachÃ¡dza zÃ¡soba ku kontr.dÃ¡vke'
  InspectionLotStorageLocation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­slo skladu'
  @sap.quickinfo : 'ÄÃ­slo skladu/skladovÃ½ komplex'
  Warehouse : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ skladu'
  StorageType : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skl.miesto'
  @sap.quickinfo : 'SkladovÃ© miesto'
  StorageBin : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kazka odberateÄ¾a'
  @sap.quickinfo : 'ÄÃ­slo zÃ¡kazky odberateÄ¾a'
  SalesOrder : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka zÃ¡kazky odberateÄ¾a'
  SalesOrderItem : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DodacÃ­ doklad'
  DeliveryDocument : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka dodacieho dokladu'
  DeliveryDocumentItem : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ dodÃ¡vky'
  DeliveryCategory : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ dodÃ¡vky'
  InspectionDeliveryCategory : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Trasa'
  Route : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tÃ¡t/regiÃ³n cieÄ¾a'
  BillToPartyCountry : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kaznÃ­k (zadÃ¡vateÄ¾ zÃ¡kazky)'
  SoldToParty : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PredajnÃ¡ organizÃ¡cia'
  SalesOrganization : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mater.zÃ¡kazn.'
  @sap.quickinfo : 'MateriÃ¡l zÃ¡kaznÃ­ka'
  MaterialByCustomer : String(35);
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  Language : String(2);
  @sap.label : 'ZaznamenanÃ© atribÃºty'
  @sap.quickinfo : 'PoÄet dodatoÄnÃ½ch zÃ¡znamov atribÃºtov'
  InspLotNmbrAddlRecordedCharc : Integer;
  @sap.label : 'KrÃ¡tkodobÃ© atribÃºty'
  @sap.quickinfo : 'PoÄet otvor.krÃ¡tkodob.atribÃºtov s povinnosÅ¥ou potvrdenia'
  InspLotNmbrOpenShortTermCharc : Integer;
  @sap.unit : 'InspectionLotContainerUnit'
  @sap.label : 'PoÄet kontajnerov'
  @sap.quickinfo : 'PoÄet kontejnerov relevantnÃ½ch pre QM'
  InspectionLotContainer : Decimal(6, 3);
  @sap.label : 'Jednotka kontajnera'
  @sap.semantics : 'unit-of-measure'
  InspectionLotContainerUnit : String(3);
  @sap.unit : 'InspectionLotSampleUnit'
  @sap.label : 'VeÄ¾kosÅ¥ vzorky'
  InspectionLotSampleQuantity : Decimal(13, 3);
  @sap.label : 'MernÃ¡ jednotka vzorky'
  @sap.semantics : 'unit-of-measure'
  InspectionLotSampleUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pravidlo dynamickej modifikÃ¡cie'
  InspLotDynamicRule : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Obd.dyn.mod.'
  @sap.quickinfo : 'Obdobie dynam.modifikÃ¡cie v kontr.dÃ¡vke'
  InspLotDynamicTrggrPoint : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'StupeÅ kontroly'
  InspectionDynamicStage : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PrÃ­snosÅ¥ kontroly'
  InspectionSeverity : String(3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'VoÄ¾ne pouÅ¾iteÄ¾nÃ¡ zÃ¡soba'
  InspLotQtyToFree : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'MnoÅ¾stvo nepodarkov'
  InspLotQtyToScrap : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'Vzorka'
  @sap.quickinfo : 'MnoÅ¾stvo zaÃºÄtovanÃ© do vzorky'
  InspLotQtyToSample : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'BlokovanÃ¡ zÃ¡soba'
  InspLotQtyToBlocked : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'Rezerva'
  @sap.quickinfo : 'MnoÅ¾stvo zaÃºÄtovanÃ© do rezerv'
  InspLotQtyToReserves : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'NovÃ½ materiÃ¡l'
  InspLotQtyToAnotherMaterial : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l zaÃºÄtovanÃ½ do'
  InspLotMaterialPostedTo : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å arÅ¾a prenesenÃ¡ do'
  InspLotBatchTransferredTo : String(10);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'DodÃ¡vka vrÃ¡tenÃ¡ dodÃ¡vateÄ¾ovi'
  InspLotQtyReturnedToSupplier : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'InÃ© mnoÅ¾stvo'
  InspLotQtyToSpecialStock : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'InÃ© mnoÅ¾stvo 2'
  InspLotQtyToOtherStock : Decimal(13, 3);
  @sap.unit : 'InspectionLotQuantityUnit'
  @sap.label : 'MnoÅ¾stvo na zaÃºÄtovanie'
  InspLotQtyToBePosted : Decimal(13, 3);
  @sap.unit : 'InspectionLotSampleUnit'
  @sap.label : 'DlhodobÃ© mnoÅ¾stvo vzoriek'
  InspLotSmplQtyForLongTermChar : Decimal(13, 3);
  @sap.unit : 'InspectionLotSampleUnit'
  @sap.label : 'SkontrolovanÃ© mnoÅ¾stvo'
  InspLotQtyInspected : Decimal(13, 3);
  @sap.unit : 'InspectionLotSampleUnit'
  @sap.label : 'ZniÄenÃ© mnoÅ¾stvo'
  InspLotQtyDestroyed : Decimal(13, 3);
  @sap.label : 'Podiel nepodar.'
  @sap.quickinfo : 'Podiel nepodarkov v kontr.dÃ¡vke'
  InspectionLotScrapRatio : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ReÅ¾im RP'
  @sap.quickinfo : 'ReÅ¾im rozhodnutia o pouÅ¾itÃ­ (pÃ´vod rozh.o pouÅ¾.)'
  InspLotUsageDecisionTool : String(1);
  @sap.label : 'PrÃ­p.podiel nepod.'
  @sap.quickinfo : 'PrÃ­pustnÃ½ podiel nepodarkov'
  InspectionLotAllowedScrapRatio : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kazka QM'
  @sap.quickinfo : 'ÄÃ­slo zÃ¡kazky pre zÃ¡znam nÃ¡kladov na kontrolu'
  QualityCostCollector : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Spotreba'
  @sap.quickinfo : 'ÃÄtovanie spotreby'
  ConsumptionPosting : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ priradenia ÃºÄtu'
  AccountAssignmentCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ poloÅ¾ky'
  @sap.quickinfo : 'Typ poloÅ¾ky v nÃ¡kupnom doklade'
  PurchasingDocumentItemCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÄ¾ÃºÄ prirad.ÃºÄtu'
  @sap.quickinfo : 'KÄ¾ÃºÄ priradenia ÃºÄtu - kontr.dÃ¡vka'
  InspLotAcctAssgmtKey : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡kl.stredisko'
  @sap.quickinfo : 'NÃ¡kladovÃ© stredisko'
  CostCenter : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka'
  @sap.quickinfo : 'ÄÃ­slo poloÅ¾ky rezervÃ¡cie / sekundÃ¡rnej potreby'
  ReservationItem : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DlhodobÃ½ majetok'
  @sap.quickinfo : 'HlavnÃ© ÄÃ­slo dlhodobÃ©ho majetku'
  MasterFixedAsset : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PodÄÃ­slo'
  @sap.quickinfo : 'PodÄÃ­slo IM'
  FixedAsset : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Prvok Å PP'
  @sap.quickinfo : 'Prvok Å PP ocenenej jednotlivej zÃ¡soby zÃ¡kaznÃ­ka'
  SalesOrdStockWBSElement : String(24);
  @sap.display.format : 'UpperCase'
  @sap.label : 'SieÅ¥.diagram'
  @sap.quickinfo : 'ÄÃ­slo sieÅ¥.diagramu pre priradenie ÃºÄtu'
  ProjectNetwork : String(12);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­taÄ'
  @sap.quickinfo : 'InternÃ½ ÄÃ­taÄ'
  NetworkActivityInternalID : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pred.doklad zvlÃ¡Å¡t.zÃ¡soby riad.skladu'
  @sap.quickinfo : 'PredajnÃ½ doklad zvlÃ¡Å¡tnej zÃ¡soby riad.skladu'
  InventorySpclStkSalesDocument : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PolZÃ¡kOdberateÄ¾a'
  @sap.quickinfo : 'PoloÅ¾ka zÃ¡kazky odberateÄ¾a ocenenej jednotl.zÃ¡soby zÃ¡kaznÃ­ka'
  InventorySpclStkSalesDocItm : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½sledkovÃ½ objekt'
  ProfitabilitySegment : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZiskovÃ© stredisko'
  ProfitCenter : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PracovnÃ½ Ãºsek'
  BusinessArea : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÃÄet hlavnej knihy'
  @sap.quickinfo : 'ÄÃ­slo ÃºÄtu hlavnej knihy'
  GLAccount : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡kladovÃ½ okruh'
  ControllingArea : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÃÄtovnÃ½ okruh'
  CompanyCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil sÃ©riov.ÄÃ­sla'
  @sap.quickinfo : 'Profil sÃ©riovÃ©ho ÄÃ­sla'
  SerialNumberProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡kazka odberateÄ¾a'
  @sap.quickinfo : 'ÄÃ­slo zÃ¡kazky odberateÄ¾a'
  InspLotCostCollectorSalesOrder : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PolZÃ¡kOdberateÄ¾a'
  @sap.quickinfo : 'ÄÃ­slo poloÅ¾ky v zÃ¡kazke odberateÄ¾a'
  InspLotCostCollectorSlsOrdItem : String(6);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Prvok Å PP'
  @sap.quickinfo : 'Prvok Å¡truktÃºrovanÃ©ho plÃ¡nu projektu (prvok Å PP)'
  InspLotCostCollectorWBSElement : String(24);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­slo kontrolnÃ©ho dokladu'
  InspLotExternalNumber : String(30);
  @sap.label : 'PrioritnÃ© body'
  InspectionLotPriorityPoints : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'PlÃ¡n ÃºdrÅ¾by'
  MaintenancePlan : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PoloÅ¾ka ÃºdrÅ¾by'
  MaintenancePlanItemIntID : String(16);
  @sap.display.format : 'UpperCase'
  @sap.label : 'StratÃ©gia ÃºdrÅ¾by'
  MaintenanceStrategy : String(6);
  to_InspectionLotWithStatus : Association to API_INSPECTIONLOT_SRV_0001.A_InspectionLotWithStatus {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Statusy kontrolovanej dÃ¡vky'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionLotWithStatus {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  InspectionLotStatusCreated : String(1);
  InspectionLotStatusReleased : String(1);
  InspectionLotStatusSkip : String(1);
  InspLotStatusRsltsConfirmed : String(1);
  InspLotStsDefectsRecorded : String(1);
  InspLotStsShrtTrmInspCmpltd : String(1);
  InspLotStatusInspCompleted : String(1);
  InspLotStatusCanceled : String(1);
  InspLotStatusRepair : String(1);
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'KontrolnÃ© operÃ¡cie'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionOperation {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo post.operÃ¡ciÃ­'
  @sap.quickinfo : 'ÄÃ­slo postupu pre operÃ¡cie v zÃ¡kazke'
  OrderInternalBillOfOperations : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OperÃ¡cia'
  @sap.quickinfo : 'ÄÃ­slo operÃ¡cie'
  InspectionOperation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  InspectionOperationPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ postupu'
  BillOfOperationsType : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Uzol postupu'
  @sap.quickinfo : 'ÄÃ­slo uzla postupu'
  BOOOperationInternalID : String(8);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ID objektu'
  @sap.quickinfo : 'ID objektu zdroja'
  WorkCenterInternalID : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­s.objektu'
  @sap.quickinfo : 'ÄÃ­slo objektu'
  StatusObject : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadiaci kÄ¾ÃºÄ'
  OperationControlProfile : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'SpÃ¤tnÃ© hlÃ¡senie'
  @sap.quickinfo : 'ÄÃ­slo spÃ¤t.hlÃ¡senia operÃ¡cie'
  OperationConfirmation : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'SystÃ©m QDR'
  @sap.quickinfo : 'IdentifikÃ¡cia subsystÃ©mu pre rozhranie subsystÃ©mu QM'
  InspectionSubSystem : String(6);
  @sap.label : 'KrÃ¡tky text operÃ¡cie'
  OperationText : String(40);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'SÃºhrnnÃ© vÃ½sledky kontroly'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionResult {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AtribÃºt kontroly'
  @sap.quickinfo : 'ÄÃ­slo atribÃºtu kontroly'
  key InspectionCharacteristic : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status'
  @sap.quickinfo : 'Status zÃ¡znamu vÃ½sledkov'
  InspectionResultStatus : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'AtribÃºt'
  @sap.quickinfo : 'AtribÃºt zÃ¡zn.vÃ½sledkov (platnÃ½, neplatnÃ½...)'
  InspectionResultAttribute : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PÃ´vod dÃ¡t'
  @sap.quickinfo : 'PÃ´vod dÃ¡t vÃ½sledkov'
  InspectionResultOrigin : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KontrolÃ³r'
  @sap.quickinfo : 'Meno kontrolÃ³ra'
  Inspector : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodnot.'
  @sap.quickinfo : 'Vyhodnotenie vÃ½sledku kontroly'
  InspectionValuationResult : String(1);
  @sap.label : 'StrednÃ¡ hodnota'
  @sap.quickinfo : 'AritmetickÃ½ priemer platnÃ½ch nameranÃ½ch hodnÃ´t'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultMeanValue : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'StrednÃ¡ hodnota'
  @sap.quickinfo : 'AritmetickÃ¡ strednÃ¡ hodnota platnÃ½ch namer.hodnÃ´t (formÃ¡t.)'
  InspResultFrmtdMeanValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultHasMeanValue : String(1);
  @sap.label : 'Maxim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MaximÃ¡lna hodnota platnÃ½ch nameranÃ½ch hodnÃ´t'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultMaximumValue : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Maxim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MaximÃ¡lna hodnota platnÃ½ch nameranÃ½ch hodnÃ´t - formÃ¡tovanÃ¡'
  InspResultFrmtdMaximumValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultHasMaximumValue : String(1);
  @sap.label : 'Minim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MinimÃ¡lna hodnota platnÃ½ch nameranÃ½ch hodnÃ´t'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultMinimumValue : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Minim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MinimÃ¡l.hodnota platnÃ½ch nameranÃ½ch hodnÃ´t (formÃ¡tov.)'
  InspResultFrmtdMinimumValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultHasMinimumValue : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OriginÃ¡l.hodnota'
  @sap.quickinfo : 'OriginÃ¡l.hodnota pred spracovanÃ­m zadania'
  InspectionResultOriginalValue : String(25);
  @sap.label : 'SkontrolovanÃ©'
  @sap.quickinfo : 'PoÄet kontrolov.jednotiek vzoriek'
  InspResultValidValuesNumber : Integer;
  @sap.label : 'Popis kontroly pre sumarizovanÃ½ vÃ½sledok'
  InspectionResultText : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DlhÃ½ text'
  @sap.quickinfo : 'DlhÃ½ text k atribÃºtu plÃ¡nu kontroly existuje'
  InspectionResultHasLongText : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  CharacteristicAttributeCatalog : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  CharacteristicAttributeCodeGrp : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  CharacteristicAttributeCode : String(4);
  @sap.label : 'DoplnkovÃ¡ informÃ¡cia'
  @sap.quickinfo : 'VÅ¡eobecnÃ© informÃ¡cie'
  InspRsltFreeDefinedTestEquip : String(18);
  @sap.label : 'PoÄet pod'
  @sap.quickinfo : 'PoÄet nameranÃ½ch hodnÃ´t pod toleranÄnÃ½m intervalom'
  InspRsltBelowToleranceValsNmbr : Integer;
  @sap.label : 'PoÄet nad'
  @sap.quickinfo : 'PoÄet nameranÃ½ch hodnÃ´t nad toleranÄnÃ½m intervalom'
  InspRsltAboveToleranceValsNmbr : Integer;
  @sap.label : 'ChybnÃ©'
  @sap.quickinfo : 'PoÄet chybnÃ½ch jednotiek vzoriek'
  InspRsltNonconformingValsNmbr : Integer;
  @sap.label : 'PoÄet chÃ½b'
  @sap.quickinfo : 'PoÄet zistenÃ½ch chÃ½b'
  InspectionNumberOfDefects : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Trieda chÃ½b'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  DefectClass : String(2);
  @sap.label : 'Podiel nad'
  @sap.quickinfo : 'OdhadnutÃ½ podiel nad toleranÄnÃ½m intervalom'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltAboveToleranceFraction : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Podiel nad'
  @sap.quickinfo : 'OdhadovanÃ½ podiel nad toleraÄnÃ½m intervalom (formÃ¡tov.)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltFrmtdAbvTolFraction : String(22);
  @sap.label : 'Podiel pod'
  @sap.quickinfo : 'OdhadnutÃ½ podiel pod toleranÄnÃ½m intervalom'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltBelowToleranceFraction : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Podiel pod'
  @sap.quickinfo : 'OdhadovanÃ½ podiel pod toleranÄnÃ½m intervalom (formÃ¡tov.)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltFrmtdBelowTolFraction : String(22);
  @sap.label : 'Rozptyl'
  @sap.quickinfo : 'Rozptyl (odchÃ½lka) platnÃ½ch namer.hodnÃ´t'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultVariance : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'OdchÃ½lka'
  @sap.quickinfo : 'OdchÃ½lka platnÃ½ch nameranÃ½ch hodnÃ´t (formÃ¡tov.)'
  InspResultFrmtdVariance : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog2 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog3 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog4 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog5 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode2 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode3 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode4 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode5 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup2 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup3 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup4 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup5 : String(8);
  @sap.label : 'Äiast.vzorky'
  @sap.quickinfo : 'PoÄet ÄiastkovÃ½ch vzoriek pre atribÃºt'
  InspectionPartialSampleSize : Integer;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zaÄ.kontroly'
  @sap.quickinfo : 'DÃ¡tum zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartDate : Date;
  @sap.label : 'Äas zaÄatia kontroly'
  @sap.quickinfo : 'Äas zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum ukonÄ.kontroly'
  InspectionEndDate : Date;
  @sap.label : 'Äas ukonÄ.kontroly'
  @sap.quickinfo : 'Äas ukonÄenia miest.Äasov.pÃ¡sma kontroly'
  InspectionEndTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Autor dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreatedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno pouÅ¾Ã­vateÄ¾a, ktorÃ½ naposledy zmenil dÃ¡tovÃ½ zÃ¡znam'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDate : Date;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedDateTime : DateTime;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Jednotl.vÃ½sledky kontroly'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionResultValue {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AtribÃºt kontroly'
  @sap.quickinfo : 'ÄÃ­slo atribÃºtu kontroly'
  key InspectionCharacteristic : String(4) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'JednotlivÃ½ vÃ½sledok'
  @sap.quickinfo : 'ÄÃ­slo jednotlivÃ©ho vÃ½sledku'
  key InspResultValueInternalID : String(8) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'AtribÃºt'
  @sap.quickinfo : 'AtribÃºt zÃ¡zn.vÃ½sledkov (platnÃ½, neplatnÃ½...)'
  InspectionResultAttribute : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Ä.kontr.jednotky'
  @sap.quickinfo : 'VypoÄÃ­t.ÄÃ­slo kontr.jednotky'
  InspResultItemInternalID : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo vzorky'
  InspectionSubsetInternalID : String(6);
  @sap.label : 'NameranÃ¡ hodnota'
  @sap.quickinfo : 'Namer.hodnota pre jednotku vzoriek'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultMeasuredValue : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'NameranÃ¡ hodnota'
  @sap.quickinfo : 'NameranÃ¡ hodnota pre jednotku vzorky - formÃ¡tovanÃ¡'
  InspResultFrmtdMeasuredValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Namer.hodn.neinic.'
  @sap.quickinfo : 'NameranÃ¡ hodnota nie je iniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultHasMeasuredValue : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OriginÃ¡l.hodnota'
  @sap.quickinfo : 'OriginÃ¡l.hodnota pred spracovanÃ­m zadania'
  InspectionResultOriginalValue : String(25);
  @odata.Type : 'Edm.Byte'
  @sap.label : 'PoÄet chÃ½b'
  @sap.quickinfo : 'PoÄet zistenÃ½ch chÃ½b'
  InspectionNumberOfDefects : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Trieda chÃ½b'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  DefectClass : String(2);
  @sap.label : 'PoznÃ¡m.ku kontr.pre jednotl.hodnotu'
  InspectionResultText : String(40);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo jednotl.kusu'
  @sap.quickinfo : 'ÄÃ­slo jednotl.kusu v kontrolovanej dÃ¡vke'
  InspLotSingleUnitNumber : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'SÃ©r.ÄÃ­slo'
  @sap.quickinfo : 'ÄÃ­s.jednotl.kusu kontr.jednotky'
  InspectionResultItem : String(18);
  @sap.label : 'DoplnkovÃ¡ informÃ¡cia'
  @sap.quickinfo : 'VÅ¡eobecnÃ© informÃ¡cie'
  InspRsltFreeDefinedTestEquip : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodnot.'
  @sap.quickinfo : 'Vyhodnotenie vÃ½sledku kontroly'
  InspectionValuationResult : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  CharacteristicAttributeCodeGrp : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup2 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup3 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup4 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup5 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  CharacteristicAttributeCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode2 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode3 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode4 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode5 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CharacteristicAttributeCatalog : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultCatalog2 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultCatalog3 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultCatalog4 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultCatalog5 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KontrolÃ³r'
  @sap.quickinfo : 'Meno kontrolÃ³ra'
  Inspector : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zaÄ.kontroly'
  @sap.quickinfo : 'DÃ¡tum zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartDate : Date;
  @sap.label : 'Äas zaÄatia kontroly'
  @sap.quickinfo : 'Äas zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'UkonÄenie kontroly'
  @sap.quickinfo : 'DÃ¡tum ukonÄenia v miest.Äas.pÃ¡sme kontroly'
  InspectionEndDate : Date;
  @sap.label : 'Äas ukonÄ.kontroly'
  @sap.quickinfo : 'Äas ukonÄenia miest.Äasov.pÃ¡sma kontroly'
  InspectionEndTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.label : 'Äas'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Autor dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreatedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDate : Date;
  @sap.label : 'Äas'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno pouÅ¾Ã­vateÄ¾a, ktorÃ½ naposledy zmenil dÃ¡tovÃ½ zÃ¡znam'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangedByUser : String(12);
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedDateTime : DateTime;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'KontrolnÃ© body'
entity API_INSPECTIONLOT_SRV_0001.A_InspectionSubset {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Vzorka'
  @sap.quickinfo : 'ÄÃ­slo vzorky (vzÅ¥ah.na jeden kontr.bod)'
  key InspectionSubsetInternalID : String(6) not null;
  @sap.label : 'Dyn. Action Control'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.sortable : 'false'
  @sap.filterable : 'false'
  Trigger_valuation_ac : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vzorka'
  @sap.quickinfo : 'ÄÃ­slo fyzickej vzorky'
  MaterialSample : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vybavenie'
  @sap.quickinfo : 'ÄÃ­slo vybavenia'
  Equipment : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'TechnickÃ© miesto'
  FunctionalLocation : String(40);
  @sap.label : 'ID serializ.mater.'
  @sap.quickinfo : 'ID serializovanÃ©ho materiÃ¡lu'
  ShopFloorItem : Integer64;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  SelectedCodeSetPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VybranÃ¡ mnoÅ¾ina RoP'
  @sap.quickinfo : 'VybranÃ¡ mnoÅ¾ina rozhodnutia o pouÅ¾itÃ­'
  SelectedCodeSet : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov RP'
  @sap.quickinfo : 'Skupina kÃ³dov rozhodnutia o pouÅ¾itÃ­'
  InspSubsetUsageDcsnCodeGroup : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d rozh.o pouÅ¾itÃ­'
  @sap.quickinfo : 'KÃ³d rozhodnutia o pouÅ¾itÃ­'
  InspSubsetUsageDcsnCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodnotenie kÃ³du'
  InspSubsetUsageDcsnValuation : String(1);
  @sap.label : 'PouÅ¾.pole pre Äas'
  InspectionSubsetTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'PouÅ¾.pole pre dÃ¡tum'
  InspectionSubsetDate : Date;
  @sap.display.format : 'NonNegative'
  @sap.label : 'PouÅ¾.pole pre l0 ÄÃ­slic'
  InspSubsetLongNumericKey : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PouÅ¾.pole pre 3 ÄÃ­slice'
  InspSubsetShortNumericKey : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾.pole pre l8 znakov'
  InspectionSubsetLongCharKey : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾.pole pre l0 znakov'
  InspectionSubsetShortCharKey : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄiastkovÃ¡ dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo Äiastkovej dÃ¡vky'
  InspectionPartialLot : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KontrolÃ³r'
  @sap.quickinfo : 'Meno kontrolÃ³ra'
  Inspector : String(12);
  @sap.unit : 'InspectionSubsetQtyUnit'
  @sap.label : 'VÃ½Å¥aÅ¾ok kont.bodu'
  @sap.quickinfo : 'MnoÅ¾.dobr.vÃ½robkov kontr.bodu'
  InspectionSubsetYieldQty : Decimal(13, 3);
  @sap.unit : 'InspectionSubsetQtyUnit'
  @sap.label : 'Nepodar.kont.bodu'
  @sap.quickinfo : 'Nepodar.ku kontr.bodu'
  InspectionSubsetScrapQty : Decimal(13, 3);
  @sap.unit : 'InspectionSubsetQtyUnit'
  @sap.label : 'MnoÅ¾stvo dodat.prÃ¡ce'
  @sap.quickinfo : 'MnoÅ¾.dodat.prÃ¡ce pre kontrolnÃ½ bod'
  InspectionSubsetReworkQty : Decimal(13, 3);
  @sap.label : 'MJ kontr.bodu'
  @sap.quickinfo : 'MernÃ¡ jednotka kontrol.bodu'
  @sap.semantics : 'unit-of-measure'
  InspectionSubsetQtyUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstFuncnlLocProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstEquipProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstMatlSmplProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KontrolnÃ½ bod'
  @sap.quickinfo : 'KÄ¾ÃºÄ poÄ¾a (tried.poÄ¾a) kontr.bod'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionSubsetSortKey : String(70);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstDateFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstLongNmbrFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstShrtNmbrFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstLongTxtFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstTimeFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾Ã­v.pole aktÃ­vne'
  @sap.quickinfo : 'Pole aktÃ­vne'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspSbstShrtTxtFldProperty : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Meno referenta, ktorÃ½ pridal objekt'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreatedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.label : 'VytvorenÃ© o'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno referenta, ktorÃ½ zmenil objekt'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDate : Date;
  @sap.label : 'Äas zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeTime : Time;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedDateTime : DateTime;
} actions {
  action A_InspectionSubsetTrigger_valuation() returns API_INSPECTIONLOT_SRV_0001.A_InspectionSubset;
};

@cds.external : true
@cds.persistence.skip : true
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ÃÄtovania zÃ¡sob'
entity API_INSPECTIONLOT_SRV_0001.A_InspLotMatlDocItem {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­taÄ'
  @sap.quickinfo : 'InternÃ½ ÄÃ­taÄ pre objekty DB'
  key InspLotMatlDocItem : String(6) not null;
  @sap.unit : 'InspLotMatlDocItmQtyUnit'
  @sap.label : 'MnoÅ¾stvo v jednotke zadania'
  @sap.quickinfo : 'MnoÅ¾stvo v MJ zadÃ¡v.mnoÅ¾stva'
  InspLotQtyPosted : Decimal(13, 3);
  @sap.label : 'MJ zadÃ¡vanÃ©ho mnoÅ¾stva'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  @sap.semantics : 'unit-of-measure'
  InspLotMatlDocItmQtyUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡vrh ÃºÄtovania RP'
  @sap.quickinfo : 'NÃ¡vrh ÃºÄtovania v RP'
  UsageDecisionStockType : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  StorageLocation : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PrijÃ­majÃºci materiÃ¡l'
  InspLotMaterialPostedTo : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å arÅ¾a preskladnenia'
  InspLotBatchTransferredTo : String(10);
  @sap.label : 'Text'
  @sap.quickinfo : 'Text poloÅ¾ky'
  MaterialDocumentItemText : String(50);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ReferenÄnÃ½ druh'
  @sap.quickinfo : 'Druh odkazu medzi kontr.dÃ¡vkou a materiÃ¡l.dokladom'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspLotMatlDocItemType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mater.doklad'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lovÃ©ho dokladu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  MaterialDocument : String(10);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Rok mater.dokladu'
  @sap.quickinfo : 'Rok materiÃ¡lovÃ©ho dokladu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  MaterialDocumentYear : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PoloÅ¾ka mater.dokl.'
  @sap.quickinfo : 'PoloÅ¾ka v materiÃ¡lovom doklade'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  MaterialDocumentItem : String(4);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zadania'
  @sap.quickinfo : 'DeÅ zadania ÃºÄtovnÃ©ho dokladu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  ChangedDateTime : DateTime;
  to_InspLotMatlDocItmSrlNmbr : Association to many API_INSPECTIONLOT_SRV_0001.A_InspLotMatlDocItmSrlNmbr {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'SÃ©riovÃ© ÄÃ­sla pre ÃºÄtovanie zÃ¡sob'
entity API_INSPECTIONLOT_SRV_0001.A_InspLotMatlDocItmSrlNmbr {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­taÄ'
  @sap.quickinfo : 'InternÃ½ ÄÃ­taÄ pre objekty DB'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key InspLotMatlDocItem : String(6) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vybavenie'
  @sap.quickinfo : 'ÄÃ­slo vybavenia'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  key Equipment : String(18) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'SÃ©riovÃ© ÄÃ­slo'
  SerialNumber : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ReferenÄnÃ½ druh'
  @sap.quickinfo : 'Druh odkazu medzi kontr.dÃ¡vkou a materiÃ¡l.dokladom'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspLotMatlDocItemType : String(1);
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'SÃ©riovÃ© ÄÃ­sla kontrolovanej dÃ¡vky'
entity API_INSPECTIONLOT_SRV_0001.A_InspLotSerialNumber {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'SÃ©riovÃ© ÄÃ­slo'
  key SerialNumber : String(18) not null;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Rozhodnutie o pouÅ¾itÃ­'
entity API_INSPECTIONLOT_SRV_0001.A_InspLotUsageDecision {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ rozhod.o pouÅ¾itÃ­'
  @sap.quickinfo : 'Znak: DÃ¡vka v KK, Äiast.dÃ¡vka, jednotl.kus, takt'
  InspLotUsageDecisionLevel : String(1);
  @sap.label : 'UkazovateÄ¾ kvality'
  InspectionLotQualityScore : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KatalÃ³g'
  InspLotUsageDecisionCatalog : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  SelectedCodeSetPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VybranÃ¡ mnoÅ¾ina RoP'
  @sap.quickinfo : 'VybranÃ¡ mnoÅ¾ina rozhodnutia o pouÅ¾itÃ­'
  InspLotUsgeDcsnSelectedSet : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov rozhodnutia o pouÅ¾itÃ­'
  InspLotUsageDecisionCodeGroup : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d rozh.o pouÅ¾itÃ­'
  @sap.quickinfo : 'KÃ³d rozhodnutia o pouÅ¾itÃ­'
  InspectionLotUsageDecisionCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodn.dyn.modif.'
  @sap.quickinfo : 'Vyhodnot.dynam.modifikÃ¡cie podÄ¾a princÃ­pu najhorÅ¡.prÃ­padu'
  InspLotUsgeDcsnDynValuation : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodnotenie kÃ³du'
  InspLotUsageDecisionValuation : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡slednÃ¡ akcia'
  InspLotUsgeDcsnFollowUpAction : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ vykonal'
  InspectionLotUsageDecidedBy : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'Rozhod.o pouÅ¾itÃ­ vykonanÃ© dÅa'
  @sap.quickinfo : 'DÃ¡tum zaznamenania rozhodnutia o pouÅ¾itÃ­'
  InspectionLotUsageDecidedOn : Date;
  @sap.label : 'Äas vykonania rozhodnutia o pouÅ¾itÃ­'
  InspLotUsageDecisionTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ zmenil'
  InspLotUsageDecisionChangedBy : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny rozhodnutia o pouÅ¾itÃ­'
  InspLotUsageDecisionChangedOn : Date;
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ zmenenÃ© o'
  @sap.quickinfo : 'Äas zmeny rozhodnutia o pouÅ¾itÃ­'
  InspLotUsgeDcsnChangedTime : Time;
  @sap.label : 'Rozhodnutie o pouÅ¾itÃ­ mÃ¡ dlhÃ½ text'
  InspLotUsgeDcsnHasLongText : Boolean;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  ChangedDateTime : DateTime;
};

@cds.external : true
@cds.persistence.skip : true
@sap.creatable : 'false'
@sap.updatable : 'false'
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'AtribÃºty kontroly kontrolnÃ½ch bodov'
entity API_INSPECTIONLOT_SRV_0001.A_InspSampleCharacteristic {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AtribÃºt kontroly'
  @sap.quickinfo : 'ÄÃ­slo atribÃºtu kontroly'
  key InspectionCharacteristic : String(4) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­slo vzorky'
  key InspectionSubsetInternalID : String(6) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stat.Å¡td.hodn.'
  @sap.quickinfo : 'Status zÃ¡znamu Å¡tandardnej hodnoty'
  InspectionCharacteristicStatus : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'RegulaÄnÃ½ diagram'
  @sap.quickinfo : 'ÄÃ­slo regulaÄnÃ©ho diagramu'
  QualityControlChart : String(12);
  @sap.label : 'PoÄet prijatÃ­'
  InspSampleAcceptanceNumber : Integer;
  @sap.label : 'PoÄet zamietnutÃ­'
  InspSampleRejectionNumber : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pravidlo vyhodn.'
  InspSampleValuationRule : String(2);
  @sap.label : 'Na kontrolu'
  @sap.quickinfo : 'Rozsah vzoriek na kontrolu'
  InspectionSampleSize : Integer;
  @sap.display.format : 'NonNegative'
  @sap.label : 'StupeÅ kontroly'
  InspLotDynRuleStage : String(4);
  @sap.display.format : 'NonNegative'
  @sap.label : 'PrÃ­snosÅ¥ kontroly'
  InspectionSeverity : String(3);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  InspSubsetCharcCreationDate : Date;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedDateTime : DateTime;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'SumarizovanÃ½ vÃ½sledok kontroly pre kontrolnÃ½ bod'
entity API_INSPECTIONLOT_SRV_0001.A_InspSampleResult {
  @sap.display.format : 'NonNegative'
  @sap.label : 'Kontr.dÃ¡vka'
  @sap.quickinfo : 'ÄÃ­slo kontrolovanej dÃ¡vky'
  key InspectionLot : String(12) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AktuÃ¡l.ÄÃ­slo uzla'
  @sap.quickinfo : 'AktuÃ¡lne ÄÃ­slo uzla z ÄÃ­taÄa zÃ¡kaziek'
  key InspPlanOperationInternalID : String(8) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'AtribÃºt kontroly'
  @sap.quickinfo : 'ÄÃ­slo atribÃºtu kontroly'
  key InspectionCharacteristic : String(4) not null;
  @sap.display.format : 'NonNegative'
  @sap.label : 'Äiastk.vzorka'
  @sap.quickinfo : 'ÄÃ­slo Äiastkovej vzorky'
  key InspectionSubsetInternalID : String(6) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'KontrolÃ³r'
  @sap.quickinfo : 'Meno kontrolÃ³ra'
  Inspector : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status'
  @sap.quickinfo : 'Status zÃ¡znamu vÃ½sledkov'
  InspectionResultStatus : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PÃ´vod dÃ¡t'
  @sap.quickinfo : 'PÃ´vod dÃ¡t vÃ½sledkov'
  InspectionResultOrigin : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zaÄ.kontroly'
  @sap.quickinfo : 'DÃ¡tum zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartDate : Date;
  @sap.label : 'Äas zaÄatia kontroly'
  @sap.quickinfo : 'Äas zaÄatia v miest.Äas.pÃ¡sme kontroly'
  InspectionStartTime : Time;
  @sap.display.format : 'Date'
  @sap.label : 'UkonÄenie kontroly'
  @sap.quickinfo : 'DÃ¡tum ukonÄenia v miest.Äas.pÃ¡sme kontroly'
  InspectionEndDate : Date;
  @sap.label : 'Äas ukonÄ.kontroly'
  @sap.quickinfo : 'Äas ukonÄenia miest.Äasov.pÃ¡sma kontroly'
  InspectionEndTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'AtribÃºt'
  @sap.quickinfo : 'AtribÃºt zÃ¡zn.vÃ½sledkov (platnÃ½, neplatnÃ½...)'
  InspectionResultAttribute : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vyhodnot.'
  @sap.quickinfo : 'Vyhodnotenie vÃ½sledku kontroly'
  InspectionValuationResult : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'StrednÃ¡ hodnota'
  @sap.quickinfo : 'AritmetickÃ¡ strednÃ¡ hodnota platnÃ½ch namer.hodnÃ´t (formÃ¡t.)'
  InspResultFrmtdMeanValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultHasMeanValue : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Maxim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MaximÃ¡lna hodnota platnÃ½ch nameranÃ½ch hodnÃ´t - formÃ¡tovanÃ¡'
  InspResultFrmtdMaximumValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultHasMaximumValue : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Minim.platnÃ¡ hodnota'
  @sap.quickinfo : 'MinimÃ¡l.hodnota platnÃ½ch nameranÃ½ch hodnÃ´t (formÃ¡tov.)'
  InspResultFrmtdMinimumValue : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NeiniciÃ¡lna'
  @sap.quickinfo : 'Ak je hodnota nastavenÃ¡, je neiniciÃ¡lna'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspResultHasMinimumValue : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OriginÃ¡l.hodnota'
  @sap.quickinfo : 'OriginÃ¡l.hodnota pred spracovanÃ­m zadania'
  InspectionResultOriginalValue : String(25);
  @sap.label : 'SkontrolovanÃ©'
  @sap.quickinfo : 'PoÄet kontrolov.jednotiek vzoriek'
  InspResultValidValuesNumber : Integer;
  @sap.label : 'Zaznam.'
  @sap.quickinfo : 'PoÄ.zaznamenanÃ½ch jednotiek vzoriek'
  InspResultNmbrOfRecordedRslts : Integer;
  @sap.label : 'Popis kontroly pre vzorovÃ½ vÃ½sledok'
  InspectionResultText : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DlhÃ½ text'
  @sap.quickinfo : 'DlhÃ½ text k atribÃºtu plÃ¡nu kontroly existuje'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionResultHasLongText : String(1);
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  Language : String(2);
  @sap.label : 'DoplnkovÃ¡ informÃ¡cia'
  @sap.quickinfo : 'VÅ¡eobecnÃ© informÃ¡cie'
  InspRsltFreeDefinedTestEquip : String(18);
  @sap.label : 'PoÄet pod'
  @sap.quickinfo : 'PoÄet nameranÃ½ch hodnÃ´t pod toleranÄnÃ½m intervalom'
  InspRsltBelowToleranceValsNmbr : Integer;
  @sap.label : 'PoÄet nad'
  @sap.quickinfo : 'PoÄet nameranÃ½ch hodnÃ´t nad toleranÄnÃ½m intervalom'
  InspRsltAboveToleranceValsNmbr : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Podiel nad'
  @sap.quickinfo : 'OdhadovanÃ½ podiel nad toleraÄnÃ½m intervalom (formÃ¡tov.)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltFrmtdAbvTolFraction : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Podiel pod'
  @sap.quickinfo : 'OdhadovanÃ½ podiel pod toleranÄnÃ½m intervalom (formÃ¡tov.)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspRsltFrmtdBelowTolFraction : String(22);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OdchÃ½lka'
  @sap.quickinfo : 'OdchÃ½lka platnÃ½ch nameranÃ½ch hodnÃ´t (formÃ¡tov.)'
  InspResultFrmtdVariance : String(22);
  @sap.label : 'ChybnÃ©'
  @sap.quickinfo : 'PoÄet chybnÃ½ch jednotiek vzoriek'
  InspRsltNonconformingValsNmbr : Integer;
  @sap.label : 'PoÄet chÃ½b'
  @sap.quickinfo : 'PoÄet zistenÃ½ch chÃ½b'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  InspectionNumberOfDefects : Integer;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  CharacteristicAttributeCodeGrp : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup2 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup3 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup4 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina kÃ³dov'
  InspectionResultCodeGroup5 : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  CharacteristicAttributeCode : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode2 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode3 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode4 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d'
  InspectionResultCode5 : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  CharacteristicAttributeCatalog : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog2 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog3 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog4 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh katalÃ³gu'
  @sap.quickinfo : 'Druh katalÃ³gu prirad.skupiny kÃ³dov alebo vÃ½berovej mnoÅ¾iny'
  InspectionResultCatalog5 : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Autor dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreatedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vytvor.'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.label : 'Äas'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas vytvorenia dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationTime : Time;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno pouÅ¾Ã­vateÄ¾a, ktorÃ½ naposledy zmenil dÃ¡tovÃ½ zÃ¡znam'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum zmeny'
  @sap.quickinfo : 'SystÃ©movÃ½ dÃ¡tum zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDate : Date;
  @odata.Type : 'Edm.DateTimeOffset'
  @sap.label : 'KrÃ¡t.forma vyzn.Äasu'
  @sap.quickinfo : 'VyznaÄenie Äasu UTC v krÃ¡tkej forme (RRRRMMTThhmmss)'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedDateTime : DateTime;
  @sap.label : 'Äas'
  @sap.quickinfo : 'SystÃ©movÃ½ Äas zmeny dÃ¡tovÃ©ho zÃ¡znamu'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  ChangedTime : Time;
};

