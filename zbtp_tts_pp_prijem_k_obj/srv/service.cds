using {sk.rkmc.zbtp_tts_pp_prijem_k_obj.srv.schema as schema} from './schema';

service srv {
    @cds.persistence.exclude: [
        'CREATE',
        'UPDATE',
        'DELETE'
    ]
    entity PRESKL_05SET_GET_ENTITY as projection on schema.PRESKL_05SET_GET_ENTITY;

    @cds.persistence.exclude: [
        'READ',
        'UPDATE',
        'DELETE'
    ]
    entity Preskl_05HeaderSet      as projection on schema.Preskl_05HeaderSet;

    entity Preskl_05Warehouse {
        key Lgnum         : String;
            Lgpla         : String;
            Lgtyp         : String;
            Lgort         : String;
            EWMWarehouse  : String;
            EWMStorageBin : String;
    }

}
