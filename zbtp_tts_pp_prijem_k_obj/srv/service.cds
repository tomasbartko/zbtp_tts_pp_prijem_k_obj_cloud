service srv {
    function getData(Ebeln : String, Ebelp : String) returns LargeString;
    action createDoc(Ebeln : String, Ebelp : String, Matnr : String, Lgnum : String, Lgpla : String, Lgtyp : String, Lgort : String, Meins : String, Menge : String, Total_Menge : String, Actual_Menge : String,
    Vbeln : String, Charg : String, Werks : String, EWMWarehouse : String, EWMStorageBin : String) returns LargeString;
}
