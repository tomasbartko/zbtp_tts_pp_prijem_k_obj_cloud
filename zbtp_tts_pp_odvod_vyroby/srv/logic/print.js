const axios = require("axios");
const FormData = require("form-data"); // nutné pre axios a getHeaders

async function updloadToDM(pdfBuffer, filename) {
  const adsDest = process.env.destinations;
  var vcap_services = JSON.parse(adsDest);

  const oPrintAPi = vcap_services.find((item) => item.name === "PRINTAPI");

  if (!oPrintAPi) return;

  var username = oPrintAPi.uaa.clientid;
  var password = oPrintAPi.uaa.clientsecret;
  var authURL = oPrintAPi.uaa.url;
  var apiURL = oPrintAPi.uri;

  var auth =
    "Basic " + Buffer.from(username + ":" + password).toString("base64");

  var tokenOptions = {
    method: "POST",
    url: authURL + "/oauth/token?grant_type=client_credentials",
    headers: {
      Authorization: auth,
      "Content-Type": "application/json",
    },
    redirect: "follow",
  };

  const tokenResponse = await axios(tokenOptions);

  const token = tokenResponse.data.access_token;

  /*  const pdfBlob = new Blob([pdfBuffer], { type: "application/pdf" });

  const formData = new FormData();
  formData.append("media", pdfBuffer, {
    filename: `${filename}.pdf`,
    contentType: "application/pdf",
  });

  var options = {
    method: "POST",
    url: `${apiURL}/dm/api/v1/rest/print-documents`,
    headers: {
      Authorization: "Bearer " + token,
      scan: "true",
      "If-None-Match": "*",
    },
    data: formData,
  };

  const pdfContent = await axios(options); */

  const data = {
    numberOfCopies: 1,
    username: "print_user",
    qname: "test",
    metadata: {
      business_metadata: {
        business_user: "print_user",
        object_node_type: "object_node_1",
      },
      version: 1.2,
    },
    printContents: [
      {
        objectKey: "cf2e9a33-c0c3-442c-ae27-73bba0762f6b",
        documentName: "main document name",
      },
    ],
  };

  var options2 = {
    method: "PUT",
    url: `${apiURL}/qm/api/v1/rest/print-tasks/cf2e9a33-c0c3-442c-ae27-73bba0762f6b`,
    headers: {
      Authorization: "Bearer " + token,
      "If-None-Match": "*",
    },
    data: data,
  };
  let result;

  result = await axios(options2);

  //const id = pdfContent.data;
}

async function createPrintTask(dmId, queueName, filename, apiURL, token) {
  const body = {
    numberOfCopies: 1,
    username: "CAP user",
    qname: queueName,
    metadata: {
      business_metadata: { business_user: "user1" },
      version: 1.0,
    },
    printContents: [{ objectKey: dmId, documentName: filename }],
  };

  const response = await axios.put(`${apiURL}/v1/print-tasks/${dmId}`, body, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "If-None-Match": "*",
    },
  });

  return response.status; // 204 = úspech
}

async function getTokenAndUrl(descName) {
  const adsDest = process.env.destinations;
  const vcap_services = JSON.parse(adsDest);

  const oDesc = vcap_services.find((item) => item.name === descName);

  if (!oDesc) return;

  const username = oDesc.uaa.clientid;
  const password = oDesc.uaa.clientsecret;
  const authURL = oDesc.uaa.url;
  const apiURL = oDesc.uri;

  const auth =
    "Basic " + Buffer.from(username + ":" + password).toString("base64");

  const tokenOptions = {
    method: "POST",
    url: authURL + "/oauth/token?grant_type=client_credentials",
    headers: {
      Authorization: auth,
      "Content-Type": "application/json",
    },
    redirect: "follow",
  };

  const tokenResponse = await axios(tokenOptions);

  return { Token: tokenResponse?.data?.access_token || "", Url: apiURL };
}

