//using {terichem.odvod_vyroby.srv.schema as schema} from '../schema/schema';


service FunctionService {
    function getProductionOrder(ManufacturingOrder : String) returns LargeString;

    function getMaterialStock(Material : String, IsMetalized : Boolean) returns LargeString;

    function getMaterialStockRollPair(Material : String, IsMetalized : Boolean) returns LargeString;
    
    function getMaterialStockForBatches(Material : String, Batches : array of  String) returns LargeString;

    function getMaterialStockTubeShell(Product : String, Unit : String, EWMStorageBinIN: String) returns LargeString;

    function getOperators() returns LargeString;

    function getMachines() returns LargeString;

    function getErrorCode() returns LargeString;
    
    function test() returns LargeString;

    function getHandlingUnit(HandlingUnitExternalID: String) returns LargeString;

    function getHandlingUnitsForProductionOrder(ManufacturingOrder: String) returns LargeString;

    function getAllCutLogs(DateFrom : DateTime, DateTo : DateTime , ManufacturingOrder: String, Material: String ,CutID: String, CutType : String, HU: String, Batch: String) returns LargeString;

    function getItemsToPair( ManufacturingOrder : String) returns LargeString;

    function getControllBatchAttr( EntryBatch : String ) returns LargeString;

    function keepAlive() returns String;

/*     function getPacksVZ( ManufacturingOrder : String) returns LargeString;
 */}