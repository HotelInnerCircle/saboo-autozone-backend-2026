const serviceModel = require("../model/ServiceModel");
const moment = require("moment");
require("moment-timezone");

const service = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = req.body;

    moment.tz.setDefault("Asia/Kolkata");
    let dates = moment().format("YYYY-MM-DD");
    let times = moment().format("HH:mm:ss");
    data.date = dates;
    data.time = times;
    let savedata = await serviceModel.create(data);
    res.status(201).send({ status: true, data: savedata });
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};
//======================================================================

const getService = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const filter = req.query;
    let sortoption = {};
    let data = [];
    if (Object.keys(filter).length === 0) {
      sortoption.createdAt = -1;
      const data = await serviceModel
        .find({ isDeleted: false })
        .sort(sortoption);
      return res.status(200).send({ status: true, data: data });
    } else {
      const filterDate = filter.date;
      data = await serviceModel.aggregate([
        { $match: { isDeleted: false, date: filterDate } },
        {
          $group: {
            _id: {
              date: "$date",
              mobile: "$mobile",
              vehicle: "$vehicle",
            },
            doc: { $first: "$$ROOT" },
          },
        },
        { $replaceRoot: { newRoot: "$doc" } },
        { $sort: { createdAt: -1 } },
      ]);
    }
    return res.status(200).send({ status: true, data: data });
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};
//=================================================================
const sortService = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let filter = req.query;
    let sortOptions = {};
    if (Object.keys(filter).length === 0) {
      sortOptions.createdAt = -1;
      const data = await serviceModel
        .find({ isDeleted: false })
        .sort(sortOptions);
      return res.status(200).send({ status: true, data: data });
    } else {
      const data = await serviceModel.find({ isDeleted: false }).sort(filter);
      return res.status(200).send({ status: true, data: data });
    }
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};
//====================================================================
const dupesService = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const repeatedPhoneNumbers = await serviceModel.aggregate([
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            vehicle: "$vehicle",
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0, // Exclude _id from the result

          number: "$_id.mobile",
          date: "$_id.date",
          vehicle: "$_id.vehicle",
          count: 1,
        },
      },
      { $match: { count: { $gt: 1 } } },
    ]);

    return res.status(200).send({ status: true, data: repeatedPhoneNumbers });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};
//======================================================================
const serviceUniqueEntries = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = await serviceModel.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            vehicle: "$vehicle",
          },
          doc: { $first: "$$ROOT" },
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { createdAt: -1 } },
    ]);
    return res.status(200).send({ status: true, data: data });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};
//============================================================================
const serviceRangeData = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const { startDate, endDate } = req.body; // Assuming startDate and endDate are provided in the request body

    let data = await serviceModel.aggregate([
      {
        $match: {
          isDeleted: false,
          $expr: {
            $and: [
              { $gte: ["$date", startDate] },
              { $lte: ["$date", endDate] },
            ],
          },
        },
      },
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            vehicle: "$vehicle",
          },
          doc: { $first: "$$ROOT" },
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { createdAt: -1 } },
    ]);

    return res.status(200).send({ status: true, data: data });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};

const updateService = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = await serviceModel.updateMany(
      {},
      { $set: { leadFrom: "service" } },
      { new: true }
    );
    res.status(200).send({ status: true, data: data });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};

module.exports = {
  service,
  getService,
  sortService,
  dupesService,
  serviceUniqueEntries,
  serviceRangeData,
  updateService
};
