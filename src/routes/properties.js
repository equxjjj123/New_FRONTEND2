const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/multer"); 

const {
  properties,
  getdatabyid,
  getdatabyname,
  updatedetails,
  deletebyid,
  getdatabybrokername
} = require("../controllers/properties");


router.post(
  "/",
  auth,
  upload.array("profileImage",5), // field name must match frontend
  properties
);

// GET PROPERTY BY ID
router.get("/getbyid/:house_id", auth, getdatabyid);

// GET PROPERTY BY OWNER NAME
router.post("/getbyname", auth, getdatabyname);

// UPDATE PROPERTY
router.patch("/update", auth, updatedetails);

// DELETE PROPERTY
router.delete("/delete/:house_id", auth, deletebyid); 

// GET PROPERTIES BY BROKER
router.get("/getbybrokername", auth, getdatabybrokername);

module.exports = router;
