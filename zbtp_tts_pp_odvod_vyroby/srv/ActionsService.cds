using {terichem.odvod_vyroby.srv.schema as schema} from './schema/schema';

service ActionService {
    action createBatchesForMaterials(Materials: array of String) returns array of schema.CreatedBatches;

    action createProdOrderConfirm(Head:  schema.Head, Items:  array of schema.Item, Orders: array of schema.ProductionOrder, CutID: String) returns schema.ConfirmationProductionOrder;

    action createBatchAndControlBatch(Items : array of schema.Item) returns array of schema.Item;

    action createLogCut(Head: schema.Head, Items : array of schema.Item) returns Boolean;

    action createHandlingUnitForProdOrder(Head : schema.HandlingUnit) returns Boolean;

    action deleteHandlingUnitForProdOrder(HandlingUnitExternalID : String, Warehouse : String, Material : String, ManufacturingOrder: String) returns Boolean;

    action createHandlingUnitItem(Item : schema.HandlingUnitItem) returns Boolean;

    action createPackID(Head : schema.PackID) returns Boolean;

    action createPackIDForItems(Head : schema.PackID, Items : array of schema.Item) returns LargeString;
    
    action test(ManufacturingOrder : String, Material: String,HandlingUnitExternalID : String) returns LargeString;

    action createMaterialDocument(Item : schema.Item) returns schema.Item;
    
    action stornoProductionOrderConfirm(CutID : String, ConfirmationGroup : String, ConfirmationCount: String) returns LargeString;

    action print(
        FormName     : String,
        TemplateName : String,
        DocumentName : String,
        Qname        : String,
        XmlData      : String,
        NumberOfCopies : Int16,
    ) returns Boolean;

    action updatePaleta(HUData : schema.HUSchema) returns Boolean;

    action reservationPalett(HandlingUnitExternalID : String,Warehouse : String,  CuttingWorkstation : String, Reserve : Boolean, StorageBin: String , StorageType : String, ManufacturingOrder: String,Material: String ) returns Boolean;

    action moveMaterialBatch( Items: array of schema.EWM_WarehouseTask ) returns LargeString;

    action moveTubeShell( Item: schema.MoveItem ) returns Boolean ;

    action printService ( HUs : array of  String, Batches : array of String, MetData : array of schema.PrintStruct) returns LargeString;   

    action editHU( HUEdit : schema.HUEdit) returns   LargeString;

    action closeProductionOrder( ManufacturingOrder : String)  returns   LargeString;

    action changeHUonRoll(Items : array of schema.Item)  returns   LargeString;

    action changeHUonRollMet(Items : array of  schema.Item)  returns   LargeString;

    action getHandlingUnitsForProductionOrderAct(ManufacturingOrders : array of String) returns LargeString;
}
