//using {terichem.odvod_vyroby.srv.schema as schema} from '../schema/schema';


service FunctionService {
    function getManufacturingOrder(ManufacturingOrder : String) returns LargeString;

    function getMaterialStock(Material : String) returns LargeString;

    function getOperators() returns LargeString;

    function getMachines() returns LargeString;
}