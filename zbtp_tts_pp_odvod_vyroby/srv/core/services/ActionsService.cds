using {terichem.odvod_vyroby.srv.schema as schema} from './schema/schema';

service ActionService {
    action createBatchesForMaterials(Materials: array of String) returns array of schema.CreatedBatches;

    action createProdOrderConfirm(Items : array of schema.ProdOrderConfirmItems) returns array of schema.ProdOrderConfirmItems;

    action createLog(Items: array of schema.Item) returns Boolean;
}