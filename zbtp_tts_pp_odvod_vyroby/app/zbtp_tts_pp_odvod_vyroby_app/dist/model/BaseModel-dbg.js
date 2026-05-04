sap.ui.define(
  [
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/format/DateFormat",
  ],
  function (JSONModel, Filter, FilterOperator, coreDateFormat) {
    "use strict";

    return {
      oModel: null,

      setModel: function (oFunctionModel, oActionModel) {
        this.oFunctionModel = oFunctionModel;
        this.oActionModel = oActionModel;
      },

      execFunction: async function (sFunctionName, oParameters) {
        const oFunctionModel = this.oFunctionModel;

        const oBindingCtx = oFunctionModel.bindContext(
          `/${sFunctionName}(...)`,
        );

        if (oParameters) {
          for (const [key, value] of Object.entries(oParameters)) {
            if (value !== null && value !== undefined && value !== "") {
              oBindingCtx.setParameter(key, value);
            }
          }
        }

        await oBindingCtx.execute();
        const result = oBindingCtx.getBoundContext().getObject();

        return result?.value || [];
      },

      execAction: async function (sActionName, oParameters) {
        const oActionModel = this.oActionModel;

        const oBindingCtx = oActionModel.bindContext(`/${sActionName}(...)`);

        if (oParameters) {
          for (const [key, value] of Object.entries(oParameters)) {
            if (value !== null && value !== undefined && value !== "") {
              oBindingCtx.setParameter(key, value);
            }
          }
        }

        await oBindingCtx.execute();

        const result = oBindingCtx.getBoundContext().getObject();

        return result?.Head ? result : result?.value || [];
      },

      createHead(ShiftLog, BatchInfo, ProductionOrder, Head) {
        return {
          CutID: "", // String(10)
          CutType: ShiftLog.Machine.RZTYP, // String(1) //pozriet ako je metalíza
          CutState: "1", // String(1)
          IsCuttingCancelled: false, // Boolean
          IsCuttingCancellationDoc: false, // Boolean
          StornoDocumentNumber: "", // String(10)
          Plant: ProductionOrder.Plant, // String(4)
          Operator: Number(ShiftLog.Operator).toString(), // String(3)
          EntryMaterial: BatchInfo.Material, // String(18)
          EntryBatch: BatchInfo.Batch, //String(10)
          DropNumber: BatchInfo.CISLO_ZHODU, // String(1) //z kotuča A,B,C,D ---------------------
          ShiftChange: ShiftLog.ShiftChange, // String(1)
          RangeWorkers: ShiftLog.RangeWorkers, // String(40)
          Machine: ShiftLog.Machine.ENGID, // String(10)
          EWMWarehouse: ShiftLog.Machine.EWMWarehouse,
          //EWMStorageType: ShiftLog.EWMStorageType,
          EWMStorageBinIN: ShiftLog.Machine.EWMStorageBinIN,
          EWMStorageTypeIN: ShiftLog.Machine.EWMStorageTypeIN,
          EWMStorageBinOUT: ShiftLog.Machine.EWMStorageBinOUT,
          EWMStorageTypeOUT: ShiftLog.Machine.EWMStorageTypeOUT,
          CuttingStation: "", // String(20) /Asi nie je potrebné
          Waste: Head?.Waste || 0.0, // Decimal(13,3)  //Zapis z obrazovky -------------------
          WasteUnit: "", // String(3)
          VarCutLengthIndic: false, // Boolean
          ReelLength: BatchInfo.DLZKA_NAVINU || 0.0, // Decimal(13,3)  //dlzka valca na začiatku rezania --------
          ReelLengthUnit: "KG", // String(3)
          IsCuttingWithoutLog: false, // Boolean
          UnusableWasteWeight: 0.0, // Decimal(13,3) //zvyšková hmotnost?
          LeftMarginWidth:
            Head?.LeftMarginWidth ||
            Number(ProductionOrder.FinalMaterialClassAtr.ZREZ_SIRKA_OKRAJA) ||
            0.0, // Decimal(13,3) // okraj z obrazovky

          //obrazovka
          WasteUnprocess: 0.0,
          LeftoverQuantity: 0.0,
          NoPostPerform: false,
          EntryRollLeftQuantity: "",

          Error: false, // Boolean
          Message: [],
        };
      },
      createOrder(ProductionOrder) {
        const oCompPalett = ProductionOrder.to_ProductionOrderComponent.find(
          (item) => item.MaterialGroup === "702",
        );

        return {
          CutID: "",
          CutState: "0",
          ManufacturingOrder: ProductionOrder.ManufacturingOrder,
          TotalQuantity: ProductionOrder.TotalQuantity,
          QuantityInEntryUnit: ProductionOrder.QuantityInEntryUnit, //??
          ProductionUnit: ProductionOrder.ProductionUnit,

          TotalRollCount: 0.0,
          ReceivedRollCount: ProductionOrder.ReceivedRollCount,
          RollCountUnit: "KS",

          Packaging: !!oCompPalett,

          //QuantityInEntryUnitAlt: ProductionOrder.QuantityInEntryUnitAlt || 0,
          //TotalQuantityAlt: ProductionOrder.TotalQuantityAlt || 0, //

          //ProductionUnitAlt: ProductionOrder.ItemCount || "",
          //ProductionUnitAltUnit: "KS",

          IsCuttingCancelled: false,
          IsCuttingCancellationDoc: false,
          Material: ProductionOrder.Material,
          Waste: 0.0, //z obrazovky
          WasteUnit: "",
          ConfirmationGroup: "",
          ConfirmationCount: "",
          UnusableWasteWeight: 0.0, //z obrazovky?
          IsSemiProductionOrder: ProductionOrder.IsSemiProductionOrder,

          Weight: 0.0,
          WeightUnit: "",
          WeightStrrd: 0.0,

          Error: false,
          Message: [],
        };
      },

      createItem(
        iArmNumber,
        ProductionOrder,
        BatchInfo,
        Head,
        /* oTubeShellInfo */ //primaryOrder,
      ) {
        return {
          CutID: "",
          CutState: "1",
          ArmNumber: `${++iArmNumber}`,
          RollSide: "", // L/P
          DropDuringCurrentCut: true,
          ManufacturingOrder: ProductionOrder.ManufacturingOrder,
          ManufacturingOrderOperation:
            ProductionOrder.to_ProductionOrderOperation[0]
              .ManufacturingOrderOperation, //čo ak je operácii viac
          FinalMaterial: ProductionOrder.Material,
          FinalMaterialType: ProductionOrder.ProductType,
          OperationCode: ProductionOrder.ProductType === "HALB" ? "4" : "1", //z obr.
          ErrorCode: "", //
          Sample: false,
          CreateControlBatch: false,
          ControlBatchID: "",
          Quantity: Head.NoPostPerform ? BatchInfo.HMOTNOST : "",
          QuantityUnit: "KG", //prezistit
          RollLength: Head.NoPostPerform ? BatchInfo.DLZKA_NAVINU : "",
          RollLengthUnit: "",
          RollLength_S: BatchInfo.DLZKA_NAVINU,
          RollWidth:
            ProductionOrder.FinalMaterialClassAtr.ZREZ_SIRKA ||
            ProductionOrder.FinalMaterialClassAtr.SIRKA, //dopočitava sa
          RollWidthUnit: "",
          RollWidth_S: BatchInfo.SIRKA_S || BatchInfo.SIRKA,
          MicrometricThickness: 0.0, //??
          MicroThicknessUnit: "",
          MassThickness: 0.0, //??
          MassThicknessUnit: "",
          Rupture1: Head.NoPostPerform ? BatchInfo.LEPENICA_1 : 0.0,
          Rupture2: Head.NoPostPerform ? BatchInfo.LEPENICA_2 : 0.0,
          RuptureUnit: "",
          Balanc: "", //??
          Note: "",
          RollHardnessMax: Head.NoPostPerform ? BatchInfo.MAX_TVRDOST : "", //Class
          RollHardnessMin: Head.NoPostPerform ? BatchInfo.MIN_TVRDOST : "", //class
          RollHardnessX: Head.NoPostPerform ? BatchInfo.X_TVRDOST : "", //class
          RollHardnessDelta: Head.NoPostPerform ? BatchInfo.DELTA_TVRDOST : "", //class
          RollHardnessMaxUnit: "",
          SemiProduct: false, //Príznak - prepis operácie na polotovar
          PairRoll: "",
          ManufacturingOrderPack: ProductionOrder.ManufacturingOrder, //ta istá
          PackID: "", //HU
          SemiProductCharg: BatchInfo.Batch, //?? entryCharg?
          WasteWeight: 0.0,
          //YellowLabel: false,
          DeltaThickness: 0.0,
          MicrometricThickness: 0.0,
          CoreWeight: 0.0,
          IsCuttingCancelled: false,
          IsCuttingCancellationDoc: false,
          FinalBatch: "",
          MaterialDocument: "",
          MaterialDocumentYear: "",
          ConfirmationGroup: "",
          ConfirmationCount: "",
          MoveID: "", //??
          WMMaterialDocument: "",
          WMMaterialDocumentYear: "",
          StockOrderID: "", //zapisať WM do Item?
          Packaging: "", //balenie
          HandlingUnit: "", //paleta
          EntryMaterial: BatchInfo.Material,
          EntryBatch: BatchInfo.Batch,
          StorageLocation: BatchInfo.StorageLocation, //NEZABUDNUT POZRIET -> vždy 2000 ??
          /*         EWMStorageBinIN: ShiftLog.BinIN, //BatchInfo.EWMStorageBin -> zmeniť načítavanie pri výbere Machine
          EWMStorageBinINType: ShiftLog.BinINType,
          */
          EWMStorageBinOUT: "",
          EWMStorageTypeOUT: "",
          EWMWarehouse: "",

          //EWMStorageType: BatchInfo.EWMStorageType,
          TubeShellBatch: "", //oTubeShellInfo?.Batch,
          Plant: ProductionOrder.Plant, // String(4)
          ProductionLevel: "", //oTubeShellInfo?.UROVEN_VYR,
          itemStyle: {},
          //FinalMaterialClassAtr: ProductionOrder.FinalMaterialClassAtr,
          Error: false,
          Message: [],
          ZOBRAZENIE_KVALITY: false,
        };
      },

      refreshItem: function (oHead, aItems, aOrders) {
        const isMetalized = oHead.CutType === "M";
        const sProductionMat = aOrders[0]?.Material || "";
        const sSemiProduction = isMetalized ? aOrders[1]?.Material || "" : "";

        for (const item of aItems) {
          if (!item.DropDuringCurrentCut) continue;

          Object.assign(item, {
            Quantity: "",
            RollLength: "",
            MicrometricThickness: 0.0,
            MassThickness: 0.0,
            Rupture1: 0.0,
            Rupture2: 0.0,
            Balanc: "",
            WasteWeight: 0.0,
            DeltaThickness: 0.0,
            MicrometricThickness: 0.0,
            CoreWeight: 0.0,
            FinalBatch: "",
            HandlingUnit: "",
            TubeShellBatch: "",
            OperationCode:
              item.OperationCode === "2" ? "1" : item.OperationCode,
            ControlBatchID: "",
            CreateControlBatch: false,
            PackID: "",
            Note: "",
            ErrorCode: "",
            RollHardnessDelta: "",
            RollHardnessMax: "",
            RollHardnessMin: "",
            RollHardnessX: "",
            SemiProduct: false,
          });

          item.FinalMaterial =
            item.OperationCode === "1"
              ? sProductionMat
              : sSemiProduction ||
                aOrders.find(
                  (order) =>
                    order.ManufacturingOrder === item.ManufacturingOrder,
                )?.Material ||
                "";
        }
      },

      refreshOrders: async function (aOrders) {
        const productionOrders = [];
        const orders = [];

        for (const { ManufacturingOrder } of aOrders) {
          const result = await this.execFunction("getProductionOrder", {
            ManufacturingOrder,
          });
          productionOrders.push(...result);
          orders.push(this._oBaseModel.createOrder(result[0]));
        }

        return { productionOrders, orders };
      },

      calculateMassThickness: function (
        RollLenght,
        RollWidth,
        CoreWeight,
        RollDensity,
      ) {
        let fMassThickness;

        //ak je zadaná hustota použiť tu ak nie konštanta
        const locRollDenstiny = RollDensity || 910;
        fMassThickness =
          (CoreWeight / (RollLenght * RollWidth * locRollDenstiny)) *
          1_000_000_000;
        return parseFloat(fMassThickness.toFixed(2));
      },
      mapHandlingUnitItemToParam: function (hu) {
        const HandlingUnitItems = hu._HandlingUnitItem.map((item) => ({
          BATCH: item.Batch,
          EWMSTOCKQUANTITYBASEUNIT: item.HandlingUnitQuantityUnit,
          EWMSTOCKQUANTITYINBASEUNIT: item.HandlingUnitQuantity,
          HANDLINGUNITINDICATOR: "", // nie je vo vstupnej štruktúre
          HANDLINGUNITNUMBER: item.HandlingUnitExternalID,
          PRODUCT: item.Material,
          WAREHOUSE: item.Warehouse,
        }));

        return {
          // koreňové HU polia
          Batch: hu.HandlingUnitExternalID,
          ConsolidationGroup: hu.EWMConsolidationGroup,
          EWMStockQuantity: HandlingUnitItems.length,
          EWMStockQuantityAltvUnit: hu.HandlingUnitAltUnitOfMeasure,
          EWMStockQuantityBaseUnit: hu.HandlingUnitQuantityUnit,
          EWMStockQuantityInAltvUnit: "",
          EntitledToDisposeParty: "",
          GrossVolume: hu.GrossVolume,
          GrossWeight: hu.GrossWeight,
          HandlingUnitHeight: hu.HandlingUnitHeight,
          HandlingUnitIndicator: "", // vo vstupnej štruktúre nevidím
          HandlingUnitIsClosed: hu.HandlingUnitIsClosed,
          HandlingUnitLength: hu.HandlingUnitLength,
          HandlingUnitLogicalPosition: "",
          HandlingUnitMaxDimensionUnit: "",
          HandlingUnitMaxHeight: "",
          HandlingUnitMaxLength: "",
          HandlingUnitMaxVolume: hu.HandlingUnitMaxVolume,
          HandlingUnitMaxWeight: hu.HandlingUnitMaxWeight,
          HandlingUnitMaxWidth: hu.HandlingUnitWidth,
          HandlingUnitNetVolume: hu.HandlingUnitNetVolume,
          HandlingUnitNumber: hu.HandlingUnitExternalID,
          HandlingUnitPackingGroup: "",
          HandlingUnitTareVolume: hu.HandlingUnitTareVolume,
          HandlingUnitTareVolumeUnit: hu.HandlingUnitTareVolumeUnit,
          HandlingUnitTareWeight: hu.HandlingUnitTareWeight,
          HandlingUnitTareWeightUnit: hu.HandlingUnitTareWeightUnit,
          HandlingUnitType: hu.HandlingUnitTypeOfContent,
          HandlingUnitVolumeTolerance: "",
          HandlingUnitWeightTolerance: "",
          HandlingUnitWidth: hu.HandlingUnitWidth,
          HazardousSubstanceIndicator: "",
          NetWeight: hu.NetWeight,
          PackagingMaterial: hu.PackagingMaterial,
          PackagingMaterialType: hu.PackagingMaterialType,
          Product: hu._HandlingUnitItem[0].Material,
          ProductDescription: "Prod. desc. doplniť", // ak potrebuješ, join na description
          ShelfLifeExpirationDate: "", // nevidím v tvojej štruktúre
          StorageBin: hu.StorageBin,
          StorageSection: hu.StorageSection,
          StorageType: hu.StorageType,
          UnitOfMeasureDimension: hu.UnitOfMeasureDimension,
          VolumeUnit: hu.VolumeUnit,
          Warehouse: hu.Warehouse,
          WeightUnit: hu.WeightUnit,

          // vnorené položky (priamo mapované z HU, pretože OData ti dáva aj tieto údaje)
          HandlingUnitItems: HandlingUnitItems,

          // sériové čísla (ak by si mal ďalšie pole, tu je prázdne)
          EWMSERIALNUMBER: "",
        };
      },

      getXmlPrintDataHU: function (param) {
        const handlingUnitItemsString = `<HandlingUnitItem>${(
          param.HandlingUnitItems || []
        )
          .map(
            (item) => `<HandlingUnitItem>
<BATCH>${item.BATCH || ""}</BATCH>
<EWMSTOCKQUANTITYBASEUNIT>${
              item.EWMSTOCKQUANTITYBASEUNIT || ""
            }</EWMSTOCKQUANTITYBASEUNIT>
<EWMSTOCKQUANTITYINBASEUNIT>${
              item.EWMSTOCKQUANTITYINBASEUNIT || ""
            }</EWMSTOCKQUANTITYINBASEUNIT>
<HANDLINGUNITINDICATOR>${
              item.HANDLINGUNITINDICATOR || ""
            }</HANDLINGUNITINDICATOR>
<HANDLINGUNITNUMBER>${item.HANDLINGUNITNUMBER || ""}</HANDLINGUNITNUMBER>
<PRODUCT>${item.PRODUCT || ""}</PRODUCT>
<WAREHOUSE>${item.WAREHOUSE || ""}</WAREHOUSE>
</HandlingUnitItem>`,
          )
          .join("")}</HandlingUnitItem>`
          .replace(/>\s+</g, "><")
          .trim();

        // vygenerovanie XML Form
        const xmlString = `<Form>
<HandlingUnitNode>
<Batch>${param.Batch || ""}</Batch>
<ConsolidationGroup>${param.ConsolidationGroup || ""}</ConsolidationGroup>
<EWMStockQuantity>${param.EWMStockQuantity || ""}</EWMStockQuantity>
<EWMStockQuantityAltvUnit>${
          param.EWMStockQuantityAltvUnit || ""
        }</EWMStockQuantityAltvUnit>
<EWMStockQuantityBaseUnit>${
          param.EWMStockQuantityBaseUnit || ""
        }</EWMStockQuantityBaseUnit>
<EWMStockQuantityInAltvUnit>${
          param.EWMStockQuantityInAltvUnit || ""
        }</EWMStockQuantityInAltvUnit>
<EntitledToDisposeParty>${
          param.EntitledToDisposeParty || ""
        }</EntitledToDisposeParty>
<GrossVolume>${param.GrossVolume || ""}</GrossVolume>
<GrossWeight>${param.GrossWeight || ""}</GrossWeight>
<HandlingUnitHeight>${param.HandlingUnitHeight || ""}</HandlingUnitHeight>
<HandlingUnitIndicator>${
          param.HandlingUnitIndicator || ""
        }</HandlingUnitIndicator>
<HandlingUnitIsClosed>${param.HandlingUnitIsClosed || ""}</HandlingUnitIsClosed>
<HandlingUnitLength>${param.HandlingUnitLength || ""}</HandlingUnitLength>
<HandlingUnitLogicalPosition>${
          param.HandlingUnitLogicalPosition || ""
        }</HandlingUnitLogicalPosition>
<HandlingUnitMaxDimensionUnit>${
          param.HandlingUnitMaxDimensionUnit || ""
        }</HandlingUnitMaxDimensionUnit>
<HandlingUnitMaxHeight>${
          param.HandlingUnitMaxHeight || ""
        }</HandlingUnitMaxHeight>
<HandlingUnitMaxLength>${
          param.HandlingUnitMaxLength || ""
        }</HandlingUnitMaxLength>
<HandlingUnitMaxVolume>${
          param.HandlingUnitMaxVolume || ""
        }</HandlingUnitMaxVolume>
<HandlingUnitMaxWeight>${
          param.HandlingUnitMaxWeight || ""
        }</HandlingUnitMaxWeight>
<HandlingUnitMaxWidth>${param.HandlingUnitMaxWidth || ""}</HandlingUnitMaxWidth>
<HandlingUnitNetVolume>${
          param.HandlingUnitNetVolume || ""
        }</HandlingUnitNetVolume>
<HandlingUnitNumber>${param.HandlingUnitNumber || ""}</HandlingUnitNumber>
<HandlingUnitPackingGroup>${
          param.HandlingUnitPackingGroup || ""
        }</HandlingUnitPackingGroup>
<HandlingUnitTareVolume>${
          param.HandlingUnitTareVolume || ""
        }</HandlingUnitTareVolume>
<HandlingUnitTareVolumeUnit>${
          param.HandlingUnitTareVolumeUnit || ""
        }</HandlingUnitTareVolumeUnit>
<HandlingUnitTareWeight>${
          param.HandlingUnitTareWeight || ""
        }</HandlingUnitTareWeight>
<HandlingUnitTareWeightUnit>${
          param.HandlingUnitTareWeightUnit || ""
        }</HandlingUnitTareWeightUnit>
<HandlingUnitType>${param.HandlingUnitType || ""}</HandlingUnitType>
<HandlingUnitVolumeTolerance>${
          param.HandlingUnitVolumeTolerance || ""
        }</HandlingUnitVolumeTolerance>
<HandlingUnitWeightTolerance>${
          param.HandlingUnitWeightTolerance || ""
        }</HandlingUnitWeightTolerance>
<HandlingUnitWidth>${param.HandlingUnitWidth || ""}</HandlingUnitWidth>
<HazardousSubstanceIndicator>${
          param.HazardousSubstanceIndicator || ""
        }</HazardousSubstanceIndicator>
<NetWeight>${param.NetWeight || ""}</NetWeight>
<PackagingMaterial>${param.PackagingMaterial || ""}</PackagingMaterial>
<PackagingMaterialType>${
          param.PackagingMaterialType || ""
        }</PackagingMaterialType>
<Product>${param.Product || ""}</Product>
<ProductDescription>${param.ProductDescription || ""}</ProductDescription>
<ShelfLifeExpirationDate>${
          param.ShelfLifeExpirationDate || ""
        }</ShelfLifeExpirationDate>
<StorageBin>${param.StorageBin || ""}</StorageBin>
<StorageSection>${param.StorageSection || ""}</StorageSection>
<StorageType>${param.StorageType || ""}</StorageType>
<UnitOfMeasureDimension>${
          param.UnitOfMeasureDimension || ""
        }</UnitOfMeasureDimension>
<VolumeUnit>${param.VolumeUnit || ""}</VolumeUnit>
<Warehouse>${param.Warehouse || ""}</Warehouse>
<WeightUnit>${param.WeightUnit || ""}</WeightUnit>
${handlingUnitItemsString}
<HandlingUnitSNSet>
<HandlingUnitSN>
<EWMSERIALNUMBER>${param.EWMSERIALNUMBER || ""}</EWMSERIALNUMBER>
<HANDLINGUNITINDICATOR>${
          param.HANDLINGUNITINDICATOR || ""
        }</HANDLINGUNITINDICATOR>
<HANDLINGUNITNUMBER>${param.HANDLINGUNITNUMBER || ""}</HANDLINGUNITNUMBER>
<PRODUCT>${param.PRODUCT || ""}</PRODUCT>
<WAREHOUSE>${param.Warehouse || ""}</WAREHOUSE>
</HandlingUnitSN>
</HandlingUnitSNSet>
</HandlingUnitNode>
</Form>`
          .replace(/>\s+</g, "><")
          .trim();

        return xmlString;
      },
      getXmlPrintDataGR: function (items) {
        const xmlStart = `<?xml version="1.0" encoding="UTF-8"?>
<Form>
   <GRHeaderNode>
      <GoodsReceiptHeadlinePrint/>
      <Language/>
      <MaterialDocument/>
      <MaterialDocumentHeaderText/>
      <MaterialDocumentItem/>
      <MaterialDocumentYear/>
      <PrinterIsCapableBarCodes/>
      <ReferenceDocument/>
      <GRMI>`;

        const xmlEnd = `
      </GRMI>
   </GRHeaderNode>
</Form>`;

        const xmlBody = items
          .map(
            (item) => `
   <GRMatItemNode>
      <AccountAssignmentCategory>${
        item.AccountAssignmentCategory ?? ""
      }</AccountAssignmentCategory>
      <AccountingDocumentCreationDate>${
        item.AccountingDocumentCreationDate ?? ""
      }</AccountingDocumentCreationDate>
      <BaseUnit>${item.QuantityUnit ?? ""}</BaseUnit>
      <Batch>${item.FinalBatch ?? "BATCHTEST"}</Batch>
      <CostCenter>${item.CostCenter ?? ""}</CostCenter>
      <CountryOfOrigin>${item.CountryOfOrigin ?? ""}</CountryOfOrigin>
      <CountryOfOriginName>${
        item.CountryOfOriginName ?? ""
      }</CountryOfOriginName>
      <DebitCreditCode>${item.DebitCreditCode ?? ""}</DebitCreditCode>
      <DeliveryQuantityUnit>${item.Quantity ?? ""}</DeliveryQuantityUnit>
      <DocumentItemText>${item.DocumentItemText ?? ""}</DocumentItemText>
      <EntryUnit>${item.QuantityUnit ?? ""}</EntryUnit>
      <Equipment>${item.Equipment ?? ""}</Equipment>
      <FixedAsset>${item.FixedAsset ?? ""}</FixedAsset>
      <GoodsMovementRefDocType>${
        item.GoodsMovementRefDocType ?? ""
      }</GoodsMovementRefDocType>
      <GoodsMovementType>${item.GoodsMovementType ?? ""}</GoodsMovementType>
      <GoodsReceiptAcctAssgmt>${
        item.GoodsReceiptAcctAssgmt ?? ""
      }</GoodsReceiptAcctAssgmt>
      <GoodsReceiptAcctAssgmtText>${
        item.GoodsReceiptAcctAssgmtText ?? ""
      }</GoodsReceiptAcctAssgmtText>
      <GoodsReceiptPostingDate>${
        item.GoodsReceiptPostingDate ?? ""
      }</GoodsReceiptPostingDate>
      <GoodsReceiptQtyInOrderUnit>${
        item.GoodsReceiptQtyInOrderUnit ?? ""
      }</GoodsReceiptQtyInOrderUnit>
      <InternationalArticleNumber>${
        item.InternationalArticleNumber ?? "ARTICLE NUMBER"
      }</InternationalArticleNumber>
      <InternationalArticleNumberCat>${
        item.InternationalArticleNumberCat ?? ""
      }</InternationalArticleNumberCat>
      <InventorySpecialStockType>${
        item.InventorySpecialStockType ?? ""
      }</InventorySpecialStockType>
      <InventoryStockType>${item.InventoryStockType ?? ""}</InventoryStockType>
      <ItemVolumeUnit>${item.Quantity ?? ""}</ItemVolumeUnit>
      <Language>${item.Language ?? "SK"}</Language>
      <MaintOrderOperationCounter>${
        item.MaintOrderOperationCounter ?? ""
      }</MaintOrderOperationCounter>
      <MaintOrderRoutingNumber>${
        item.MaintOrderRoutingNumber ?? ""
      }</MaintOrderRoutingNumber>
      <ManufactureDate>${item.ManufactureDate ?? "09.09.2025"}</ManufactureDate>
      <ManufactureMaterial>${item.FinalMaterial ?? ""}</ManufactureMaterial>
      <ManufacturingOrder>${item.ManufacturingOrder ?? ""}</ManufacturingOrder>
      <MasterFixedAsset>${item.MasterFixedAsset ?? ""}</MasterFixedAsset>
      <Material>${item.FinalMaterial ?? ""}</Material>
      <MaterialDocument>${item.MaterialDocument ?? ""}</MaterialDocument>
      <MaterialDocumentItem>${
        item.MaterialDocumentItem ?? ""
      }</MaterialDocumentItem>
      <MaterialDocumentYear>${
        item.MaterialDocumentYear ?? ""
      }</MaterialDocumentYear>
      <MaterialGrossWeight>${item.Quantity ?? ""}</MaterialGrossWeight>
      <MaterialName>${item.MaterialName ?? "Popis materialu"}</MaterialName>
      <MaterialNetWeight>${item.Quantity ?? ""}</MaterialNetWeight>
      <MaterialSizeOrderDimensionDesc>${
        item.MaterialSizeOrderDimensionDesc ?? ""
      }</MaterialSizeOrderDimensionDesc>
      <MaterialVolume>${
        item.MaterialVolume ?? "Material Volume"
      }</MaterialVolume>
      <MaterialWeightUnit>${item.QuantityUnit ?? ""}</MaterialWeightUnit>
      <NumberOfLabelsToBePrinted>${
        item.NumberOfLabelsToBePrinted ?? ""
      }</NumberOfLabelsToBePrinted>
      <NumberOfSlipsToBePrinted>${
        item.NumberOfSlipsToBePrinted ?? ""
      }</NumberOfSlipsToBePrinted>
      <OrderPriceUnit>${item.OrderPriceUnit ?? ""}</OrderPriceUnit>
      <OrderQuantityUnit>${item.OrderQuantityUnit ?? ""}</OrderQuantityUnit>
      <Plant>${item.Plant ?? ""}</Plant>
      <PlantName>${item.PlantName ?? ""}</PlantName>
      <ProjectNetwork>${item.ProjectNetwork ?? ""}</ProjectNetwork>
      <PurchaseOrder>${item.PurchaseOrder ?? ""}</PurchaseOrder>
      <PurchaseOrderItem>${item.PurchaseOrderItem ?? ""}</PurchaseOrderItem>
      <QtyInPurchaseOrderPriceUnit>${
        item.QtyInPurchaseOrderPriceUnit ?? ""
      }</QtyInPurchaseOrderPriceUnit>
      <QuantityInBaseUnit>${item.QuantityInBaseUnit ?? ""}</QuantityInBaseUnit>
      <QuantityInDeliveryQtyUnit>${
        item.QuantityInDeliveryQtyUnit ?? ""
      }</QuantityInDeliveryQtyUnit>
      <QuantityInEntryUnit>${
        item.QuantityInEntryUnit ?? ""
      }</QuantityInEntryUnit>
      <SalesOrder>${item.SalesOrder ?? ""}</SalesOrder>
      <SalesOrderItem>${item.SalesOrderItem ?? ""}</SalesOrderItem>
      <SalesOrderScheduleLine>${
        item.SalesOrderScheduleLine ?? ""
      }</SalesOrderScheduleLine>
      <SerialNumber>${item.SerialNumber ?? ""}</SerialNumber>
      <ShelfLifeExpirationDate>${
        item.ShelfLifeExpirationDate ?? "ShelfLifeExpirationDate"
      }</ShelfLifeExpirationDate>
      <StorageBin>${item.StorageBin ?? ""}</StorageBin>
      <Supplier>${item.Supplier ?? ""}</Supplier>
      <ValuationType>${item.ValuationType ?? ""}</ValuationType>
      <WBSElementInternalID>${
        item.WBSElementInternalID ?? ""
      }</WBSElementInternalID>
      <GRPRODCLFN>
         <GRProductClfnNode>
            <Characteristic>${item.Characteristic ?? "TEST 1"}</Characteristic>
            <CharcDescription>${
              item.CharcDescription ?? "TEST 2"
            }</CharcDescription>
            <CharcValue>${item.CharcValue ?? "TEST 3"}</CharcValue>
            <CharcValueDescription>${
              item.CharcValueDescription ?? "TEST 4"
            }</CharcValueDescription>
            <Class>${item.Class ?? "TEST 5"}</Class>
            <ClassDescription>${
              item.ClassDescription ?? "TEST 6"
            }</ClassDescription>
            <ClassType>${item.ClassType ?? "TEST 7"}</ClassType>
            <Material>${item.FinalMaterial ?? ""}</Material>
         </GRProductClfnNode>
      </GRPRODCLFN>
   </GRMatItemNode>`,
          )
          .join("");

        const finalXml = xmlStart + xmlBody + xmlEnd;

        return finalXml;
      },
    };
  },
);
