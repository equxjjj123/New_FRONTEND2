const { User, Property } = require("../models/schema1");
const House = Property;


const getdatabyid = async (req, res) => {
  try {
    const { house_id } = req.params;

    if (!house_id) {
      return res.status(400).json({
        message: "house_id is required"
      });
    }

    const house = await Property.findOne({
      house_id,
      BrokerId: req.user.uniqueid   // only broker's own property
    });

    if (!house) {
      return res.status(404).json({
        message: "property not found"
      });
    }

    res.status(200).json(house);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};



const getdatabyname = async (req, res) => {
  try {
    let ownerName = req.body.brokername;

    if (!ownerName) {
      return res.status(400).json({
        success: false,
        message: "owner name is required"
      });
    }

    ownerName = ownerName.trim();

    const data = await House.find({
      Owner_name: { $regex: ownerName, $options: "i" }
    })
    .select("price_inr city state photo_url size_sqft house_id");

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getdatabybrokername = async (req, res) => {
  try {

    const brokername = req.user.username;

    const data = await Property.find({
      brokername: brokername
    }).select(
      "price_inr city state photo_url size_sqft house_id"
    );

    res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updatedetails = async (req, res) => {
  try {
    const { house_id, ...updateData } = req.body;

    if (!house_id) {
      return res.status(400).json({
        message: "house_id is required"
      });
    }

    const updatedProperty = await Property.findOneAndUpdate(
      {
        house_id: house_id,
        BrokerId: req.user.uniqueid   
      },
      {
        $set: updateData
      },
      {
        new: true,       
        runValidators: true
      }
    );

    if (!updatedProperty) {
      return res.status(404).json({
        message: "Property not found or unauthorized"
      });
    }

    res.status(200).json({
      message: "Property updated successfully",
      data: updatedProperty
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

const deletebyid = async (req, res) => {
  try {
    const { house_id } = req.params;

    if (!house_id) {
      return res.status(400).json({
        message: "house_id is required"
      });
    }

    const deletedHouse = await Property.findOneAndDelete({
      house_id,
      BrokerId: req.user.uniqueid   
    });

    if (!deletedHouse) {
      return res.status(404).json({
        message: "property not found or unauthorized"
      });
    }

    res.status(200).json({
      message: "property deleted successfully",
      data: deletedHouse
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const properties = async (req, res) => {
  try {
    console.log(req.body);   // text fields
    console.log(req.files);   // uploaded image

    return res.status(200).json({
      success: true,
      message: "File received successfully"
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

module.exports = {
  properties,
  getdatabyid,
  getdatabyname,
  updatedetails,
  deletebyid,getdatabybrokername
};
