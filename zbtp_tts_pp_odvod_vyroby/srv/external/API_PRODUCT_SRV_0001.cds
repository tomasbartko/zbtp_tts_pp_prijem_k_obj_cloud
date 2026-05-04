/* checksum : 01f7b1ee3016c38912ae31e612afca60 */
@cds.external : true
@m.IsDefaultEntityContainer : 'true'
@sap.supported.formats : 'atom json xlsx'
service API_PRODUCT_SRV_0001 {};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Produkt'
entity API_PRODUCT_SRV_0001.A_Product {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ produktu'
  ProductType : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'StatProdNadRÃ¡mZÃ¡vodu'
  @sap.quickinfo : 'Status produktu nad rÃ¡mec zÃ¡vodu'
  CrossPlantStatus : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnÃ© od'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho je platnÃ½ status mat. nad rÃ¡mec zÃ¡vodu'
  CrossPlantStatusValidityDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'ZaloÅ¾enÃ© dÅa'
  @sap.quickinfo : 'DÃ¡tum vytvorenia'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vytvoril'
  @sap.quickinfo : 'Meno referenta, ktorÃ½ pridal objekt'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreatedByUser : String(12);
  @sap.display.format : 'Date'
  @sap.label : 'PoslednÃ¡ zmena'
  @sap.quickinfo : 'DÃ¡tum poslednej zmeny'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zmenil'
  @sap.quickinfo : 'Meno referenta, ktorÃ½ zmenil objekt'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangedByUser : String(12);
  @odata.Type : 'Edm.DateTimeOffset'
  @odata.Precision : 7
  @sap.label : 'PoslednÃ¡ zmena'
  @sap.quickinfo : 'VyznaÄenie Äasu zmeny'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  LastChangeDateTime : Timestamp;
  @sap.label : 'OznaÄenÃ© na vÃ½maz'
  @sap.quickinfo : 'Znak vÃ½mazu'
  IsMarkedForDeletion : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'StarÃ© ÄÃ­slo produktu'
  ProductOldID : String(40);
  @sap.unit : 'WeightUnit'
  @sap.label : 'Hmotn.brutto'
  GrossWeight : Decimal(13, 3);
  @sap.label : 'Objedn.mer.jednotka'
  @sap.quickinfo : 'ObjednÃ¡vacia mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  PurchaseOrderQuantityUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zdroj odberu'
  SourceOfSupply : String(1);
  @sap.label : 'Jednotka hmotnosti'
  @sap.quickinfo : 'Jedn.hmotnosti'
  @sap.semantics : 'unit-of-measure'
  WeightUnit : String(3);
  @sap.unit : 'WeightUnit'
  @sap.label : 'Hmotn.netto'
  NetWeight : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tÃ¡t/regiÃ³n pÃ´vodu'
  @sap.quickinfo : 'Å tÃ¡t/regiÃ³n pÃ´vodu materiÃ¡lu (pÃ´vod IHK)'
  CountryOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Konkurent'
  CompetitorID : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov'
  ProductGroup : String(9);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÅ¡eobSkupTypPoloÅ¾'
  @sap.quickinfo : 'VÅ¡eobecnÃ¡ skupina typov poloÅ¾iek'
  ItemCategoryGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Hierarchia prod.'
  @sap.quickinfo : 'Hierarchia produktov'
  ProductHierarchy : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kateg.'
  Division : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VariabilnÃ¡ OMJ'
  @sap.quickinfo : 'VariabilnÃ¡ objednÃ¡vacia MJ aktÃ­vna'
  VarblPurOrdUnitIsActive : String(1);
  @sap.label : 'Jednotka objemu'
  @sap.semantics : 'unit-of-measure'
  VolumeUnit : String(3);
  @sap.unit : 'VolumeUnit'
  @sap.label : 'Objem'
  MaterialVolume : Decimal(13, 3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'ANP Code'
  ANPCode : String(9);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZnaÄka'
  Brand : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Pravidlo obstarania'
  ProcurementRule : String(1);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnÃ© od'
  @sap.quickinfo : 'DÃ¡tum platnÃ½ od'
  ValidityStartDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ¡ ÃºroveÅ'
  LowLevelCode : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'HromadnÃ½ materiÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu hromadnÃ©ho materiÃ¡lu pri mater.prepacku'
  ProdNoInGenProdInPrepackProd : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil sÃ©riov.ÄÃ­sla'
  @sap.quickinfo : 'Profil sÃ©riovÃ©ho ÄÃ­sla'
  SerialIdentifierAssgmtProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VeÄ¾kosÅ¥/rozmer'
  SizeOrDimensionText : String(32);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OznaÄenie normy'
  @sap.quickinfo : 'OznaÄenie normy (napr.DIN)'
  IndustryStandardName : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'GTIN'
  @sap.quickinfo : 'Global Trade Item Number (EAN/UPC/GTIN)'
  ProductStandardID : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ EAN'
  @sap.quickinfo : 'Typ ÄÃ­sla EAN'
  InternationalArticleNumberCat : String(2);
  @sap.label : 'KonfigurovateÄ¾.'
  @sap.quickinfo : 'Produkt je konfigurovateÄ¾nÃ½'
  ProductIsConfigurable : Boolean;
  @sap.label : 'Vedenie Å¡arÅ¾Ã­'
  @sap.quickinfo : 'Znak pre povinnosÅ¥ vedenia Å¡arÅ¾Ã­'
  IsBatchManagementRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Ext.skup.produktov'
  @sap.quickinfo : 'ExternÃ¡ skupina produktov'
  ExternalProductGroup : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KP nad rÃ¡m.zÃ¡vodu'
  @sap.quickinfo : 'Produkt konfigurovateÄ¾nÃ½ nad rÃ¡mec zÃ¡vodu'
  CrossPlantConfigurableProduct : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÃroveÅ serializÃ¡cie'
  @sap.quickinfo : 'ÃroveÅ jednoznaÄnosti pre sÃ©riovÃ© ÄÃ­slo'
  SerialNoExplicitnessLevel : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­s.dielov vÃ½robcu'
  @sap.quickinfo : 'ÄÃ­slo dielu vÃ½robcu'
  ProductManufacturerNumber : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robca'
  @sap.quickinfo : 'ÄÃ­slo vÃ½robcu'
  ManufacturerNumber : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil diel.vÃ½r.'
  @sap.quickinfo : 'Profil dielov vÃ½robcu'
  ManufacturerPartProfile : String(4);
  @sap.label : 'QM v obstaranÃ­-akt.'
  @sap.quickinfo : 'QM v obstaranÃ­ - aktÃ­vne'
  QltyMgmtInProcmtIsActive : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Odvetvie'
  IndustrySector : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­slo zmeny'
  ChangeNumber : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stav revÃ­zie'
  MaterialRevisionLevel : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak manipulÃ¡cie'
  HandlingIndicator : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad - sk.materiÃ¡lu'
  @sap.quickinfo : 'Sklad - skup.materiÃ¡lu'
  WarehouseProductGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad.podmienka'
  @sap.quickinfo : 'Skladovacia podmienka'
  WarehouseStorageCondition : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tandardnÃ½ typ MJ'
  @sap.quickinfo : 'Å tandard.typ manipulaÄnej jednotky'
  StandardHandlingUnitType : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil sÃ©riov.ÄÃ­sla'
  @sap.quickinfo : 'Profil sÃ©riovÃ©ho ÄÃ­sla'
  SerialNumberProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil Ãºpravy'
  AdjustmentProfile : String(3);
  @sap.label : 'PreferovanÃ¡ MJ'
  @sap.quickinfo : 'PreferovanÃ¡ alternatÃ­vna mer.jednotka pre skladovÃ© operÃ¡cie'
  @sap.semantics : 'unit-of-measure'
  PreferredUnitOfMeasure : String(3);
  @sap.label : 'Riziko krÃ¡deÅ¾e'
  IsPilferable : Boolean;
  @sap.label : 'Rel.pre nebezp.lÃ¡t.'
  @sap.quickinfo : 'RelevantnÃ© pre nebezpeÄnÃº lÃ¡tku'
  IsRelevantForHzdsSubstances : Boolean;
  @sap.label : 'Doba karantÃ©ny'
  QuarantinePeriod : Decimal(3, 0);
  @sap.label : 'ÄasovÃ¡ jednotka'
  @sap.quickinfo : 'ÄasovÃ¡ jednotka pre dobu karantÃ©ny'
  @sap.semantics : 'unit-of-measure'
  TimeUnitForQuarantinePeriod : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skup.kontr.kvality'
  @sap.quickinfo : 'Skupina kontroly kvality'
  QualityInspectionGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina oprÃ¡vnenÃ­'
  AuthorizationGroup : String(4);
  @sap.label : 'Znak CAD'
  DocumentIsCreatedByCAD : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ manip.jedn.'
  HandlingUnitType : String(4);
  @sap.label : 'Vlast.hmotn.var.'
  @sap.quickinfo : 'VlastnÃ¡ hmotnosÅ¥ variabilnÃ¡'
  HasVariableTareWeight : Boolean;
  @sap.unit : 'UnitForMaxPackagingDimensions'
  @sap.label : 'Max.dÄºÅ¾ka balenia'
  @sap.quickinfo : 'MaximÃ¡lna dÄºÅ¾ka balenia pomoc.prostr.balenia'
  MaximumPackagingLength : Decimal(15, 3);
  @sap.unit : 'UnitForMaxPackagingDimensions'
  @sap.label : 'Max.Å¡Ã­rka balenia'
  @sap.quickinfo : 'MaximÃ¡lna povolenÃ¡ Å¡Ã­rka balenia pre pomoc.prostr.balenia'
  MaximumPackagingWidth : Decimal(15, 3);
  @sap.unit : 'UnitForMaxPackagingDimensions'
  @sap.label : 'Max.vÃ½Å¡ka balenia'
  @sap.quickinfo : 'MaximÃ¡lna vÃ½Å¡ka balenia pomoc.prostr.balenia'
  MaximumPackagingHeight : Decimal(15, 3);
  @sap.label : 'MernÃ¡ jednotka'
  @sap.quickinfo : 'MernÃ¡ jednotka pre maximÃ¡lnu dÄºÅ¾ku/Å¡Ã­rku/vÃ½Å¡ku obalu'
  @sap.semantics : 'unit-of-measure'
  UnitForMaxPackagingDimensions : String(3);
  to_Description : Association to many API_PRODUCT_SRV_0001.A_ProductDescription {  };
  to_Plant : Association to many API_PRODUCT_SRV_0001.A_ProductPlant {  };
  to_ProductBasicText : Association to many API_PRODUCT_SRV_0001.A_ProductBasicText {  };
  to_ProductInspectionText : Association to many API_PRODUCT_SRV_0001.A_ProductInspectionText {  };
  to_ProductProcurement : Association to API_PRODUCT_SRV_0001.A_ProductProcurement {  };
  to_ProductPurchaseText : Association to many API_PRODUCT_SRV_0001.A_ProductPurchaseText {  };
  to_ProductQualityMgmt : Association to API_PRODUCT_SRV_0001.A_ProductQualityMgmt {  };
  to_ProductSales : Association to API_PRODUCT_SRV_0001.A_ProductSales {  };
  to_ProductSalesTax : Association to many API_PRODUCT_SRV_0001.A_ProductSalesTax {  };
  to_ProductStorage : Association to API_PRODUCT_SRV_0001.A_ProductStorage {  };
  to_ProductUnitsOfMeasure : Association to many API_PRODUCT_SRV_0001.A_ProductUnitsOfMeasure {  };
  to_SalesDelivery : Association to many API_PRODUCT_SRV_0001.A_ProductSalesDelivery {  };
  to_Valuation : Association to many API_PRODUCT_SRV_0001.A_ProductValuation {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'ZÃ¡kladnÃ½ text'
entity API_PRODUCT_SRV_0001.A_ProductBasicText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  key Language : String(2) not null;
  @sap.label : 'ZnakovÃ½ reÅ¥azec'
  @sap.heading : ''
  LongText : LargeString;
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Popis produktu'
entity API_PRODUCT_SRV_0001.A_ProductDescription {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  key Language : String(2) not null;
  @sap.label : 'Popis produktu'
  ProductDescription : String(40);
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Text kontroly'
entity API_PRODUCT_SRV_0001.A_ProductInspectionText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  key Language : String(2) not null;
  @sap.label : 'ZnakovÃ½ reÅ¥azec'
  @sap.heading : ''
  LongText : LargeString;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ÃÄtovnÃ¡ kniha materiÃ¡lu - ÃºÄet'
entity API_PRODUCT_SRV_0001.A_ProductMLAccount {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Okruh ocenenia'
  key ValuationArea : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh ocenenia'
  key ValuationType : String(10) not null;
  @sap.label : 'Mena/ocenenie'
  @sap.quickinfo : 'Typ externej meny a nÃ¡hÄ¾ad ocenenia'
  key CurrencyRole : String(2) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadenie ceny'
  @sap.quickinfo : 'Znak riadenia ceny'
  ProductPriceControl : String(1);
  @sap.label : 'CenovÃ¡ jednotka'
  PriceUnitQty : Decimal(5, 0);
  @sap.unit : 'Currency'
  @sap.label : 'Per.zÃºÄt.cena'
  @sap.quickinfo : 'PeriodickÃ¡ zÃºÄtovacia cena'
  MovingAveragePrice : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'Å tandardnÃ¡ cena'
  StandardPrice : Decimal(12, 3);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'Ceny ÃºÄtovnej knihy materiÃ¡lu'
entity API_PRODUCT_SRV_0001.A_ProductMLPrices {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Okruh ocenenia'
  key ValuationArea : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh ocenenia'
  key ValuationType : String(10) not null;
  @sap.label : 'Mena/ocenenie'
  @sap.quickinfo : 'Typ externej meny a nÃ¡hÄ¾ad ocenenia'
  key CurrencyRole : String(2) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.unit : 'Currency'
  @sap.label : 'BudÃºca cena'
  FuturePrice : Decimal(12, 3);
  @sap.display.format : 'Date'
  @sap.label : 'PlatÃ­ od'
  FuturePriceValidityStartDate : Date;
  @sap.unit : 'Currency'
  @sap.label : 'NÃ¡klady'
  PlannedPrice : Decimal(24, 3);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta zÃ¡vodu'
entity API_PRODUCT_SRV_0001.A_ProductPlant {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina nÃ¡kupu'
  PurchasingGroup : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tÃ¡t/regiÃ³n pÃ´vodu'
  @sap.quickinfo : 'Å tÃ¡t/regiÃ³n pÃ´vodu materiÃ¡lu (pÃ´vod IHK)'
  CountryOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'RegiÃ³n pÃ´vodu'
  @sap.quickinfo : 'RegiÃ³n pÃ´vodu materiÃ¡lu (nepreferenÄnÃ½ pÃ´vod)'
  RegionOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  ProductionInvtryManagedLoc : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status mater.'
  @sap.quickinfo : 'Status materiÃ¡lu Å¡pecifickÃ©ho pre zÃ¡vod'
  ProfileCode : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnÃ© od'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho je platnÃ½ status mater.Å¡pecif.pre zÃ¡vod'
  ProfileValidityStartDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontrola disponibil.'
  @sap.quickinfo : 'KontrolnÃ¡ skupina na kontrolu disponibility'
  AvailabilityCheckType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Variant fiÅ¡k.roka'
  @sap.quickinfo : 'Variant fiÅ¡kÃ¡lneho roka'
  FiscalYearVariant : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak obdobia'
  PeriodType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZiskovÃ© stredisko'
  ProfitCenter : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tatist.Ä.tovaru'
  @sap.quickinfo : 'Å tatistickÃ© ÄÃ­slo tovaru'
  Commodity : String(17);
  @sap.label : 'Doba spracovania PM'
  @sap.quickinfo : 'Doba spracovania pre prÃ­jem materiÃ¡lu v dÅoch'
  GoodsReceiptDuration : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status ÃºdrÅ¾by'
  MaintenanceStatusName : String(15);
  @sap.label : 'Ozn.vÃ½mazu-Ãºrov.zÃ¡v.'
  @sap.quickinfo : 'OznaÄenie materiÃ¡lu na Ãºrovni zÃ¡vodu k vÃ½mazu'
  IsMarkedForDeletion : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ atribÃºt'
  MRPType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disponent'
  MRPResponsible : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak ABC'
  ABCIndicator : String(1);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.veÄ¾k.dÃ¡vky'
  @sap.quickinfo : 'MinimÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MinimumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Max.veÄ¾kosÅ¥ dÃ¡vky'
  @sap.quickinfo : 'MaximÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MaximumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'PevnÃ¡ veÄ¾kosÅ¥ dÃ¡vky'
  FixedLotSizeQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadiaci kÃ³d'
  @sap.quickinfo : 'Riadiaci kÃ³d pre spotrebnÃ© dane v zahraniÄnom obchode'
  ConsumptionTaxCtrlCode : String(16);
  @sap.label : 'SÃºbeÅ¾nÃ½ vÃ½robok'
  IsCoProduct : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'KonfigurovatProdukt'
  @sap.quickinfo : 'KonfigurovateÄ¾nÃ½ produkt'
  ProductIsConfigurable : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sk.stanovenia zÃ¡sob'
  @sap.quickinfo : 'Skupina stanovenia zÃ¡sob'
  StockDeterminationGroup : String(4);
  @sap.unit : 'BaseUnit'
  StockInTransferQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  StockInTransitQuantity : Decimal(13, 3);
  @sap.label : 'ZaÃºÄtov.do zÃ¡soby KK'
  @sap.quickinfo : 'MÃ¡ ÃºÄtovanie do zÃ¡soby v kontrole kvality'
  HasPostToInspectionStock : Boolean;
  @sap.label : 'PoÅ¾NaSprÅ arÅ¾Ã­(zÃ¡vod)'
  @sap.quickinfo : 'Znak poÅ¾iadavky na sprÃ¡vu Å¡arÅ¾Ã­ pre zÃ¡vod'
  IsBatchManagementRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil sÃ©riov.ÄÃ­sla'
  @sap.quickinfo : 'Profil sÃ©riovÃ©ho ÄÃ­sla'
  SerialNumberProfile : String(4);
  @sap.label : 'Neg.zÃ¡soby v zÃ¡vode'
  @sap.quickinfo : 'NegatÃ­vne zÃ¡soby v zÃ¡vode prÃ­pustnÃ©'
  IsNegativeStockAllowed : Boolean;
  @sap.unit : 'BaseUnit'
  GoodsReceiptBlockedStockQty : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riad. konsign.'
  @sap.quickinfo : 'Riadenie konsignÃ¡cie'
  HasConsignmentCtrl : String(1);
  @sap.display.format : 'NonNegative'
  FiscalYearCurrentPeriod : String(4);
  @sap.display.format : 'NonNegative'
  FiscalMonthCurrentPeriod : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh obstarania'
  ProcurementType : String(1);
  @sap.label : 'Vedenie Å¡arÅ¾Ã­'
  @sap.quickinfo : 'Znak vedenia Å¡arÅ¾Ã­ (internÃ½)'
  IsInternalBatchManaged : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l: Typ CFOP'
  ProductCFOPCategory : String(2);
  @sap.label : 'Je rel.pre spotrebnÃº daÅ'
  @sap.quickinfo : 'Znak relevancie spotrebnej dane'
  ProductIsExciseTaxRelevant : Boolean;
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Konfig.materiÃ¡l'
  @sap.quickinfo : 'KonfigurovateÄ¾nÃ½ materiÃ¡l'
  ConfigurableProduct : String(40);
  @sap.label : 'VÃ½daj.mernÃ¡ jednotka'
  @sap.quickinfo : 'VÃ½dajovÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  GoodsIssueUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skup.prepravy mater.'
  @sap.quickinfo : 'Skupina prepravy materiÃ¡lu'
  MaterialFreightGroup : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Refer.materiÃ¡- PÅ'
  @sap.quickinfo : 'ReferenÄnÃ½ materiÃ¡l pre pÃ´vodnÃ© Å¡arÅ¾e'
  OriginalBatchReferenceMaterial : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Vykonanie PÅ'
  @sap.quickinfo : 'Znak pre sprÃ¡vu pÃ´vodnÃ½ch Å¡arÅ¾Ã­'
  OriglBatchManagementIsRequired : String(1);
  @sap.label : 'KritickÃ½ diel'
  @sap.quickinfo : 'Znak: KritickÃ½ diel'
  ProductIsCriticalPrt : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Logist.skup.nÃ¡kladov'
  @sap.quickinfo : 'LogistickÃ¡ skupina nÃ¡kladov pre vÃ½poÄet pracov. vyÅ¥aÅ¾enosti'
  ProductLogisticsHandlingGroup : String(4);
  to_PlantMRPArea : Association to many API_PRODUCT_SRV_0001.A_ProductPlantMRPArea {  };
  to_PlantQualityMgmt : Association to API_PRODUCT_SRV_0001.A_ProductPlantQualityMgmt {  };
  to_PlantSales : Association to API_PRODUCT_SRV_0001.A_ProductPlantSales {  };
  to_PlantStorage : Association to API_PRODUCT_SRV_0001.A_ProductPlantStorage {  };
  to_PlantText : Association to API_PRODUCT_SRV_0001.A_ProductPlantText {  };
  to_ProdPlantInternationalTrade : Association to API_PRODUCT_SRV_0001.A_ProductPlantIntlTrd {  };
  to_ProductPlantCosting : Association to API_PRODUCT_SRV_0001.A_ProductPlantCosting {  };
  to_ProductPlantForecast : Association to API_PRODUCT_SRV_0001.A_ProductPlantForecasting {  };
  to_ProductPlantProcurement : Association to API_PRODUCT_SRV_0001.A_ProductPlantProcurement {  };
  to_ProductSupplyPlanning : Association to API_PRODUCT_SRV_0001.A_ProductSupplyPlanning {  };
  to_ProductWorkScheduling : Association to API_PRODUCT_SRV_0001.A_ProductWorkScheduling {  };
  to_StorageLocation : Association to many API_PRODUCT_SRV_0001.A_ProductStorageLocation {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta kalkulÃ¡cie na Ãºrovni zÃ¡vodu'
entity API_PRODUCT_SRV_0001.A_ProductPlantCosting {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.label : 'SÃºbeÅ¾nÃ½ vÃ½robok'
  IsCoProduct : Boolean;
  @sap.unit : 'BaseUnit'
  @sap.label : 'VeÄ¾.dÃ¡vky pre kalk.'
  @sap.quickinfo : 'VeÄ¾kosÅ¥ dÃ¡vky pre kalkulÃ¡ciu vÃ½robku'
  CostingLotSize : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÄ¾ÃºÄ odchÃ½lky'
  VarianceKey : String(6);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­taÄ skupÃ­n'
  TaskListGroupCounter : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina postupov'
  @sap.quickinfo : 'KÄ¾ÃºÄ skupiny postupov'
  TaskListGroup : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ postupu'
  TaskListType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½robnÃ¡ verzia'
  @sap.quickinfo : 'VÃ½robnÃ¡ verzia urÄenÃ¡ ku kalkulÃ¡cii'
  CostingProductionVersion : String(4);
  @sap.label : 'SÃºb.vÃ½rob.s pev.cen.'
  @sap.quickinfo : 'SÃºbeÅ¾nÃ½ vÃ½robok s pevnou cenou'
  IsFixedPriceCoProduct : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh Å¡peciÃ¡l.obstarania'
  @sap.quickinfo : 'Druh Å¡peciÃ¡lneho obstarania pre kalkulÃ¡ciu'
  CostingSpecialProcurementType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'AlternatÃ­va kusovn.'
  @sap.quickinfo : 'AlternatÃ­va kusovnÃ­ka'
  SourceBOMAlternative : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾itie kusovnÃ­ka'
  ProductBOMUsage : String(1);
  @sap.label : 'NekalkulovaÅ¥'
  ProductIsCostingRelevant : Boolean;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta prognÃ³zy'
entity API_PRODUCT_SRV_0001.A_ProductPlantForecasting {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum do'
  @sap.quickinfo : 'KoneÄ.dÃ¡tum pre refer.materiÃ¡l: Spotreba'
  ConsumptionRefUsageEndDate : Date;
  @sap.label : 'MultiplikÃ¡tor'
  @sap.quickinfo : 'MultiplikÃ¡tor pre mater.na odber pre spotrebu'
  ConsumptionQtyMultiplier : Decimal(4, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Ref.mater.:Spotreba'
  @sap.quickinfo : 'Refer.materiÃ¡l: Spotreba'
  ConsumptionReferenceProduct : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ReferZÃ¡vod: Spotreba'
  @sap.quickinfo : 'ReferenÄnÃ½ zÃ¡vod pre spotrebu'
  ConsumptionReferencePlant : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta medzinÃ¡rodnÃ©ho obchodu'
entity API_PRODUCT_SRV_0001.A_ProductPlantIntlTrd {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tÃ¡t/regiÃ³n pÃ´vodu'
  @sap.quickinfo : 'Å tÃ¡t/regiÃ³n pÃ´vodu produktu'
  CountryOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'RegiÃ³n pÃ´vodu'
  RegionOfOrigin : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadiaci kÃ³d'
  @sap.quickinfo : 'Riadiaci kÃ³d pre spotrebnÃ© dane v zahraniÄnom obchode'
  ConsumptionTaxCtrlCode : String(16);
  @sap.display.format : 'UpperCase'
  @sap.label : 'CAS-RN (farmÃ¡cia)'
  @sap.quickinfo : 'ÄÃ­slo CAS pre farmaceutickÃ© vÃ½robky v zahraniÄnom obchode'
  ProductCASNumber : String(15);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­slo PRODCOM/GP'
  @sap.quickinfo : 'Å tat.vÃ½roby: ÄÃ­slo hlÃ¡senia PRODCOM/GP pre zahr.obchod'
  ProdIntlTradeClassification : String(9);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina Intrastat'
  @sap.quickinfo : 'Skupina materiÃ¡lov pre Intrastat'
  ExportAndImportProductGroup : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta dispoziÄnej oblasti'
entity API_PRODUCT_SRV_0001.A_ProductPlantMRPArea {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod disp.obl.'
  @sap.quickinfo : 'Disp.oblasÅ¥: ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disp.oblasÅ¥'
  key MRPArea : String(10) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ atribÃºt'
  MRPType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disponent'
  MRPResponsible : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disp.skupina'
  @sap.quickinfo : 'DispoziÄnÃ¡ skupina'
  MRPGroup : String(4);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Objedn.hladina'
  @sap.quickinfo : 'ObjednÃ¡vacia hladina'
  ReorderThresholdQuantity : Decimal(13, 3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Horizont fixÃ¡cie'
  PlanningTimeFence : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Met.vÃ½p.veÄ¾k.dÃ¡vky'
  @sap.quickinfo : 'MetÃ³da vÃ½poÄtu veÄ¾kosti dÃ¡vky v plÃ¡novanÃ­ materiÃ¡lov'
  LotSizingProcedure : String(2);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Zaokr.hodnota'
  @sap.quickinfo : 'Zaokr.hodn.objedn.mnoÅ¾stva'
  LotSizeRoundingQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.veÄ¾k.dÃ¡vky'
  @sap.quickinfo : 'MinimÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MinimumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Max.veÄ¾kosÅ¥ dÃ¡vky'
  @sap.quickinfo : 'MaximÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MaximumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Max.skladovÃ¡ zÃ¡soba'
  @sap.quickinfo : 'MaximÃ¡lna skladovÃ¡ zÃ¡soba'
  MaximumStockQuantity : Decimal(13, 3);
  @sap.label : 'Nepodar.konÅ¡.cel.(%)'
  @sap.quickinfo : 'Nepodarok konÅ¡tr.celku v perc.'
  AssemblyScrapPercent : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å peciÃ¡lne obstaranie'
  @sap.quickinfo : 'Druh Å¡peciÃ¡lneho obstarania'
  ProcurementSubType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  @sap.quickinfo : 'PredvolenÃ½ sklad pre externÃ© obstaranie'
  DfltStorageLocationExtProcmt : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PlÃ¡novacÃ­ kalendÃ¡r'
  MRPPlanningCalendar : String(3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'PoistnÃ¡ zÃ¡soba'
  SafetyStockQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil dosahu'
  RangeOfCvrgPrflCode : String(3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Doba Äas.rez.'
  @sap.quickinfo : 'Doba Äasovej rezervy (v prac.dÅoch)'
  SafetyDuration : String(2);
  @sap.unit : 'BaseUnit'
  @sap.label : 'PevnÃ¡ veÄ¾kosÅ¥ dÃ¡vky'
  FixedLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'Currency'
  @sap.label : 'Fix.nÃ¡kl.na VD'
  @sap.quickinfo : 'Fix.nÃ¡klady na VD'
  LotSizeIndependentCosts : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d.sklad.nÃ¡kladov'
  @sap.quickinfo : 'KÃ³d percent skladovacÃ­ch nÃ¡kladov'
  IsStorageCosts : String(1);
  @sap.label : 'Doba taktu'
  RqmtQtyRcptTaktTmeInWrkgDays : Decimal(3, 0);
  @sap.label : 'StupDodÃ¡vPriprav(%)'
  @sap.quickinfo : 'Stup.priprav.dodÃ¡vky'
  SrvcLvl : Decimal(3, 1);
  @sap.label : 'OznaÄenie na vÃ½maz'
  @sap.quickinfo : 'OznaÄ.na vÃ½maz'
  IsMarkedForDeletion : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄasovÃ½ profil'
  @sap.quickinfo : 'Profil obdobia Äasovej rezervy'
  PerdPrflForSftyTme : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Relev.p.disp.'
  @sap.quickinfo : 'RelevantnosÅ¥ dispozÃ­cie pre sekundÃ¡rne potreby'
  IsMRPDependentRqmt : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZnDobyÄasRez'
  @sap.quickinfo : 'Znak doby Äasovej rezervy (s alebo bez doby Äas.rezervy)'
  IsSafetyTime : String(1);
  @sap.label : 'PlÃ¡n.dodacia lehota'
  @sap.quickinfo : 'PlÃ¡n.dod.lehota v dÅoch'
  PlannedDeliveryDurationInDays : Decimal(3, 0);
  @sap.label : 'ZohÄ¾.plÃ¡n.dod.leh.'
  @sap.quickinfo : 'ZohÄ¾adnenie plÃ¡novanej dodacej lehoty dispoziÄnej oblasti'
  IsPlannedDeliveryTime : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ rytmus'
  PlanAndOrderDayDetermination : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil zaokrÃºhlenia'
  @sap.quickinfo : 'Profil zaokrÃºhl.'
  RoundingProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  StorageLocation : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta obstarania'
entity API_PRODUCT_SRV_0001.A_ProductPlantProcurement {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.label : 'Aut.objednÃ¡vka'
  @sap.quickinfo : 'Znak: &quot;AutomatickÃ¡ objednÃ¡vka dovolenÃ¡&quot;'
  IsAutoPurOrdCreationAllowed : Boolean;
  @sap.label : 'Povin.zaraÄovaÄa'
  @sap.quickinfo : 'Znak: PovinnosÅ¥ zaraÄovaÄa'
  IsSourceListRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zdroj odberu'
  SourceOfSupplyCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'JIT DodÃ¡vka'
  @sap.quickinfo : 'JIT PlÃ¡ny dodÃ¡vok'
  ItmIsRlvtToJITDelivSchedules : String(1);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta riadenia kvality'
entity API_PRODUCT_SRV_0001.A_ProductPlantQualityMgmt {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.label : 'Max.doba skladov.'
  @sap.quickinfo : 'Maxim.doba skladovania'
  MaximumStoragePeriod : Decimal(5, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadiaci kÄ¾ÃºÄ QM'
  @sap.quickinfo : 'Riadiaci kÄ¾ÃºÄ pre riadenie kvality v obstarÃ¡vanÃ­'
  QualityMgmtCtrlKey : String(8);
  @sap.display.format : 'UpperCase'
  @sap.label : 'OprÃ¡vn.pre mat.- QM'
  @sap.quickinfo : 'Skupina oprÃ¡vnenÃ­ pre materiÃ¡l pre aktivity v QM'
  MatlQualityAuthorizationGroup : String(6);
  @sap.label : 'ZaÃºÄtov.do zÃ¡soby KK'
  @sap.quickinfo : 'MÃ¡ ÃºÄtovanie do zÃ¡soby v kontrole kvality'
  HasPostToInspectionStock : Boolean;
  @sap.label : 'PovinnosÅ¥ dokument.'
  @sap.quickinfo : 'Znak pre povinnosÅ¥ dokumentÃ¡cie'
  InspLotDocumentationIsRequired : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'CieÄ¾ovÃ½ systÃ©m QM'
  @sap.quickinfo : 'CieÄ¾ovÃ½ systÃ©m QM pre dodÃ¡vateÄ¾a'
  SuplrQualityManagementSystem : String(4);
  @sap.label : 'Interval kontroly'
  @sap.quickinfo : 'Interval aÅ¾ do nasledujÃºcej opakovanej kontroly'
  RecrrgInspIntervalTimeInDays : Decimal(5, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ osvedÄenia'
  ProductQualityCertificateType : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta predaja na Ãºrovni zÃ¡vodu'
entity API_PRODUCT_SRV_0001.A_ProductPlantSales {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'SkupNaklÃ¡d'
  LoadingGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VÃ½mennÃ½ diel'
  ReplacementPartType : String(1);
  @sap.unit : 'BaseUnit'
  @sap.label : 'ZÃ¡kl.mnoÅ¾.'
  @sap.quickinfo : 'ZÃ¡klad.mnoÅ¾.pre plÃ¡novanie kapacÃ­t v expedÃ­cii'
  CapPlanningQuantityInBaseUoM : Decimal(13, 3);
  @sap.label : 'Doba spracovania'
  @sap.quickinfo : 'Doba spracovania expedÃ­cie'
  ProductShippingProcessingTime : Decimal(5, 2);
  @sap.label : 'PrÃ­pravnÃ½ Äas'
  @sap.quickinfo : 'Äas prÃ­pravy na expedÃ­ciu'
  WrkCentersShipgSetupTimeInDays : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontrola disponibil.'
  @sap.quickinfo : 'KontrolnÃ¡ skupina na kontrolu disponibility'
  AvailabilityCheckType : String(2);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta skladu na Ãºrovni zÃ¡vodu'
entity API_PRODUCT_SRV_0001.A_ProductPlantStorage {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak inventÃºry-ÄC'
  @sap.quickinfo : 'Znak inventÃºry pre cyklickÃº inventÃºru'
  InventoryForCycleCountInd : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stup.priprav.dodÃ¡vky'
  @sap.quickinfo : 'StupeÅ pripravenosti dodÃ¡vky SMH /systÃ©m mat.hospodÃ¡rstva/'
  ProvisioningServiceLevel : String(1);
  @sap.label : 'Znak CC fixnÃ½'
  @sap.quickinfo : 'Znak CC je fixnÃ½'
  CycleCountingIndicatorIsFixed : Boolean;
  @sap.label : 'Äas.jednotka'
  @sap.quickinfo : 'Jednotka pre maximÃ¡l.dobu skladovania'
  @sap.semantics : 'unit-of-measure'
  ProdMaximumStoragePeriodUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Uskl./vysk.mat.'
  @sap.quickinfo : 'StratÃ©gia uskladnenia a vyskladnenia materiÃ¡lu'
  WrhsMgmtPtwyAndStkRemovalStrgy : String(1);
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Text k zÃ¡vodu'
entity API_PRODUCT_SRV_0001.A_ProductPlantText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.label : 'ZnakovÃ½ reÅ¥azec'
  @sap.heading : ''
  LongText : LargeString;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ZÃ¡kladnÃ© dÃ¡ta obstarania'
entity API_PRODUCT_SRV_0001.A_ProductProcurement {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.label : 'Objedn.mer.jednotka'
  @sap.quickinfo : 'ObjednÃ¡vacia mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  PurchaseOrderQuantityUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VariabilnÃ¡ OMJ'
  @sap.quickinfo : 'VariabilnÃ¡ objednÃ¡vacia MJ aktÃ­vna'
  VarblPurOrdUnitStatus : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÄ¾ÃºÄ hodnoty nÃ¡kupu'
  @sap.quickinfo : 'KÄ¾ÃºÄ hodnÃ´t nÃ¡kupu'
  PurchasingAcknProfile : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Text nÃ¡kupu'
entity API_PRODUCT_SRV_0001.A_ProductPurchaseText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  key Language : String(2) not null;
  @sap.label : 'ZnakovÃ½ reÅ¥azec'
  @sap.heading : ''
  LongText : LargeString;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ZÃ¡kl.dÃ¡ta riadenia kvality'
entity API_PRODUCT_SRV_0001.A_ProductQualityMgmt {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.label : 'QM v obstaranÃ­-akt.'
  @sap.quickinfo : 'QM v obstaranÃ­ - aktÃ­vne'
  QltyMgmtInProcmtIsActive : Boolean;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ZÃ¡kladnÃ© dÃ¡ta predaja'
entity API_PRODUCT_SRV_0001.A_ProductSales {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'StMatPresLinOdb'
  @sap.quickinfo : 'Status materiÃ¡lu presahujÃºci lÃ­niu odbytu'
  SalesStatus : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnosÅ¥ produktu nad rÃ¡mec lÃ­nie odbytu'
  @sap.quickinfo : 'ZaÄiatok platnosti statusu produktu nad rÃ¡mec lÃ­nie odbytu'
  SalesStatusValidityDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DaÅovÃ¡ klasifikÃ¡cia'
  @sap.quickinfo : 'DaÅovÃ¡ klasifikÃ¡cia pre materiÃ¡l'
  TaxClassification : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina prepravy'
  TransportationGroup : String(4);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta predajnej organizÃ¡cie'
entity API_PRODUCT_SRV_0001.A_ProductSalesDelivery {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'PredajnÃ¡ organizÃ¡cia'
  key ProductSalesOrg : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Cesta odbytu'
  key ProductDistributionChnl : String(2) not null;
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.zÃ¡kazk.mnoÅ¾stvo'
  @sap.quickinfo : 'MinimÃ¡l.zÃ¡kazk.mnoÅ¾.v zÃ¡kl.mernej jednotke'
  MinimumOrderQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ExpediÄnÃ½ zÃ¡vod'
  @sap.quickinfo : 'ExpediÄnÃ½ zÃ¡vod (vlastnÃ½ alebo externÃ½)'
  SupplyingPlant : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina stanov.cien'
  @sap.quickinfo : 'Skupina stanovenia ceny produktu'
  PriceSpecificationProductGroup : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skup.prir.ÃºÄtu mat.'
  @sap.quickinfo : 'Skupina prirad.ÃºÄtu pre materiÃ¡l'
  AccountDetnProductGroup : String(2);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.mnoÅ¾stvo dodÃ¡vky'
  @sap.quickinfo : 'MinimÃ¡lne mnoÅ¾stvo dodÃ¡vky pri spracovanÃ­ dodacieho listu'
  DeliveryNoteProcMinDelivQty : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina typov poloÅ¾.'
  @sap.quickinfo : 'Skupina typov poloÅ¾iek z kmeÅ.sÃºb.materiÃ¡lu'
  ItemCategoryGroup : String(4);
  @sap.label : 'MernÃ¡ jednotka'
  @sap.quickinfo : 'MernÃ¡ jednotka dodÃ¡vky'
  @sap.semantics : 'unit-of-measure'
  DeliveryQuantityUnit : String(3);
  @sap.unit : 'DeliveryQuantityUnit'
  @sap.label : 'MernÃ¡ jedn.dodÃ¡vky'
  @sap.quickinfo : 'MernÃ¡ jednotka dodÃ¡vky'
  DeliveryQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status odbytu'
  @sap.quickinfo : 'Å¡pecifickÃ¡ lÃ­nia odbytu statusu materiÃ¡lu'
  ProductSalesStatus : String(2);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnÃ© od'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho platÃ­ status materiÃ¡lu &quot;Odbyt&quot;'
  ProductSalesStatusValidityDate : Date;
  @sap.label : 'MernÃ¡ jedn.predaja'
  @sap.quickinfo : 'MernÃ¡ jednotka predaja'
  @sap.semantics : 'unit-of-measure'
  SalesMeasureUnit : String(3);
  @sap.label : 'OznKVÃ½m-lÃ­nia odbytu'
  @sap.quickinfo : 'Znak: OznaÄenie k vÃ½mazu materiÃ¡lu na Ãºrovni lÃ­nie odbytu'
  IsMarkedForDeletion : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Hierarchia prod.'
  @sap.quickinfo : 'Hierarchia produktov'
  ProductHierarchy : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov 1'
  FirstSalesSpecProductGroup : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov 2'
  SecondSalesSpecProductGroup : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov 3'
  ThirdSalesSpecProductGroup : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov 4'
  FourthSalesSpecProductGroup : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina produktov 5'
  FifthSalesSpecProductGroup : String(3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Minim.mnoÅ¾.kus.vÃ½r.'
  @sap.quickinfo : 'MinimÃ¡lne mnoÅ¾stvo kusovej vÃ½roby'
  MinimumMakeToOrderOrderQty : Decimal(13, 3);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tat.skup.materiÃ¡lu'
  @sap.quickinfo : 'Å tatist.skup.materiÃ¡lu'
  LogisticsStatisticsGroup : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina bonusov'
  VolumeRebateGroup : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina provÃ­ziÃ­'
  ProductCommissionGroup : String(2);
  @sap.label : 'SkontovateÄ¾nÃ½'
  @sap.quickinfo : 'Znak: SkontovateÄ¾nÃ½'
  CashDiscountIsDeductible : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mat.pre predl.ceny'
  PricingReferenceProduct : String(40);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil zaokrÃºhlenia'
  @sap.quickinfo : 'Profil zaokrÃºhl.'
  RoundingProfile : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina mer.jednot.'
  @sap.quickinfo : 'Skupina mernÃ½ch jednotiek'
  ProductUnitGroup : String(4);
  @sap.label : 'MJP nie je variabil.'
  @sap.quickinfo : 'VariabilnÃ¡ mernÃ¡ jednotka predaja nie je povolenÃ¡'
  VariableSalesUnitIsNotAllowed : Boolean;
  @sap.label : 'AtribÃºt produktu 1'
  @sap.quickinfo : 'ID pre atribÃºt produktu 1'
  ProductHasAttributeID01 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 2'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 2'
  ProductHasAttributeID02 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 3'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 3'
  ProductHasAttributeID03 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 4'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 4'
  ProductHasAttributeID04 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 5'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 5'
  ProductHasAttributeID05 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 6'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 6'
  ProductHasAttributeID06 : Boolean;
  @sap.label : 'AtribÃºtu vÃ½robku 7'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 7'
  ProductHasAttributeID07 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 8'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 8'
  ProductHasAttributeID08 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 9'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 9'
  ProductHasAttributeID09 : Boolean;
  @sap.label : 'AtribÃºt vÃ½robku 10'
  @sap.quickinfo : 'ID pre atribÃºt vÃ½robku 10'
  ProductHasAttributeID10 : Boolean;
  to_SalesTax : Association to many API_PRODUCT_SRV_0001.A_ProductSalesTax {  };
  to_SalesText : Association to many API_PRODUCT_SRV_0001.A_ProductSalesText {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'DÃ¡ta DPH'
entity API_PRODUCT_SRV_0001.A_ProductSalesTax {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å tÃ¡t/regiÃ³n odosl.'
  @sap.quickinfo : 'Å tÃ¡t/regiÃ³n odoslania (z ktorÃ©ho sa tovar odosiela)'
  key Country : String(3) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh daÅ.podmienky'
  @sap.quickinfo : 'Typ daÅovej podmienky (daÅ z predaja, daÅ z prid.hodnoty...)'
  key TaxCategory : String(4) not null;
  key TaxClassification : String(1) not null;
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'Text predaja'
entity API_PRODUCT_SRV_0001.A_ProductSalesText {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'PredajnÃ¡ organizÃ¡cia'
  key ProductSalesOrg : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Cesta odbytu'
  key ProductDistributionChnl : String(2) not null;
  @sap.label : 'JazykovÃ½ kÄ¾ÃºÄ'
  key Language : String(2) not null;
  @sap.label : 'ZnakovÃ½ reÅ¥azec'
  @sap.heading : ''
  LongText : LargeString;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'ZÃ¡kladnÃ© dÃ¡ta skladu'
entity API_PRODUCT_SRV_0001.A_ProductStorage {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad.podmienky'
  @sap.quickinfo : 'Skladovacie podmienky'
  StorageConditions : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'TeplotnÃ¡ podmienka'
  @sap.quickinfo : 'Znak pre teplotnÃº podmienku'
  TemperatureConditionInd : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄÃ­s.nebezpeÄ.lÃ¡tky'
  @sap.quickinfo : 'ÄÃ­slo nebezpeÄnej lÃ¡tky'
  HazardousMaterialNumber : String(40);
  @sap.unit : 'BaseUnit'
  @sap.label : 'MnoÅ¾.prÃ­j.materiÃ¡lu'
  @sap.quickinfo : 'MnoÅ¾stvo: Stanovenie poÄtu sprievodiek na tlaÄ'
  NmbrOfGROrGISlipsToPrintQty : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh etiketovania'
  LabelType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Forma etiketovania'
  LabelForm : String(2);
  @sap.label : 'Zost.min.doba trvan.'
  @sap.quickinfo : 'Min.zost.doba platnosti'
  MinRemainingShelfLife : Decimal(4, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DÃ¡tum vÃ½behu'
  @sap.quickinfo : 'DÃ¡tum minimÃ¡lnej trvanlivosti / dÃ¡tum expirÃ¡cie'
  ExpirationDate : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak obdobia DMT'
  @sap.quickinfo : 'Znak obdobia pre dÃ¡tum minimÃ¡lnej trvanlivosti'
  ShelfLifeExpirationDatePeriod : String(1);
  @sap.label : 'Celk.trvanlivosÅ¥'
  TotalShelfLife : Decimal(4, 0);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta skladu'
entity API_PRODUCT_SRV_0001.A_ProductStorageLocation {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  key StorageLocation : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'SkladovÃ© miesto'
  @sap.quickinfo : 'Skl.miesto'
  WarehouseStorageBin : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Status ÃºdrÅ¾by'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  MaintenanceStatus : String(15);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Blokov.invent.'
  @sap.quickinfo : 'Znak blokovania inventÃºry'
  PhysicalInventoryBlockInd : String(1);
  @sap.display.format : 'Date'
  @sap.label : 'ZaloÅ¾enÃ© dÅa'
  @sap.quickinfo : 'DÃ¡tum vytvorenia'
  @sap.creatable : 'false'
  @sap.updatable : 'false'
  CreationDate : Date;
  @sap.label : 'OznKVÃ½m -Ãºrov.skladu'
  @sap.quickinfo : 'OznaÄenie materiÃ¡lu na Ãºrovni skladu k vÃ½mazu'
  IsMarkedForDeletion : Boolean;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum posl.inventÃºry'
  @sap.quickinfo : 'DÃ¡tum poslednej zaÃºÄtovanej inventÃºry'
  DateOfLastPostedCntUnRstrcdStk : Date;
  @sap.label : 'KorekÄ.koef.zÃ¡sob'
  @sap.quickinfo : 'KorekÄ.koeficient zÃ¡sob'
  InventoryCorrectionFactor : Double;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Obmedzene pouÅ¾iteÄ¾nÃ¡'
  @sap.quickinfo : 'Znak inventÃºry pre obmedzene pouÅ¾iteÄ¾nÃº zÃ¡sobu'
  InvtryRestrictedUseStockInd : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'StavSkl.zÃ¡s.vTR'
  @sap.quickinfo : 'Znak inventÃºry pre stav skladovacÃ­ch zÃ¡sob v tomto roku'
  InvtryCurrentYearStockInd : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡s.v kontr.kval.BR'
  @sap.quickinfo : 'Znak inventÃºry pre zÃ¡sobu v kontr.kvality v sÃºÄasnom roku'
  InvtryQualInspCurrentYrStkInd : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'BlokovanÃ¡ zÃ¡soba'
  @sap.quickinfo : 'Znak inventÃºry pre zablokovanÃº zÃ¡sobu'
  InventoryBlockStockInd : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ObmedzPouÅ¾iteÄ¾nÃ¡'
  @sap.quickinfo : 'Znak inventÃºry pre obmedzene pouÅ¾iteÄ¾.zÃ¡sobu predch.obdobÃ­'
  InvtryRestStockPrevPeriodInd : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'SkladovÃ¡ zÃ¡soba PR'
  @sap.quickinfo : 'Zn.invent.pre stav skladovÃ½ch zÃ¡sob predch.obd.'
  InventoryStockPrevPeriod : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡sob.v KK pred.ob.'
  @sap.quickinfo : 'Znak inventÃºry pre zÃ¡sobu v kontr.kvality predch.obdobia'
  InvtryStockQltyInspPrevPeriod : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'BlokovanÃ¡ zÃ¡soba PO'
  @sap.quickinfo : 'Znak inventÃºry pre zablokovanÃº zÃ¡sobu predch.obdobia'
  HasInvtryBlockStockPrevPeriod : String(3);
  @sap.display.format : 'NonNegative'
  FiscalYearCurrentPeriod : String(4);
  @sap.display.format : 'NonNegative'
  FiscalMonthCurrentPeriod : String(2);
  @sap.display.format : 'NonNegative'
  @sap.label : 'FiÅ¡kÃ¡lny rok aktuÃ¡lnych znakov inventÃºry'
  @sap.heading : ''
  FiscalYearCurrentInvtryPeriod : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Obl.prÃ­p.mat.na odb.'
  @sap.quickinfo : 'OblasÅ¥ prÃ­pravy materiÃ¡lu k odberu pre lean WM'
  LeanWrhsManagementPickingArea : String(3);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta plÃ¡novania obstarania'
entity API_PRODUCT_SRV_0001.A_ProductSupplyPlanning {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.unit : 'BaseUnit'
  @sap.label : 'PevnÃ¡ veÄ¾kosÅ¥ dÃ¡vky'
  FixedLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Max.veÄ¾kosÅ¥ dÃ¡vky'
  @sap.quickinfo : 'MaximÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MaximumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.veÄ¾k.dÃ¡vky'
  @sap.quickinfo : 'MinimÃ¡lna veÄ¾kosÅ¥ dÃ¡vky'
  MinimumLotSizeQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Zaokr.hodnota'
  @sap.quickinfo : 'Zaokr.hodn.objedn.mnoÅ¾stva'
  LotSizeRoundingQuantity : Decimal(13, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Met.vÃ½p.veÄ¾k.dÃ¡vky'
  @sap.quickinfo : 'MetÃ³da vÃ½poÄtu veÄ¾kosti dÃ¡vky v plÃ¡novanÃ­ materiÃ¡lov'
  LotSizingProcedure : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ atribÃºt'
  MRPType : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disponent'
  MRPResponsible : String(3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'PoistnÃ¡ zÃ¡soba'
  SafetyStockQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Min.poist.zÃ¡s.'
  @sap.quickinfo : 'MinimÃ¡lna poistnÃ¡ zÃ¡soba'
  MinimumSafetyStockQuantity : Decimal(13, 3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Horizont fixÃ¡cie'
  PlanningTimeFence : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak ABC'
  ABCIndicator : String(1);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Max.skladovÃ¡ zÃ¡soba'
  @sap.quickinfo : 'MaximÃ¡lna skladovÃ¡ zÃ¡soba'
  MaximumStockQuantity : Decimal(13, 3);
  @sap.unit : 'BaseUnit'
  @sap.label : 'Objedn.hladina'
  @sap.quickinfo : 'ObjednÃ¡vacia hladina'
  ReorderThresholdQuantity : Decimal(13, 3);
  @sap.label : 'PlÃ¡n.dodacia lehota'
  @sap.quickinfo : 'PlÃ¡n.dod.lehota v dÅoch'
  PlannedDeliveryDurationInDays : Decimal(3, 0);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Doba Äas.rez.'
  @sap.quickinfo : 'Doba Äasovej rezervy (v prac.dÅoch)'
  SafetyDuration : String(2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skup.stratÃ©giÃ­'
  @sap.quickinfo : 'Skupina stratÃ©giÃ­ plÃ¡novania'
  PlanningStrategyGroup : String(2);
  @sap.label : 'CelkovÃ¡ doba obnovy'
  @sap.quickinfo : 'CelkovÃ¡ doba obnovy (pracovnÃ© dni)'
  TotalReplenishmentLeadTime : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh obstarania'
  ProcurementType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Å peciÃ¡lne obstaranie'
  @sap.quickinfo : 'Druh Å¡peciÃ¡lneho obstarania'
  ProcurementSubType : String(2);
  @sap.label : 'Nepodar.konÅ¡.cel.(%)'
  @sap.quickinfo : 'Nepodarok konÅ¡tr.celku v perc.'
  AssemblyScrapPercent : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Kontrola disponibil.'
  @sap.quickinfo : 'KontrolnÃ¡ skupina na kontrolu disponibility'
  AvailabilityCheckType : String(2);
  @sap.label : 'Doba spracovania PM'
  @sap.quickinfo : 'Doba spracovania pre prÃ­jem materiÃ¡lu v dÅoch'
  GoodsReceiptDuration : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Disp.skupina'
  @sap.quickinfo : 'DispoziÄnÃ¡ skupina'
  MRPGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  @sap.quickinfo : 'PredvolenÃ½ sklad pre externÃ© obstaranie'
  DfltStorageLocationExtProcmt : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ReÅ¾im zÃºÄtovania'
  ProdRqmtsConsumptionMode : String(1);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Obdobie spotreby: SpÃ¤Å¥'
  @sap.quickinfo : 'Interval spÃ¤tnÃ©ho zÃºÄtovania'
  BackwardCnsmpnPeriodInWorkDays : String(3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Obdobie spotreby: Dopredu'
  FwdConsumptionPeriodInWorkDays : String(3);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ rytmus'
  PlanAndOrderDayDetermination : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil zaokrÃºhlenia'
  @sap.quickinfo : 'Profil zaokrÃºhl.'
  RoundingProfile : String(4);
  @sap.unit : 'Currency'
  @sap.label : 'Fix.nÃ¡kl.na VD'
  @sap.quickinfo : 'Fix.nÃ¡klady na VD'
  LotSizeIndependentCosts : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PlÃ¡novacÃ­ kalendÃ¡r'
  MRPPlanningCalendar : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil dosahu'
  RangeOfCvrgPrflCode : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZnDobyÄasRez'
  @sap.quickinfo : 'Znak doby Äasovej rezervy (s alebo bez doby Äas.rezervy)'
  IsSafetyTime : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ÄasovÃ½ profil'
  @sap.quickinfo : 'Profil obdobia Äasovej rezervy'
  PerdPrflForSftyTme : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Relev.p.disp.'
  @sap.quickinfo : 'RelevantnosÅ¥ dispozÃ­cie pre sekundÃ¡rne potreby'
  IsMRPDependentRqmt : String(1);
  @sap.label : 'Doba vlastnej vÃ½roby'
  InHouseProductionTime : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Nad rÃ¡m.proj.'
  @sap.quickinfo : 'Znak pre materiÃ¡l nad rÃ¡mec projektu'
  ProductIsForCrossProject : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d.sklad.nÃ¡kladov'
  @sap.quickinfo : 'KÃ³d percent skladovacÃ­ch nÃ¡kladov'
  StorageCostsPercentageCode : String(1);
  @sap.label : 'StupDodÃ¡vPriprav(%)'
  @sap.quickinfo : 'Stup.priprav.dodÃ¡vky'
  SrvcLvl : Decimal(3, 1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZmieÅ¡.dispozÃ­cia'
  @sap.quickinfo : 'Znak zmieÅ¡anÃ½ch dispozÃ­ciÃ­'
  MRPAvailabilityType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NÃ¡slednÃ½ materiÃ¡l'
  FollowUpProduct : String(40);
  @sap.label : 'SÃ©riovÃ¡ vÃ½roba aktivovanÃ¡'
  RepetitiveManufacturingIsAllwd : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Jednotl./sÃºhr.'
  @sap.quickinfo : 'Znak pre jednotlivÃ© a sÃºhrnnÃ© potreby'
  DependentRequirementsType : String(1);
  @sap.label : 'SypkÃ½ materiÃ¡l'
  @sap.quickinfo : 'Znak: SypkÃ½ materiÃ¡l'
  IsBulkMaterialComponent : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil sÃ©riovej vÃ½roby'
  RepetitiveManufacturingProfile : String(4);
  @sap.label : 'Doba taktu'
  RqmtQtyRcptTaktTmeInWrkgDays : Decimal(3, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak rozdelenia'
  ForecastRequirementsAreSplit : String(1);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum vÃ½behu'
  EffectiveOutDate : Date;
  @sap.display.format : 'UpperCase'
  @sap.label : 'DispoziÄnÃ½ profil'
  @sap.quickinfo : 'MateriÃ¡l: DispoziÄnÃ½ profil'
  MRPProfile : String(4);
  @sap.label : 'Nepodark.kompon.(%)'
  @sap.quickinfo : 'NepodarkovosÅ¥ komponentov v percentÃ¡ch'
  ComponentScrapInPercent : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Znak vÃ½behu'
  ProductIsToBeDiscontinued : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zhrnutie potrieb'
  @sap.quickinfo : 'Znak pre zhrnutie potrieb'
  ProdRqmtsAreConsolidated : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'RetrogrÃ¡dny odber'
  @sap.quickinfo : 'Znak: RetrogrÃ¡dny odber'
  MatlCompIsMarkedForBackflush : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'NavrhovanÃ¡ OZV'
  @sap.quickinfo : 'NavrhovanÃ¡ OZV v kmeÅ.sÃºbore materiÃ¡lu'
  ProposedProductSupplyArea : String(10);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadenie akcie'
  @sap.quickinfo : 'Riadenie akcie: Spracovanie plÃ¡n.zÃ¡kazky'
  PlannedOrderActionControl : String(2);
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'MernÃ© jednotky'
entity API_PRODUCT_SRV_0001.A_ProductUnitsOfMeasure {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.label : 'AlternatÃ­vna MJ'
  @sap.quickinfo : 'Alternat.mernÃ¡ jedn.k sklad.mernej jednotke'
  @sap.semantics : 'unit-of-measure'
  key AlternativeUnit : String(3) not null;
  @sap.unit : 'BaseUnit'
  @sap.label : 'Jednotky / mnoÅ¾stvo - zÃ¡kl.mernÃ¡ jedn.'
  @sap.quickinfo : 'ÄitateÄ¾ pre prepoÄet na zÃ¡kladnÃ© mernÃ© jednotky'
  QuantityNumerator : Decimal(5, 0);
  @sap.unit : 'AlternativeUnit'
  @sap.label : 'Jednotky / mnoÅ¾stvo - alt.mernÃ¡ jednotka'
  @sap.quickinfo : 'MenovateÄ¾ pre prepoÄet na zÃ¡kladnÃ© mernÃ© jednotky'
  QuantityDenominator : Decimal(5, 0);
  @sap.unit : 'VolumeUnit'
  @sap.label : 'Objem'
  MaterialVolume : Decimal(13, 3);
  @sap.label : 'Jednotka objemu'
  @sap.semantics : 'unit-of-measure'
  VolumeUnit : String(3);
  @sap.unit : 'WeightUnit'
  @sap.label : 'Hmotn.brutto'
  GrossWeight : Decimal(13, 3);
  @sap.label : 'Jednotka hmotnosti'
  @sap.quickinfo : 'Jedn.hmotnosti'
  @sap.semantics : 'unit-of-measure'
  WeightUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d EAN/UPC'
  @sap.quickinfo : 'EurÃ³pske ÄÃ­slo artikla (EAN)'
  GlobalTradeItemNumber : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KategÃ³ria GTIN'
  @sap.quickinfo : 'KategÃ³ria Global Trade Item Number (GTIN)'
  GlobalTradeItemNumberCategory : String(2);
  @sap.unit : 'ProductMeasurementUnit'
  @sap.label : 'DÄºÅ¾ka'
  UnitSpecificProductLength : Decimal(13, 3);
  @sap.unit : 'ProductMeasurementUnit'
  @sap.label : 'Å Ã­rka'
  UnitSpecificProductWidth : Decimal(13, 3);
  @sap.unit : 'ProductMeasurementUnit'
  @sap.label : 'VÃ½Å¡ka'
  UnitSpecificProductHeight : Decimal(13, 3);
  @sap.label : 'Jednotka rozmeru'
  @sap.quickinfo : 'Jednotka pre dÄºÅ¾ku/Å¡Ã­rku/vÃ½Å¡ku'
  @sap.semantics : 'unit-of-measure'
  ProductMeasurementUnit : String(3);
  @sap.label : 'PodriadenÃ¡ mer.jedn.'
  @sap.quickinfo : 'PodriadenÃ¡ mernÃ¡ jednotka v hierarchii balenia'
  @sap.semantics : 'unit-of-measure'
  LowerLevelPackagingUnit : String(3);
  @sap.label : 'Zost.objem po vnor.'
  @sap.quickinfo : 'ZostatkovÃ½ objem po vnorenÃ­ (v percentÃ¡ch)'
  RemainingVolumeAfterNesting : Decimal(3, 0);
  @odata.Type : 'Edm.Byte'
  @sap.label : 'Max.koef.stohovania'
  @sap.quickinfo : 'MaximÃ¡lny koeficient stohovania'
  MaximumStackingFactor : Integer;
  @sap.label : 'VyÅ¥aÅ¾enie kapacity'
  CapacityUsage : Decimal(15, 3);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  to_InternationalArticleNumber : Association to many API_PRODUCT_SRV_0001.A_ProductUnitsOfMeasureEAN {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.content.version : '1'
@sap.label : 'DÃ¡ta GTIN'
entity API_PRODUCT_SRV_0001.A_ProductUnitsOfMeasureEAN {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.label : 'MernÃ¡ jednotka zobr.'
  @sap.quickinfo : 'MernÃ¡ jednotka pre zobr.'
  @sap.semantics : 'unit-of-measure'
  key AlternativeUnit : String(3) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'PoradovÃ© ÄÃ­slo'
  key ConsecutiveNumber : String(5) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'KÃ³d EAN/UPC'
  @sap.quickinfo : 'EurÃ³pske ÄÃ­slo artikla (EAN)'
  ProductStandardID : String(18);
  @sap.display.format : 'UpperCase'
  @sap.label : 'KategÃ³ria GTIN'
  @sap.quickinfo : 'KategÃ³ria Global Trade Item Number (GTIN)'
  InternationalArticleNumberCat : String(2);
  @sap.label : 'Znak hlavn.EAN'
  @sap.quickinfo : 'IndikÃ¡tor: HlavnÃ½ EAN'
  IsMainGlobalTradeItemNumber : Boolean;
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta oblasti ocenenia'
entity API_PRODUCT_SRV_0001.A_ProductValuation {
  @sap.display.format : 'UpperCase'
  @sap.label : 'MateriÃ¡l'
  @sap.quickinfo : 'ÄÃ­slo materiÃ¡lu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Okruh ocenenia'
  key ValuationArea : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh ocenenia'
  key ValuationType : String(10) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Trieda ocenenia'
  ValuationClass : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Stanovenie ceny'
  @sap.quickinfo : 'Stanovenie ceny materiÃ¡lu: Riadenie'
  PriceDeterminationControl : String(1);
  @sap.unit : 'Currency'
  @sap.label : 'Å tandard.cena'
  @sap.quickinfo : 'Å tandardnÃ¡ cena'
  StandardPrice : Decimal(12, 3);
  @sap.label : 'CenovÃ¡ jednotka'
  PriceUnitQty : Decimal(5, 0);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Riadenie ceny'
  InventoryValuationProcedure : String(1);
  @sap.label : 'Ozn.vÃ½mazu-druh ocen'
  @sap.quickinfo : 'OznaÄenie na vÃ½maz pre vÅ¡etky dÃ¡ta materiÃ¡lu druhu ocenenia'
  IsMarkedForDeletion : Boolean;
  @sap.unit : 'Currency'
  @sap.label : 'Pohyb.priem.cena'
  @sap.quickinfo : 'PohyblivÃ¡ priemer.cena/zÃºÄtovacia cena za obdobie'
  MovingAveragePrice : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Typ ocenenia'
  ValuationCategory : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PouÅ¾itie produktu'
  ProductUsageType : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'PÃ´vod produktu'
  ProductOriginType : String(1);
  @sap.label : 'VlastnÃ¡ vÃ½roba'
  IsProducedInhouse : Boolean;
  @sap.display.format : 'NonNegative'
  @sap.label : 'ÄÃ­sKalkVÃ½r'
  @sap.quickinfo : 'ÄÃ­slo kalkulÃ¡cie - kalkulÃ¡cia vÃ½robku'
  ProdCostEstNumber : String(12);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Tr.ocen.projek.zÃ¡s.'
  @sap.quickinfo : 'Trieda ocenenia pre projektovÃº zÃ¡sobu'
  ProjectStockValuationClass : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Tr.oc.zÃ¡s.zÃ¡k.odber.'
  @sap.quickinfo : 'Trieda ocenenia pre zÃ¡sobu na zÃ¡kazku odberateÄ¾a'
  ValuationClassSalesOrderStock : String(4);
  @sap.unit : 'Currency'
  @sap.label : 'PlÃ¡n.cena 1'
  @sap.quickinfo : 'BudÃºca plÃ¡nov.cena 1'
  PlannedPrice1InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'PlÃ¡n.cena 2'
  @sap.quickinfo : 'BudÃºca plÃ¡novanÃ¡ cena 2'
  PlannedPrice2InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'PlÃ¡n.cena 3'
  @sap.quickinfo : 'BudÃºca plÃ¡novanÃ¡ cena 3'
  PlannedPrice3InCoCodeCrcy : Decimal(12, 3);
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum plÃ¡n.ceny1'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho je platnÃ¡ budÃºca plÃ¡novanÃ¡ cena 1'
  FuturePlndPrice1ValdtyDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'Dtm plÃ¡n.ceny 2'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho je platnÃ¡ budÃºca plÃ¡n.cena 2'
  FuturePlndPrice2ValdtyDate : Date;
  @sap.display.format : 'Date'
  @sap.label : 'DÃ¡tum plÃ¡nCeny 3'
  @sap.quickinfo : 'DÃ¡tum, od ktorÃ©ho je platnÃ¡ budÃºca plÃ¡n.cena 3'
  FuturePlndPrice3ValdtyDate : Date;
  @sap.unit : 'BaseUnit'
  @sap.label : 'CenovÃ¡ jednotka'
  @sap.quickinfo : 'CenovÃ¡ jednotka daÅovÃ½ch a obchodnÃ½ch ocenenÃ­'
  TaxBasedPricesPriceUnitQty : Decimal(5, 0);
  @sap.display.format : 'Date'
  @sap.label : 'PoslednÃ¡ zmena ceny'
  @sap.quickinfo : 'DÃ¡tum poslednej zmeny ceny'
  PriceLastChangeDate : Date;
  @sap.unit : 'Currency'
  @sap.label : 'BudÃºca plÃ¡n.cena'
  PlannedPrice : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'PredchÃ¡dz.cena'
  PrevInvtryPriceInCoCodeCrcy : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  to_MLAccount : Association to many API_PRODUCT_SRV_0001.A_ProductMLAccount {  };
  to_MLPrices : Association to many API_PRODUCT_SRV_0001.A_ProductMLPrices {  };
  to_ValuationAccount : Association to API_PRODUCT_SRV_0001.A_ProductValuationAccount {  };
  to_ValuationCosting : Association to API_PRODUCT_SRV_0001.A_ProductValuationCosting {  };
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta ÃºÄtu ocenenia'
entity API_PRODUCT_SRV_0001.A_ProductValuationAccount {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Okruh ocenenia'
  key ValuationArea : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh ocenenia'
  key ValuationType : String(10) not null;
  @sap.unit : 'Currency'
  @sap.label : 'ObchodnÃ¡ cena 1'
  @sap.quickinfo : 'ObchodnÃ¡ cena z ocenenia - stupeÅ 1'
  CommercialPrice1InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'ObchodnÃ¡ cena 2'
  @sap.quickinfo : 'ObchodnÃ¡ cena z ocenenia - stupeÅ 2'
  CommercialPrice2InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'ÃÄtovnÃ¡ cena 3'
  @sap.quickinfo : 'ÃÄtovnÃ¡ cena z ocenenia - stupeÅ 3'
  CommercialPrice3InCoCodeCrcy : Decimal(12, 3);
  @sap.display.format : 'NonNegative'
  @sap.label : 'Ukazov.znÃ­Å¾.hodnoty'
  @sap.quickinfo : 'Najn.hodn.: UkazovateÄ¾ znÃ­Å¾enia hodnoty'
  DevaluationYearCount : String(2);
  @sap.label : 'BudÃºca cena'
  FutureEvaluatedAmountValue : Decimal(12, 3);
  @sap.display.format : 'Date'
  @sap.label : 'PlatnÃ© od'
  @sap.quickinfo : 'ZaÄiatok doby platnosti ceny'
  FuturePriceValidityStartDate : Date;
  @sap.label : 'PRAVDA'
  @sap.quickinfo : 'DÃ¡tovÃ½ prvok pre domÃ©nu BOOLE: TRUE (=''X'') a FALSE (= '' '')'
  IsLIFOAndFIFORelevant : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'LIFO-Pool'
  @sap.quickinfo : 'ÄÃ­slo poolu pre ocenenie LIFO'
  LIFOValuationPoolNumber : String(4);
  @sap.unit : 'Currency'
  @sap.label : 'DaÅovÃ¡ cena 1'
  @sap.quickinfo : 'DaÅovÃ¡ cena z ocenenia - stupeÅ 1'
  TaxPricel1InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'DaÅovÃ¡ cena 2'
  @sap.quickinfo : 'DaÅovÃ¡ cena z ocenenia - stupeÅ 2'
  TaxPrice2InCoCodeCrcy : Decimal(12, 3);
  @sap.unit : 'Currency'
  @sap.label : 'DaÅovÃ¡ cena 3'
  @sap.quickinfo : 'DaÅovÃ¡ cena z ocenenia - stupeÅ 3'
  TaxPrice3InCoCodeCrcy : Decimal(12, 3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Mena'
  @sap.quickinfo : 'KÄ¾ÃºÄ meny'
  @sap.semantics : 'currency-code'
  Currency : String(5);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta kalkulÃ¡cie ocenenia'
entity API_PRODUCT_SRV_0001.A_ProductValuationCosting {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Okruh ocenenia'
  key ValuationArea : String(4) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'Druh ocenenia'
  key ValuationType : String(10) not null;
  @sap.label : 'So Å¡truktÃºrou mnoÅ¾.'
  @sap.quickinfo : 'MateriÃ¡l sa zakalkuluje so Å¡truktÃºrou mnoÅ¾stva'
  IsMaterialCostedWithQtyStruc : Boolean;
  @sap.display.format : 'UpperCase'
  @sap.label : 'PÃ´vod materiÃ¡lu'
  @sap.quickinfo : 'PÃ´vod odobranÃ©ho materiÃ¡lu'
  IsMaterialRelatedOrigin : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina pÃ´vodu'
  @sap.quickinfo : 'Skup.pÃ´vodu ako podradenÃ© Älenenie nÃ¡kl.druhu'
  CostOriginGroup : String(4);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skup.reÅ¾ij.nÃ¡kladov'
  @sap.quickinfo : 'Skupina reÅ¾ijnÃ½ch nÃ¡kladov kalkulÃ¡cie'
  CostingOverheadGroup : String(10);
};

@cds.external : true
@cds.persistence.skip : true
@sap.deletable : 'false'
@sap.content.version : '1'
@sap.label : 'DÃ¡ta plÃ¡novania prÃ¡ce'
entity API_PRODUCT_SRV_0001.A_ProductWorkScheduling {
  @sap.display.format : 'UpperCase'
  @sap.label : 'Produkt'
  @sap.quickinfo : 'ÄÃ­slo produktu'
  key Product : String(40) not null;
  @sap.display.format : 'UpperCase'
  @sap.label : 'ZÃ¡vod'
  key Plant : String(4) not null;
  @sap.unit : 'BaseUnit'
  @sap.label : 'ZÃ¡kl.mnoÅ¾.'
  @sap.quickinfo : 'ZÃ¡kladnÃ© mnoÅ¾stvo'
  MaterialBaseQuantity : Decimal(13, 3);
  @sap.label : 'Neob.nadlim.dodÃ¡v.'
  @sap.quickinfo : 'Znak: NeobmedzenÃ¡ nadlimitnÃ¡ dodÃ¡vka dovolenÃ¡'
  UnlimitedOverDelivIsAllowed : Boolean;
  @sap.label : 'Toler.nadlimit.dod.'
  @sap.quickinfo : 'Hranica tolerancie pre nadlimitnÃº dodÃ¡vku'
  OverDelivToleranceLimit : Decimal(3, 1);
  @sap.label : 'Tol.podkroÄ.dodÃ¡vky'
  @sap.quickinfo : 'Hranica tolerancie podkroÄenej dodÃ¡vky'
  UnderDelivToleranceLimit : Decimal(3, 1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Sklad'
  ProductionInvtryManagedLoc : String(4);
  @sap.label : 'ZÃ¡kl. mernÃ¡ jednotka'
  @sap.quickinfo : 'ZÃ¡kladnÃ¡ mernÃ¡ jednotka'
  @sap.semantics : 'unit-of-measure'
  BaseUnit : String(3);
  @sap.label : 'Doba spracovania'
  ProductProcessingTime : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'VedÃºci vÃ½roby'
  @sap.quickinfo : 'VÃ½robnÃ½ dispeÄer'
  ProductionSupervisor : String(3);
  @sap.label : 'VÃ½robnÃ¡ MJ'
  @sap.quickinfo : 'MernÃ¡ jednotka vÃ½roby'
  @sap.semantics : 'unit-of-measure'
  ProductProductionQuantityUnit : String(3);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Zadanie Å¡arÅ¾e'
  @sap.quickinfo : 'Riadenie obstarania Å¡arÅ¾Ã­ vo vÃ½robnej/procesnej zÃ¡kazke'
  ProdnOrderIsBatchRequired : String(1);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Skupina materiÃ¡lu'
  @sap.quickinfo : 'Skupina materiÃ¡lov pre maticu prechodu'
  TransitionMatrixProductsGroup : String(20);
  @sap.display.format : 'UpperCase'
  @sap.label : 'CelkovÃ½ profil zmen.'
  @sap.quickinfo : 'CelkovÃ½ profil pre zmenovÃº sluÅ¾bu zÃ¡kaziek'
  OrderChangeManagementProfile : String(6);
  @sap.display.format : 'UpperCase'
  @sap.label : 'RetrogrÃ¡dny odber'
  @sap.quickinfo : 'Znak: RetrogrÃ¡dny odber'
  MatlCompIsMarkedForBackflush : String(1);
  @sap.label : 'PrÃ­prÄas'
  @sap.quickinfo : 'Äas prÃ­pr.a zakonÄenia'
  SetupAndTeardownTime : Decimal(5, 2);
  @sap.display.format : 'UpperCase'
  @sap.label : 'Profil riadenia vÃ½roby'
  ProductionSchedulingProfile : String(6);
  @sap.label : 'PrechodnÃ¡ doba'
  TransitionTime : Decimal(5, 2);
};

