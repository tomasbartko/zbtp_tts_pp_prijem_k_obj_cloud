namespace terichem.odvod_vyroby.srv.schema;


type HUSchema {
  IsSample: String;
  HandlingUnitExternalID: String;
  ManufacturingOrder: String;
  Material: String;
  Capacity          : Int16;
  RollCount    : Int16;
  Unit : String ;
  SalesOrder : String;
  SalesOrderItem : String;
  HMPAL_BRUTTO: Decimal(6, 2);
  HMPAL_BRUTTOU : String;
  IsPalletConfirmed : String;
  IsPACKsConfirmed : String;
  IsPalletPosted : String;
  IsShipped: Boolean;
}

type CreatedBatches {
  Material : String;
  Batches  : many String;
}

type ProdOrderConfirmItems {
      ManufacturingOrder: String;
      ManufacturingOrderOperation: String;
      EntryMaterial: String;
      EntryBatch: String;
      FinalMaterial: String;
      FinalBatch: String;
      Quantity: Decimal(13,3);
      ConfirmationGroup : String;
      ConfirmationCount : String;
      StorageLocation: String;
      Error: Boolean;
      Message: array of String;  
}

type CreateLog {
  Head :  Head; 
  Items : many Item;
}

type Head {
  CutID: String(10);                        // ID rezania
  CutType: String(1);                       // Typ rezania
  CutState: String(1);                      // Status rezania
  IsCuttingCancelled: Boolean;
  IsCuttingCancellationDoc: Boolean;
  StornoDocumentNumber: String(10);
  Plant: String(4);                         // Závod
  Operator: String(10);
  EntryMaterial: String(18);                // SAP číslo materiálu
  EntryBatch: String(10);                   // Šarža
  DropNumber: String(1);
  ShiftChange: String(1);                   // Zmena (A/B/C)
  RangeWorkers: String(40);                 // Rozsah pracovníkov alebo popis
  Machine: String(10);                      // Stroj
  CuttingStation: String(20);
  Waste: Decimal(13,3);
  WasteUnit: String(3);
  VarCutLengthIndic: Boolean;
  ReelLength: Decimal(13,3); 
  ReelLengthUnit:String(3);
  IsCuttingWithoutLog: Boolean;
  UnusableWasteWeight: Decimal(13,3); 
  LeftMarginWidth: Decimal(13,3); 
  //TotalQuantity: Decimal(13,3);             // Celkové množstvo (hlavná jednotka)
  //QuantityInEntryUnit: Decimal(13,3);       // Množstvo v zadávacej jednotke
  //ProductionUnit: String(3);                // Jednotka produkcie (napr. KG)
  //QuantityInEntryUnitAlt: Decimal(13,3);    // Alternatívne množstvo v zadávacej jednotke
  //TotalQuantityAlt: Decimal(13,3);          // Celkové množstvo v alternatívnej jednotke
  //ProductionUnitAlt: String(3);             // Alternatívna jednotka (napr. M)
  //FinalMaterial: String(40);                        // Označenie materiálu (voľné pole)
  EWMStorageBinIN: String(20);
  EWMStorageTypeIN:  String(4);
  EWMStorageBinOUT: String(20);
  EWMStorageTypeOUT: String(4);
  EWMWarehouse: String(4);
  EWMStorageType: String(4);
  
  //zvyšok vstupných dát na obrazovke 
  WasteUnprocess: Decimal(13,3);
  LeftoverQuantity: Decimal(13,3);
  NoPostPerform: Boolean;
  EntryRollLeftQuantity: Decimal(13,3);

  Error: Boolean;                       // Chybová hláška
  Message: array of String;   
}
type ProductionOrder {
  CutID: String(10);
  ManufacturingOrder: String(12); 
  IsCuttingCancelled: Boolean;
  IsCuttingCancellationDoc: Boolean;
  CutState: String(1);
  Material: String(10);
  Waste: Decimal(13,3); 
  WasteUnit: String(3);
  ConfirmationGroup: String(10);
  ConfirmationCount: String(8);
  UnusableWasteWeight : Decimal(13,3); 
  IsSemiProductionOrder: Boolean;
  Error: Boolean;
  Message: array of String;  

  //doplnene z UI 
  TotalQuantity: Decimal(13,3);
  QuantityInEntryUnit: Decimal(13,3);
  ProductionUnit: String(3);
  QuantityInEntryUnitAlt: Decimal(13,3);
  TotalQuantityAlt: Decimal(13,3);
  ProductionUnitAlt: String(3);

  MfgOrderConfirmedYieldQty: Decimal(13,3);
  TotalRollCount: Decimal(13,2);
  ReceivedRollCount : Decimal(13,2);
  RollCountUnit: String(2);

  Packaging : Boolean;

  WeightStrrd: Decimal(13,3); //asi pojde preč 
  Weight: Decimal(13,3);
  WeightUnit: String(3);
}


