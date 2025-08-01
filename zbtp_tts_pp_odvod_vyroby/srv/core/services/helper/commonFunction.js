const { DOMParser } = require("xmldom");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");

module.exports = {
  extractFilterValue: async function (parameters, parameterName) {
    const index = parameters.findIndex((p) => p.ref?.[0] === parameterName);
    if (index > -1 && parameters[index + 2]?.val !== undefined) {
      return parameters[index + 2].val;
    }
    return null;
  },

  getCsrfTokenAndCookies: async function (api, entita) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?$top=1`,
        headers: fetchHeader,
      }
    );

    return {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };
  },

  extractMessages: async function (xmlString) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, "application/xml");
    const results = [];
    const errorDetails = xmlDoc.getElementsByTagName("errordetail");
    if (errorDetails.length > 0) {
      const message = xmlDoc.getElementsByTagName("<message>");
      for (let i = 1; i < message.length; i++) {
        if (message[i].textContent) {
          results.push(message[i].textContent.trim());
        }
      }

      return { error: true, data: results };
    }

    const materialElements = xmlDoc.getElementsByTagName("d:Material") || [];
    const batchElements = xmlDoc.getElementsByTagName("d:Batch") || [];

    const materials = [];
    for (let i = 0; i < materialElements.length; i++) {
      if (materialElements[i].textContent) {
        materials.push(materialElements[i].textContent.trim());
      }
    }

    const batches = [];
    for (let i = 0; i < batchElements.length; i++) {
      if (batchElements[i].textContent) {
        batches.push(batchElements[i].textContent.trim());
      }
    }

    for (let i = 0; i < Math.min(materials.length, batches.length); i++) {
      results.push({ FinalMat: materials[i], FinalBatch: batches[i] });
    }

    return { error: false, data: results };
  },
  createLog: async function (api, entity, logData) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entity}?$orderby=REZID desc&$top=1`,
        headers: fetchHeader,
      }
    );
    if (entity === "YY1_REZ_REZANIE") {
      const responseDataREZID = response.data.d.results[0].REZID;
      let incrementedREZID = String(
        parseInt(responseDataREZID, 10) + 1
      ).padStart(responseDataREZID.length, "0");

      logData.REZID = incrementedREZID;
    }

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };
    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "POST",
          url: cds.requires[api].credentials.path + `/${entity}`,
          headers: filledHeaders,
          data: logData,
        }
      );
      return result.data.d.REZID;
    } catch (err) {
      return err.response.data.error.message;
    }
  },
};
