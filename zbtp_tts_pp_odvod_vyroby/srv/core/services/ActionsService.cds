using {terichem.odvod_vyroby.srv.schema as schema} from './schema/schema';

service ActionService {
    action createBatchesForMaterials(Materials: array of String) returns array of schema.CreatedBatches;

    action createProdOrderConfirm(REZID : String(10)) returns array of schema.ProdOrderConfirmItems;

    action createLog(Head: schema.Head, Items : array of schema.Item) returns Boolean;
}