/* type Items {
  CISRAM : String;
  ManufacturingOrder : String;
  FinalMaterial : String;
  KOPER : String;
  SAMKOT: String;
  CRILT : String;
  Hmotnost : Decimal(13,3);
  DlzkaN : Decimal(13,3);
  SirKot: Decimal(13,3);
  HmHrubka  : Decimal(13,3);
  VZPCK: String;
  PCKID : Int16;
  CISPAL : String;
  CHAFI: String;
} */

type ManufacturingOrder {
  ManufacturingOrder : String;
  Material : String;
}
type HandlingUnit {
  HandlingUnitExternalID: String;
  Capacity: Decimal(3, 0);
  Warehouse: String;
  PackagingMaterial: String;
  StorageBin: String;
  ManufacturingOrder: String;
  Material: String;
  Machine: String;
  SalesOrder: String;
  SalesOrderItem: String;
  CuttingWorkstation: String;
  PalletOrder: Int16 ;
  Unit: String;

}

type HandlingUnitItem {
  Product : String;
  Batch : String;
  Warehouse : String;
  HandlingUnitExternalID : String;
  StockItemUUID : String;
  HandlingUnitQuantity : String;
  HandlingUnitQuantityUnit : String;
  HandlingUnitAltUnitOfMeasure : String;
}

type PackID {
      Warehouse: String;
      PackagingMaterial : String;
      StorageBin: String;
      
      ManufacturingOrder: String;
      PackID: String;
      PackFinalPO: Boolean;
      RollSide: String;
      CuttingStation: String;
      HandlingUnit: String;
      PackWeight: Decimal(13, 3);
      PackMeins: String(3);
      RollWidth: Decimal(13, 3);
      RollWidthUnit: String(3);
      PackCapacity: Integer;
      RollCount: Integer;
      ReqRollLength: Decimal(13, 3);
      ReqRollLengthUnit: String(3);
      Machine: String(10);
      FirstRollPackDate: Boolean;
}

type PackKotuce {
  Material: String;
  Batch: String;
  ManufacturingOrder: String;
  PackID: String;
  CutID: String;
  ArmNumber: String;
  RollSide: String;
}