async function renderTemplate(token, apiURL, form, template /* xmlData */) {
  let xmlData = `<Form>
   <HandlingUnitNode>
      <Batch>Apros tres</Batch>
      <ConsolidationGroup/>
      <EWMStockQuantity>2.98</EWMStockQuantity>
      <EWMStockQuantityAltvUnit/>
      <EWMStockQuantityBaseUnit>Mir</EWMStockQuantityBaseUnit>
      <EWMStockQuantityInAltvUnit/>
      <EntitledToDisposeParty/>
      <GrossVolume/>
      <GrossWeight/>
      <HandlingUnitHeight/>
      <HandlingUnitIndicator/>
      <HandlingUnitIsClosed/>
      <HandlingUnitLength/>
      <HandlingUnitLogicalPosition/>
      <HandlingUnitMaxDimensionUnit/>
      <HandlingUnitMaxHeight/>
      <HandlingUnitMaxLength/>
      <HandlingUnitMaxVolume/>
      <HandlingUnitMaxWeight/>
      <HandlingUnitMaxWidth/>
      <HandlingUnitNetVolume/>
      <HandlingUnitNumber>Mirum est ut animus </HandlingUnitNumber>
      <HandlingUnitPackingGroup/>
      <HandlingUnitTareVolume/>
      <HandlingUnitTareVolumeUnit/>
      <HandlingUnitTareWeight/>
      <HandlingUnitTareWeightUnit/>
      <HandlingUnitType/>
      <HandlingUnitVolumeTolerance/>
      <HandlingUnitWeightTolerance/>
      <HandlingUnitWidth/>
      <HazardousSubstanceIndicator/>
      <NetWeight/>
      <PackagingMaterial>Ad retia sedebam: erat in proximo non ve</PackagingMaterial>
      <PackagingMaterialType/>
      <Product>Ego ille</Product>
      <ProductDescription>Si manu vacuas</ProductDescription>
      <ShelfLifeExpirationDate>Licebit au</ShelfLifeExpirationDate>
      <StorageBin/>
      <StorageSection/>
      <StorageType/>
      <UnitOfMeasureDimension/>
      <VolumeUnit/>
      <Warehouse/>
      <WeightUnit/>
      <HandlingUnitItem>
         <HandlingUnitItem>
            <BATCH/>
            <EWMSTOCKQUANTITYBASEUNIT/>
            <EWMSTOCKQUANTITYINBASEUNIT/>
            <HANDLINGUNITINDICATOR/>
            <HANDLINGUNITNUMBER/>
            <PRODUCT/>
            <WAREHOUSE/>
         </HandlingUnitItem>
      </HandlingUnitItem>
      <HandlingUnitSNSet>
         <HandlingUnitSN>
            <EWMSERIALNUMBER/>
            <HANDLINGUNITINDICATOR/>
            <HANDLINGUNITNUMBER/>
            <PRODUCT/>
            <WAREHOUSE/>
         </HandlingUnitSN>
      </HandlingUnitSNSet>
   </HandlingUnitNode>
</Form>`;

  const bodyE = Buffer.from(xmlData).toString("base64");
  const xdpVal = `${form}/${template}`;

  const base64Pdf = JSON.stringify({
    xdpTemplate: xdpVal,
    xmlData: bodyE,
    formType: "print",
    formLocale: "",
    taggedPdf: 1,
    embedFont: 0,
  });
  const options = {
    method: "POST",
    url: apiURL + "/v1/adsRender/pdf?templateSource=storageName&TraceLevel=2",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    data: base64Pdf,
  };
  const pdfContent = await axios(options);

  const result = Buffer.from(pdfContent.data.fileContent, "base64");

  return result;
}

async function uploadDocument(pdfBuffer, token, apiURL, filename) {
  const formData = new FormData();
  formData.append("media", pdfBuffer, {
    filename: `${filename}.pdf`,
    contentType: "application/pdf",
  });

  var options = {
    method: "POST",
    url: `${apiURL}/dm/api/v1/rest/print-documents`,
    headers: {
      Authorization: "Bearer " + token,
      scan: "true",
      "If-None-Match": "*",
    },
    data: formData,
  };

  const pdfContent = await axios(options);

  return pdfContent?.data;
}

async function printTask(
  token,
  apiURL,
  qname,
  docID,
  filename,
  numberOfCopies
) {
  const data = {
    numberOfCopies: numberOfCopies,
    username: "print_user",
    qname: qname,
    metadata: {
      business_metadata: {
        business_user: "print_user",
        object_node_type: "object_node_1",
      },
      version: 1.2,
    },
    printContents: [
      {
        objectKey: docID,
        documentName: filename,
      },
    ],
  };

  const options2 = {
    method: "PUT",
    url: `${apiURL}/qm/api/v1/rest/print-tasks/${docID}`,
    headers: {
      Authorization: "Bearer " + token,
      "If-None-Match": "*",
    },
    data: data,
  };

  return await axios(options2);
}

module.exports = {
  getTokenAndUrl,
  renderTemplate,
  uploadDocument,
  createPrintTask,
  printTask,
};
