using {sk.rkmc.test_all.schema as schema} from '../db/schema';

type MaterialBatchResponse {
  Material : String;
  Batches  : many String;
}

service Service {
    entity PurchaseOrderItem as projection on schema.PurchaseOrderItem;

    entity ProductionOrder {
        key ManufacturingOrder        : String;
            ConfirmationYieldQuantity : String;
            Batch                     : String;
    } 

    entity MaterialStock {
        key Material : String;
    }

    entity ProdOrderConfirm as projection on schema.ProductionOrderConfirm;

    entity Batch as projection on schema.MaterialBatch;

    action getBatchesForMaterials(Materials: array of String) returns array of MaterialBatchResponse;

}
