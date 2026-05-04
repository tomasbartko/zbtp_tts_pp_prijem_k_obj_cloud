const EventEmitter = require('events');
EventEmitter.defaultMaxListeners = 20;

const cds = require("@sap/cds");
const { initServices } = require("./helper/serviceManager");

cds.on("bootstrap", async (app) => {
  //await initServices();
});

module.exports = cds.server;
//mbt build
//DEPLOY
//cf deploy mta_archives/zbtp_tts_pp_odvod_vyroby_1.0.0.mtar --delete-services