type Item {
  CutID: String(10);
  ArmNumber: String(2);
  ManufacturingOrder: String(12);
  ManufacturingOrderOperation: String(4);
  FinalMaterial: String(18);
  FinalMaterialType: String(10);
  OperationCode: String(1);
  ErrorCode: String(4);
  Sample: Boolean;
  CreateControlBatch: Boolean;
  ControlBatchID: String(12);
  Quantity: Decimal(13,3);
  QuantityUnit: String(3);
  RollLength: Decimal(13,3);
  RollLengthUnit: String(3);
  RollLength_S: Decimal(13,3);
  RollWidth: Decimal(13,3);
  RollWidthUnit: String(3);
  RollWidth_S: Decimal(13,3);
  MicroThickness: Decimal(13,3);
  MicroThicknessUnit: String(3);
  MassThickness: Decimal(13,3);
  MassThicknessUnit: String(3);
  Rupture1: Decimal(13,3);
  Rupture2: Decimal(13,3);
  RuptureUnit: String(3);
  Balanc: String(1);
  Note: String(50);
  HandlingUnit: String(10);
  RollHardnessMax: Decimal(13,3);
  RollHardnessMin: Decimal(13,3);
  RollHardnessX: Decimal(13,3);
  RollHardnessDelta: Decimal(13,3);
  RollHardnessMaxUnit: String(3);
  RollSide: String(1);
  SemiProduct: Boolean;
  PairRoll: String(2);
  ManufacturingOrderPack: String(12);
  PackID: String(10);
  SemiProductCharg: String(10);
  WasteWeight: Decimal(13,3);
  YellowLabel: Boolean;
  DeltaThickness: Decimal(13,3);
  MicrometricThickness: Decimal(13,3);
  CoreWeight: Decimal(13,3);
  IsCuttingCancelled: Boolean;
  IsCuttingCancellationDoc: Boolean;
  CutState: String(1);
  FinalBatch: String(10);
  MaterialDocument: String(10);
  MaterialDocumentYear: String(4);
  ConfirmationGroup: String(10);
  ConfirmationCount: String(8);
  DropDuringCurrentCut: Boolean;
  MoveID: String(10);
  WMMaterialDocument: String(10);
  WMMaterialDocumentYear: String(4);
  StockOrderID: String(10);
  TubeShellBatch: String(10);
  //EWMStorageBin: String(20);
  EWMStorageBinIN: String(20);
  EWMStorageTypeIN:  String(4);
  EWMStorageBinOUT: String(20);
  EWMStorageTypeOUT: String(4); 
  EWMWarehouse: String(4);
//  EWMStorageType: String(4); 
  Plant: String(4);
  Packaging: String(20);             // doplnené pole "balenie"
  EntryMaterial: String(18);         // z BatchInfo.EntryMaterial
  EntryBatch: String(10);            // z BatchInfo.EntryBatch
  StorageLocation: String(4);        // z BatchInfo.StorageLocation
  Error: Boolean;                // chybová hláška
  Message: array of String;              // správa

  ProductionLevel: String(4);
  OperationCodeChangeByUser: Boolean;
  Waste: Decimal(13,3);

  ZOBRAZENIE_KVALITY: Boolean;
  ZOBRAZIT_BALANC: Boolean;
  HandlingUnitNew: String;
  PackIDNew: String;
  DiffVZ: Boolean;
  ManufacturingOrderNew: String;



// Parovačka 
            TargetQuantityInAltvUnit:  Decimal(15,3);
          AlternativeUnit:  String;
          EWMStockType:  String;
          EntitledToDisposeParty:  String;
          EWMStockOwner:  String;
}

type ConfirmationProductionOrder {
Head:  Head;
Items:  array of Item; 
Orders: array of ProductionOrder;
}

type TaskStruc {
  Items : array of EWM_WarehouseTask;
}

type EWM_WarehouseTask  {
    EWMWarehouse                : String(10);
    WarehouseProcessType        : String(10);
    Product                     : String(40);
    Batch                       : String(20);
    TargetQuantityInAltvUnit    : Decimal(15,3);
    AlternativeUnit             : String(3);
    EWMStockType                : String(3);
    EntitledToDisposeParty      : String(20);
    EWMStockOwner               : String(20);
    SourceStorageType           : String(10);
    SourceStorageBin            : String(20);
    DestinationStorageType      : String(10);
    DestinationStorageBin       : String(20);
    Error: Boolean;
    Message: String(50);
}

type MoveItem {
    Product          : String;
    Batch             : String;
    Unit : String;
    EWMStorageBinIN   : String;
    EWMStorageTypeIN  : String;
    EWMWarehouse      : String;
    ItemCount : Int16;


}

type PrintStruct {
  ManufacturingOrder: String(12);
  RollLength: Decimal(13,3);
  FinalBatch: String(10);
  FinalMaterial: String(10);
  EntryBatch: String(10);
 
  //Navyše
  DropNumber: String; //CISLO_ZHODU - klasifikácia 023 polotovarovej šarže
  RollSide: String; // POZICIA_VALEC - klasifikácia 023 polotovarovej šarže
  CustomerShortText: String;
  MaterialName: String; // Finálny materiál - názov materiálu na MET etiketu (aj s hrubkou, širkou a okrajom)
  WorkCenter: String;
 
  // Polotovar navyše
  Quantity: String; // Ak je teda hmotnosť ??
  RollWidth_S: String; // šírka polotovaru
  ShiftChange: String;
  RangeWorkers: String;
  Operator: String;
  OperatorName: String;
  ArmNumber: String;
  MassThickness: Decimal(13,3);
}
 
 type HUEdit {
  HandlingUnitExternalID : String;
  ManufacturingOrder: String;
  Material: String;
  Capacity: Int16;
  BruttoWeight : Decimal(13, 3);
  WeightUnit: String(2);
  Warehouse: String;
 }
 