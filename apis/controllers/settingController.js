
const {Setting} = require('../models');


exports.getSettings = async (req, res) => {
    try {
        const settings = await Setting.findOne({ where: { id: 1 } });
        res.json(settings);
    } catch (err) {
        res.status(500).json({ message: "Error fetching settings", error: err });
    }
};

exports.updateSettings = async (req, res) => {
    try {
        const { site_name, email, contact_number } = req.body;
        const logo = req.file ? req.file.filename : null;

        let settings = await Setting.findOne({ where: { id: 1 } });

        if (!settings) {
            settings = await Setting.create({ site_name, email, contact_number, logo });
        } else {
            await settings.update({
                site_name,
                email,
                contact_number,
                ...(logo && { logo })
            });
        }

        res.json({ message: "Settings updated successfully", settings });
    } catch (err) {
        res.status(500).json({ message: "Error updating settings", error: err });
    }
};
