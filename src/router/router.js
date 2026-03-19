const express = require("express");
const router = express.Router();
let {
  popup,
  getPopups,
  sortPopup,
  dupilicatepopups,
  popUpUniqueEntries,
  popUpRangeData,
  updatePopup
} = require("../controller/popupController");
let {
  onRoadPrice,
  getOnRoadPrice,
  duplicateOnRoadPrice,
  sortOnRoadPrice,
  onRoadPriceUniqueEntries,
  onRoadPriceRange,
  updateOnroadPrice
} = require("../controller/onRoadPriceController");
let {
  contatUs,
  sortContactUs,
  getContactus,
  repeatedContactUs,
  contactUsUniqueEntries,
  contactUsRange,
  updateContactUs
} = require("../controller/contactUsController");
let {
  service,
  getService,
  sortService,
  dupesService,
  serviceUniqueEntries,
  serviceRangeData,
  updateService
} = require("../controller/ServiceController");
let {
  insurance,
  getIsurance,
  sortInsurance,
  duplicateInsurance,
  insuranceUniqueEntries,
  insuranceRange
} = require("../controller/insurancecontroller");
let {
  callBacks,
  sortCallBacks,
  getCallbacks,
  repeatedCallBack,
  uniqueEntries,
  callBackRange,
  updateCallBacks,
  
} = require("../controller/callBackController");
let {
  finance,
  getfinance,
  duplicateFinance,
  sortfinance,
  financeUniqueEntries,
  financeRange
} = require("../controller/financeController");
let { register, login } = require("../controller/userController");

let {
  allData,
  findDuplicatesInAllCollections,
  findUniqueEntriesInAllCollections,
  findDataInRangeInAllCollections
} = require("../controller/allDataController");

const{authentication} =require("../middleware/auth")
//========================= test-me ============================================
router.get("/test-me", function (req, res) {
  res.send("this is successfully created");
});
//===========================user==============================================
router.post("/register", register);
router.post("/login", login);
//====================== popups ================================================
router.post("/popup", popup);
router.get("/getPopups",authentication, getPopups);
router.get("/dupilicatepopups",authentication, dupilicatepopups);
router.get("/popUpUniqueEntries",authentication,popUpUniqueEntries)
router.post("/popUpRangeData",authentication,popUpRangeData)
router.patch("/updatePopup",updatePopup)
router.get("/sortPopup", sortPopup);
//==================== onRoadPrice =============================================
router.post("/onRoadPrice", onRoadPrice);
router.get("/getOnRoadPrice",authentication, getOnRoadPrice);
router.get("/duplicateOnRoadPrice",authentication, duplicateOnRoadPrice);
router.get("/onRoadPriceUniqueEntries",authentication,onRoadPriceUniqueEntries)
router.post("/onRoadPriceRange",authentication,onRoadPriceRange)
router.patch("/updateOnroadPrice",updateOnroadPrice)
router.get("/sortOnRoadPrice", sortOnRoadPrice);
//====================== contactUs ==============================================
router.post("/contatUs", contatUs);
router.get("/getContactus",authentication, getContactus);
router.get("/repeatedContactUs",authentication, repeatedContactUs);
router.get("/contactUsUniqueEntries",authentication,contactUsUniqueEntries)
// router.get("/contactUsRange",contactUsRange)
router.post("/contactUsRange",authentication,contactUsRange)
router.put("/updateContactUs",updateContactUs)
router.get("/sortContactUs", sortContactUs);
//======================== service ==============================================
router.post("/service", service);
router.get("/getService",authentication, getService);
router.get("/dupesService",authentication, dupesService);
router.get("/serviceUniqueEntries",authentication,serviceUniqueEntries)
router.post("/serviceRangeData",authentication,serviceRangeData)
router.put("/updateService",updateService)
router.get("/sortService", sortService);
//========================= insurance ===========================================
router.post("/insurance", insurance);
router.get("/getIsurance",authentication, getIsurance);
router.get("/duplicateInsurance",authentication, duplicateInsurance);
router.get("/insuranceUniqueEntries",authentication,insuranceUniqueEntries)
router.post("/insuranceRange",authentication,insuranceRange)
router.get("/sortInsurance", sortInsurance);
//-========================= call backs ==========================================
router.post("/callBacks", callBacks);

router.get("/getCallbacks",authentication, getCallbacks);
router.get("/repeatedCallBack",authentication, repeatedCallBack); //dupes
router.get("/callBacksUniqueEntries",authentication,uniqueEntries)
router.post("/callBackRange",authentication,callBackRange)
router.put("/updateCallBacks",updateCallBacks)
router.get("/sortCallBacks", sortCallBacks);
//================================================================================
router.post("/finance", finance);
router.get("/getfinance",authentication, getfinance);
router.get("/duplicateFinance",authentication,duplicateFinance)
router.get("/financeUniqueEntries",authentication,financeUniqueEntries)
router.post("/financeRange",authentication,financeRange)
//=================================================================================
router.get("/allData", allData);
router.get("/findDuplicatesInAllCollections",authentication,findDuplicatesInAllCollections)
router.get("/findUniqueEntriesInAllCollections",authentication,findUniqueEntriesInAllCollections)
router.post("/findDataInRangeInAllCollections",authentication,findDataInRangeInAllCollections)

module.exports = router;
