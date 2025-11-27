import Profile from "../models/Profile.js";

const createProfile = async (req, res) => {
    try {
        const body = req.body;
        const profile = await Profile.create(body);
        res.json({success: true, profile});
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

export default createProfile;