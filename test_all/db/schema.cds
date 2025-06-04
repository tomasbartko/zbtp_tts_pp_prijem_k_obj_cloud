namespace sk.rkmc.test_all.schema;

using {CE_PURCHASEORDER_0001} from '../srv/external/CE_PURCHASEORDER_0001';

entity PurchaseOrderItem as
    projection on CE_PURCHASEORDER_0001.PurchaseOrderItem {
        key PurchaseOrder     as PurchaseOrder,
            PurchaseOrderItem as PurchaseOrderItem,
    }


entity ProductionOrderConfirm {
    key ManufacturingOrder : String;
    Items : many confirmItem
}
type confirmItem : {
  ManufacturingOrder : String;
  ManufacturingOrderOperation : String;
  EntryMat     : String;
  EntryBatch         : String;
  OutMat           : String;
  OutBatch              : String;
  Quantity          : String;
  Error : String;
  StorageLocation : String;
}

entity MaterialBatch  {
    key Material : String;
    Batches : many Batches; 
}

type Batches : {
    Batch : String;
}