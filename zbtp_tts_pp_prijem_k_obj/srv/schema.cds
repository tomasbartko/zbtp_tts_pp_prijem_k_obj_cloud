namespace sk.rkmc.zbtp_tts_pp_prijem_k_obj.srv.schema;

//ebeln a ebelp
entity PRESKL_05SET_GET_ENTITY {
    key ebeln   : String;
        ebelp   : String;
        matnr   : String;
        werks   : String;
        meins   : String;
        menge_a : Decimal(13, 3);
        menge_c : Decimal(13, 3);
        maktx   : String;
}

entity Preskl_05HeaderSet {
    key Venum                : String;
    key Message              : String;
    key Ebeln                : String;
    key MaterialDocument     : String;
    key MaterialDocumentYear : String;
        Preskl_05Set         : many Preskl_05Set;
}

type Preskl_05Set {
    Ebeln         : String;
    Ebelp         : String;
    Matnr         : String;
    Lgnum         : String;
    Lgpla         : String;
    Lgtyp         : String;
    Lgort         : String;
    Meins         : String;
    Menge         : String;
    Lenum         : String;
    Vbeln         : String;
    Charg         : String;
    Werks         : String;
    EWMWarehouse  : String;
    EWMStorageBin : String;
}
