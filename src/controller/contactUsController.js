const contactUsModel = require("../model/contactUsModel");

const moment = require("moment");
require("moment-timezone");

const contatUs = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = req.body;

    moment.tz.setDefault("Asia/Kolkata");
    let dates = moment().format("YYYY-MM-DD");
    let times = moment().format("HH:mm:ss");
    data.date = dates;
    data.time = times;
    let savedata = await contactUsModel.create(data);
    res.status(201).send({ status: true, data: savedata });
  } catch (error) {
    res.status(500).send({ status: false, message: error.message });
  }
};
//==================================================================================
const sortContactUs = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const filter = req.query;
    const sortOptions = {};

    if (Object.keys(filter).length === 0) {
      // No query parameters provided, sort by createdAt in descending order
      sortOptions.createdAt = -1;
      const data = await contactUsModel
        .find({ isDeleted: false })
        .sort(sortOptions);
      return res.status(200).send({ status: true, data: data });
    } else {
      // Sort by the provided filter parameters
      const data = await contactUsModel.find({ isDeleted: false }).sort(filter);
      return res.status(200).send({ status: true, data: data });
    }
  } catch (error) {
    res.status(500).send({ status: true, message: error.message });
  }
};
//===========================================================================
let getContactus = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const filter = req.query;
    const sortOptions = {};
    let data = [];

    if (Object.keys(filter).length === 0) {
      // No query parameters provided
      sortOptions.createdAt = -1;
      const data = await contactUsModel
        .find({ isDeleted: false })
        .sort(sortOptions);
      return res.status(200).send({ status: true, data: data });
    } else {
      const filterDate = filter.date;
      data = await contactUsModel.aggregate([
        { $match: { isDeleted: false, date: filterDate } },
        {
          $group: {
            _id: {
              number: "$mobile",
              date: "$date",
              subject: "$subject",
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
    return res.status(500).send({ status: false, message: error.message });
  }
};
//================================================================================
const repeatedContactUs = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const repeatedPhoneNumbers = await contactUsModel.aggregate([
      {
        $group: {
          _id: {
            number: "$mobile",
            date: "$date",
            subject: "$subject",
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0, // Exclude _id from the result

          number: "$_id.number",
          date: "$_id.date",
          subject: "$_id.subject",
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
//=========================================================================
const contactUsUniqueEntries = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = await contactUsModel.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            number: "$mobile",
            date: "$date",
            subject: "$subject",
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
//================================================================================
const contactUsRange = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const { startDate, endDate } = req.body; // Assuming startDate and endDate are provided in the request body

    let data = await contactUsModel.aggregate([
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
            number: "$mobile",
            date: "$date",
            subject: "$subject",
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
};


const updateContactUs = async (req, res) => {
   res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    let data = await contactUsModel.updateMany(
      {},
      { $set: { leadFrom: "contactUs" } },
      { new: true }
    );
    res.status(200).send({ status: true, data: data });
  } catch (error) {
    return res.status(500).send({ status: false, message: error.message });
  }
};

module.exports = {
  contatUs,
  sortContactUs,
  getContactus,
  repeatedContactUs,
  contactUsUniqueEntries,
  contactUsRange,
  updateContactUs
};
