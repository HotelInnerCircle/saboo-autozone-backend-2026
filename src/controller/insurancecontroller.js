const insuranceModel = require("../model/insuranceModel");
const moment = require("moment");
require("moment-timezone");
const insurance = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = req.body;
    moment.tz.setDefault("Asian/kolkata");
    let date = moment().format("YYYY-MM-DD");
    let time = moment().format("HH:MM:SS");
    data.date = date;
    data.time = time;
    let savedata = await insuranceModel.create(data);
    res.status(201).send({ status: true, data: savedata });
  } catch (error) {
    res.status(500).send({ staus: false, message: error.message });
  }
};
//===========================================================
let getIsurance = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const filter = req.query;
    let sortOptions = {};
    let data = [];
    if (Object.keys(filter).length === 0) {
      sortOptions.createdAt = -1;
      let data = await insuranceModel
        .find({ isDeleted: false })
        .sort(sortOptions);
      return res.status(200).send({ status: true, data: data });
    } else {
      let filterDate = filter.date;
      data = await insuranceModel.aggregate([
        { $match: { isDeleted: false, date: filterDate } },
        {
          $group: {
            _id: {
              date: "$date",
              mobile: "$mobile",
              model: "$model",
            },
            doc: { $first: "$$ROOT" },
          },
        },
        { $replaceRoot: { newRoot: "$doc" } },
        { $sort: { createdAt: -1 } },
      ]);
      return res.status(200).send({ status: true, data: data });
    }
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};
//==========================================================
const sortInsurance = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const filter = req.query;
    const sortOptions = {};
    if (Object.keys(filter).length === 0) {
      sortOptions.createdAt = -1;
      const data = await insuranceModel
        .find({ isDeleted: false })
        .sort(sortOptions);
      return res.status(200).send({ status: true, data: data });
    } else {
      const data = await insuranceModel.find({ isDeleted: false }).sort(filter);
      return res.status(200).send({ status: true, data: data });
    }
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};
//======================================================================
const duplicateInsurance = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const repeatedPhoneNumbers = await insuranceModel.aggregate([
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            model: "$model",
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0, // Exclude _id from the result

          number: "$_id.mobile",
          date: "$_id.date",
          vehicle: "$_id.model",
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
//==========================================================================
const insuranceUniqueEntries = async (req,res)=>{
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let   data = await insuranceModel.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            model: "$model",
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

}

//========================================================================

const insuranceRange = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const { startDate, endDate } = req.body; // Assuming startDate and endDate are provided in the request body

    let data = await insuranceModel.aggregate([
      {
        $match: {
          isDeleted: false,
          $expr: {
            $and: [
              { $gte: ["$date", startDate] },
              { $lte: ["$date", endDate] }
            ]
          }
        }
      },
      {
        $group: {
          _id: {
            date: "$date",
            mobile: "$mobile",
            model: "$model",
          },
          doc: { $first: "$$ROOT" },
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { createdAt: -1 } }, // Note: createdAt field doesn't seem to be in the pipeline
    ]);

    return res.status(200).send({ status: true, data: data });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
}
module.exports = { insurance, getIsurance, sortInsurance, duplicateInsurance , insuranceUniqueEntries ,insuranceRange};
