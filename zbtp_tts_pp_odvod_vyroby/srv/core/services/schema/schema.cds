namespace terichem.odvod_vyroby.srv.schema;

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
      ConfirmationYieldQuantity: Decimal(13,3);
      ConfirmationGroup : String;
      ConfirmationCount : String;
      StorageLocation: String;
      Error: String;
      Message: String;
}

type CreateLog {
  Head :  Head; 
  Items : many Item;
}

type Head {
  REZID : String;
  REZST : String;
  RZTYP : String;
  ManufacturingOrder: String;
  ManufacturingOrderOperation: String;
  Plant : String;
  EntryMaterial : String;
  EntryBatch : String;
  OperatorID : String;
  CisZmeny : String;
  OkruhPrac : String;
  REZPR : String;
  MATVL : String; 
  Error : String;
  Message : String;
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

type Item {
  REZID : String;
  CISRAM : String;
  ManufacturingOrder : String; 
  ManufacturingOrderOperation : String;
  EntryMaterial : String;
  EntryBatch : String;
  FinalMaterial : String;
  FinalBatch : String;
  ConfirmationYieldQuantity : String;
  ConfirmationGroup : String;
  ConfirmationCount : String;
  StorageLocation : String;
  OperatorID : String;
  CisZmeny : String;
  OkruhPrac : String;
  REZPR : String;
  Plant : String;
  Error : String;
  Message : String;
}