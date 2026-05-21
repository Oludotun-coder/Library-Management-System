const express = require("express");

const {
  createAttendant,
  getAttendants,
  getAttendant,
  updateAttendant,
  deleteAttendant,
  loginAttendant,
} = require("../controller/attendantController");

const router = express.Router();


router.post("/", createAttendant);

router.get("/", getAttendants);

router.post("/login", loginAttendant);

router.get("/:id", getAttendant);

router.put("/:id", updateAttendant);

router.delete("/:id", deleteAttendant);


module.exports = router;