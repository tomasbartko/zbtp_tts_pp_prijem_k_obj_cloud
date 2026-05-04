const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");

module.exports = {
  extractFilterValue: async function (parameters, parameterName) {
    const index = parameters.findIndex((p) => p.ref?.[0] === parameterName);
    if (index > -1 && parameters[index + 2]?.val !== undefined) {
      return parameters[index + 2].val;
    }
    return null;
  },

  formattedError(e) {
    const errorReport = {
      name: e?.name,
      message: e?.message || e?.Message,
      stack: e?.stack,
      cause: e?.cause,
      response: e?.response?.data,
    };

    // pekné serializovanie
    return `
        --- ERROR DETAIL ---
        Type: ${errorReport.name || "Unknown"}
        Message: ${errorReport.message || "No message"}
        Cause: ${JSON.stringify(errorReport.cause) || "N/A"}

        Response: ${JSON.stringify(errorReport.response, null, 2) || "N/A"}

        Stack:
        ${errorReport.stack || "No stack available"}
        ---------------------
        `;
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
      },
    );

    return {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };
  },

  callOData: async function ({
    serviceName,
    entityName,
    entityNameActFunc, //v prípade akcie, funkcie
    method = "GET",
    keyPredicate = "",
    data = {},
    query = "", // voliteľné: napr. "?$expand=Items"
    ifMatch,
  }) {
    const destination = cds.requires[serviceName].credentials.destination;
    const basePath = cds.requires[serviceName].credentials.path;

    const url = entityNameActFunc
      ? `${basePath}/${entityNameActFunc}${query}` // Action alebo Function volanie
      : keyPredicate
        ? `${basePath}/${entityName}${keyPredicate}${query}` // Klasická entita s kľúčom
        : `${basePath}/${entityName}${query}`; // Klasická entita bez kľúča

    let headers = {};
    headers["Content-Type"] = "application/json";
    headers["Accept"] = "application/json";

    if (["POST", "PATCH", "DELETE"].includes(method)) {
      headers = await module.exports.getCsrfTokenAndCookies(
        serviceName,
        entityName,
      );
    }

    if (["DELETE", "PATCH"].includes(method) || ifMatch) {
      headers["If-Match"] = "*";
    }

    try {
      const result = await executeHttpRequest(
        { destinationName: destination },
        {
          method,
          url,
          headers,
          data,
        },
      );

      return {
        Error: false,
        Result: result.data?.d ?? result.data ?? result.status,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message ?? error.message;
      return {
        Error: true,
        Result: errorMsg,
      };
    }
  },
  getCsrfTokenAndCookiesAndIfMatch: async function (
    api,
    entita,
    query = "?$top=1",
  ) {
    const fetchHeader = { "x-csrf-token": "fetch" };
    const url = `${cds.requires[api].credentials.path}/${entita}${query}`;

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: url,
        headers: fetchHeader,
      },
    );
    return {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
      "If-Match":
        response?.data?.d?.__metadata?.etag || // z single entity
        response?.data?.value?.[0]?.["@odata.etag"] || // z kolekcie
        response?.data["@odata.etag"] ||
        "*",
    };
  },

  getCsrfTokenAndCookiesAndUUID: async function (
    api,
    entita,
    query = "?$top=1",
  ) {
    const fetchHeader = { "x-csrf-token": "fetch" };
    const url = `${cds.requires[api].credentials.path}/${entita}${query}`;
    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: url,
        headers: fetchHeader,
      },
    );

    return {
      headers: {
        Cookie: response.headers["set-cookie"],
        "x-csrf-token": response.headers["x-csrf-token"],
      },
      UUID: response?.data?.d?.results[0].SAP_UUID,
    };
  },

  callOData2_0: async function ({
    serviceName,
    entityName,
    method = "GET",
    keyPredicate = "",
    data = null,
    ifMatch = false,
    query = "", // voliteľné: napr. "?$expand=Items"
    atribute,
    queryForGet,
    UUID,
    language,
  }) {
    const destination = cds.requires[serviceName].credentials.destination;
    const basePath = cds.requires[serviceName].credentials.path;

    let headers = {};
    /* 
      if (["DELETE"].includes(method) || ifMatch) {
        headers["If-Match"] = "*";
      } */

    if (["POST", "DELETE"].includes(method) && !UUID && !ifMatch) {
      headers = await module.exports.getCsrfTokenAndCookies(
        serviceName,
        entityName,
      );
    }

    if (["POST", "PATCH", "DELETE"].includes(method) && ifMatch) {
      try {
        headers = await module.exports.getCsrfTokenAndCookiesAndIfMatch(
          serviceName,
          entityName,
          queryForGet ? queryForGet : query,
        );
      } catch (error) {
        console.log();
      }
    }

    let sUUID;
    if (["PATCH", "DELETE"].includes(method) && UUID) {
      const result = await module.exports.getCsrfTokenAndCookiesAndUUID(
        serviceName,
        entityName,
        query,
      );

      headers = result.headers;
      sUUID = result.UUID;
    }

    if (language) {
      headers["sap-language"] = language;
    }

    let url = keyPredicate
      ? `${basePath}/${entityName}(${keyPredicate})${query}`
      : `${basePath}/${entityName}${query}`;

    url = sUUID ? `${basePath}/${entityName}(SAP_UUID=guid'${sUUID}')` : url;

    try {
      const result = await executeHttpRequest(
        { destinationName: destination },
        {
          method,
          url,
          headers,
          data,
        },
      );

      return {
        Error: false,
        Result: result.data?.d ?? result.data ?? "Success",
      };
    } catch (error) {
      return handleODataError(error);
    }
  },
  sleep: function (ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },
  createTxtToDown: function (objekt) {
    const textContent = JSON.stringify(objekt, null, 2);
    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });

    // Vytvorenie odkazu na stiahnutie
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "vystup.txt"; // názov súboru
    document.body.appendChild(link);
    link.click();

    // Upratanie (voliteľné)
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  },

  /* extractMessages: async function (xmlString) {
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
  }, */
  createLog: async function (api, entity, logData) {
    const { destination, path } = cds.requires[api].credentials;
    const fetchHeader = { "x-csrf-token": "fetch" };

    const getUrl = `${path}/${entity}`;
    const dest = { destinationName: destination };

    // Načítanie CSRF tokenu a cookies
    const response = await executeHttpRequest(dest, {
      method: "GET",
      url: `${getUrl}?$top=1`,
      headers: fetchHeader,
    });

    // Ak ide o entitu s CutID, vygeneruj nové ID

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };

    // POST požiadavka na vytvorenie logu
    try {
      const result = await executeHttpRequest(dest, {
        method: "POST",
        url: getUrl,
        headers: filledHeaders,
        data: logData,
      });
      return { Error: false, Result: result.data.d.CutID };
    } catch (err) {
      const sError =
        err.response?.data?.error?.message ||
        err.response?.data?.error?.message?.value ||
        err.Message ||
        err.message;
      return {
        Error: true,
        Result: sError || "Unknown error",
      }; //Doplniť / zmeniť
    }
  },

  createLogLock: async function (api, entity, logData) {
    const { destination, path } = cds.requires[api].credentials;
    const fetchHeader = { "x-csrf-token": "fetch" };

    const getUrl = `${path}/${entity}`;
    const dest = { destinationName: destination };

    const response = await executeHttpRequest(dest, {
      method: "GET",
      url: `${getUrl}?$top=1`,
      headers: fetchHeader,
    });

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };

    try {
      const result = await executeHttpRequest(dest, {
        method: "POST",
        url: getUrl,
        headers: filledHeaders,
        data: logData,
      });

      return { Error: false, Result: result.data.d };
    } catch (err) {
      const sError =
        err.response?.data?.error?.message ||
        err.response?.data?.error?.message?.value ||
        err.Message ||
        err.message;
      return {
        Error: true,
        Result: sError || "Unknown error",
      }; //Doplniť / zmeniť
    }
  },

  chunkArray: function (arr, size = 15) {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },

  createLogRezanie: async function (api, entity, logData) {
    const { destination, path } = cds.requires[api].credentials;
    const getUrl = `${path}/${entity}`;
    const dest = { destinationName: destination };

    const localLogData = structuredClone(logData);
    let retries = 0;
    const maxRetries = 10;

    while (retries < maxRetries) {
      // Načítanie CSRF tokenu a cookies

      let response;
      try {
        response = await executeHttpRequest(dest, {
          method: "GET",
          url: `${getUrl}?$orderby=CutID desc&$top=1`,
          headers: { "x-csrf-token": "fetch" },
        });
      } catch (err) {
        response = await executeHttpRequest(dest, {
          method: "GET",
          url: `${getUrl}?$top=1`,
          headers: { "x-csrf-token": "fetch" },
        });
      }

      const filledHeaders = {
        Cookie: response.headers["set-cookie"],
        "x-csrf-token": response.headers["x-csrf-token"],
      };

      const lastID = response.data.d.results[0]?.CutID;
      localLogData.CutID = lastID
        ? String(parseInt(lastID, 10) + 1).padStart(lastID.length, "0")
        : "000000001";

      // POST požiadavka na vytvorenie logu
      try {
        const result = await executeHttpRequest(dest, {
          method: "POST",
          url: getUrl,
          headers: filledHeaders,
          data: localLogData,
        });
        return { Error: false, Result: result.data.d.CutID };
      } catch (err) {
        const errorMsg = err.response?.data?.error?.message?.value || "";

        const isDuplicateKey =
          errorMsg.includes("duplicate") ||
          errorMsg.includes("ENTITY_ALREADY_EXISTS");
        if (isDuplicateKey) {
          retries++;
          continue;
        }
        return {
          Error: true,
          Result: err.response?.data?.error?.message || "Unknown error",
        };
      }
    }
  },
  deleteLog: async function (api, entita, data, req) {
    /*     const { Error, Result } = await this.callOData({
      serviceName: api,
      entityName: entita,
      method: "DELETE",
      query: filter,
    }); */

    const fetchHeader = { "x-csrf-token": "fetch" };

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?$filter=HandlingUnitExternalID eq '${data.HandlingUnitExternalID}'`,
        headers: fetchHeader,
      },
    );

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";
    const SAP_UUID = response.data.d.results[0].SAP_UUID;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "DELETE",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
        },
      );
      return result.status;
    } catch (error) {
      const errorMsg =
        error.response?.data?.error?.message?.value ||
        cds.localize("messages", "err_unknown");
      req.reject(400, errorMsg);
    }
  },
  deleteLogAll: async function (api, entita, data, req) {
    /*     const { Error, Result } = await this.callOData({
      serviceName: api,
      entityName: entita,
      method: "DELETE",
      query: filter,
    }); */

    const fetchHeader = { "x-csrf-token": "fetch" };

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url:
          `${cds.requires[api].credentials.path}/${entita}?$filter=` +
          `CutID eq '${data.CutID}' and ` +
          `ArmNumber eq '${data.ArmNumber}' and ` +
          `FinalBatch eq '${data.FinalBatch}'`,
        headers: fetchHeader,
      },
    );

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";
    const SAP_UUID = response.data.d.results[0].SAP_UUID;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "DELETE",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
        },
      );
      return { Error: false };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  deleteLogUniq: async function (api, entita, filter) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?${filter}`,
        headers: fetchHeader,
      },
    );

    const filledHeaders = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";
    const SAP_UUID = response.data.d.results[0].SAP_UUID;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "DELETE",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
        },
      );
      return { Error: false };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  updateLog: async function (api, entita, filter, data) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const fetchResponse = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?${filter}`,
        headers: fetchHeader,
      },
    );

    const result = fetchResponse.data?.d?.results?.[0];
    if (!result) return { Error: true, Result: "Záznam neexistuje" };

    const filledHeaders = {
      Cookie: fetchResponse.headers["set-cookie"],
      "x-csrf-token": fetchResponse.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";

    const { SAP_UUID } = result;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "PATCH",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
          data: data,
        },
      );
      return { Error: false, Result: result.status };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  updateLogPaleta: async function (
    api,
    entita,
    filter,
    logData,
    isMetalized = false,
    operator,
  ) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const fetchResponse = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?${filter}`,
        headers: fetchHeader,
      },
    );

    const result = fetchResponse.data?.d?.results?.[0];
    if (!result) return { Error: true, Result: "Paleta neexistuje" };

    const filledHeaders = {
      Cookie: fetchResponse.headers["set-cookie"],
      "x-csrf-token": fetchResponse.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";

    const { SAP_UUID, RollCount } = result;
    const newRollCount =
      operator === "-"
        ? String((Number(RollCount) || 0) - 1)
        : String((Number(RollCount) || 0) + 1);

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "PATCH",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
          data: { RollCount: newRollCount },
        },
      );
      return { Error: false, Result: result.status };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  updateLogPaletaData: async function (
    api,
    entita,
    filter,
    logData,
    isMetalized = false,
  ) {
    const fetchHeader = { "x-csrf-token": "fetch" };

    const fetchResponse = await executeHttpRequest(
      {
        destinationName: cds.requires[api].credentials.destination,
      },
      {
        method: "GET",
        url: `${cds.requires[api].credentials.path}/${entita}?${filter}`,
        headers: fetchHeader,
      },
    );

    const result = fetchResponse.data?.d?.results?.[0];
    if (!result) return { Error: true, Result: "Paleta neexistuje" };

    const filledHeaders = {
      Cookie: fetchResponse.headers["set-cookie"],
      "x-csrf-token": fetchResponse.headers["x-csrf-token"],
    };

    filledHeaders["If-Match"] = "*";

    const { SAP_UUID } = result;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires[api].credentials.destination,
        },
        {
          method: "PATCH",
          url: `${cds.requires[api].credentials.path}/${entita}(SAP_UUID=guid'${SAP_UUID}')`,
          headers: filledHeaders,
          data: logData,
        },
      );
      return { Error: false, Result: result.status };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  productionOrderTeuz: async function ({
    serviceName,
    entityName,
    method = "GET",
    query,
    aufnr,
  }) {
    const destination = cds.requires[serviceName].credentials.destination;
    const basePath = cds.requires[serviceName].credentials.path;

    let headers = {};

    headers = await module.exports.getCsrfTokenAndCookiesAndIfMatch(
      serviceName,
      entityName,
      query,
    );

    let url = `${basePath}/TechlyCmpltOrder?ManufacturingOrder='${aufnr}'`;

    try {
      const result = await executeHttpRequest(
        { destinationName: destination },
        {
          method,
          url,
          headers,
        },
      );

      return {
        Error: false,
        Result: result.data?.d ?? result.data ?? "Success",
      };
    } catch (error) {
      return handleODataError(error);
    }
  },
  nextLetter(letter) {
    if (!letter) return "B";
    const code = letter.toUpperCase().charCodeAt(0); // A=65, B=66, ...
    if (code < 65 || code >= 90) return letter; // obmedzenie na A-D
    return String.fromCharCode(Math.min(code + 1, 90)); // max Z=90
  },
  backLetter(letter) {
    if (!letter) return "A";
    const code = letter.toUpperCase().charCodeAt(0); // A=65, B=66, ...
    if (code <= 65 || code > 90) return letter; // obmedzenie na A-Z
    return String.fromCharCode(Math.max(code - 1, 65)); // min A=65
  },

  sumQuantity(items, quantityAtribut) {
    //Pridať aby nerátalo stornované
    let sumQuantity = 0;
    for (const item of items) {
      sumQuantity += parseFloat(item[quantityAtribut]);
    }

    return sumQuantity.toFixed(3);
  },
  convertUnit(quantity, numerator, denominator, direction = 1) {
    //upraviť ešte formát
    if (direction === 1) {
      const result =
        (Number(quantity) * Number(numerator)) / Number(denominator);
      return result.toFixed(3);
    } else {
      const result =
        (Number(quantity) * Number(denominator)) / Number(numerator);
      return result.toFixed(3);
    }
  },
  buildODataFilter(params) {
    return (
      "$filter=" +
      Object.entries(params)
        .map(([key, value]) => `${key} eq '${encodeURIComponent(value)}'`)
        .join(" and ")
    );
  },
  getKeyByValue(object, value) {
    return Object.keys(object).find((key) => object[key] === value);
  },
  handleODataError,
};

function handleODataError(error) {
  const details = Array.isArray(error.response?.data?.error?.details)
    ? error.response.data.error.details.map((d) => d.message)
    : [];

  const innerDetails = Array.isArray(
    error.response?.data?.error?.innererror?.errordetails,
  )
    ? error.response.data.error.innererror.errordetails.map((e) => e.message)
    : [];

  const mainMessage = error.response?.data?.error.message;

  const fallbackMessage = error.message;

  const errorMsg = error.response?.data?.error?.message?.value ?? error.message;

  let resultMessage;
  if (details.length) resultMessage = details.join(" | ");
  else if (innerDetails.length) resultMessage = innerDetails.join(" | ");
  else if (mainMessage) resultMessage = mainMessage;
  else resultMessage = fallbackMessage;

  return {
    Error: true,
    Result: resultMessage,
    ResultRawError: [...details, ...innerDetails],
  };
}
