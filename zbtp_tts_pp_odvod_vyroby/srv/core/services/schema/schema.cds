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

type CreateControlAndLog {
//   ManufacturingOrder : ManufacturingOrder;
  Head :  Head; 
  Items : many Item;
}

type Head {
  RZTYP : String;
  Plant : String;
  OperatorID : String;
  
  MATVL : String; 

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
  Lenght : String;
  StorageLocation : String;
  Plant : String;
  Error : String;
  Message : String;
}