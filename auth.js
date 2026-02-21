const jwt = require("jsonwebtoken");
const SECRET = "instagramsecret";

module.exports = function (req, res, next) {
    const token = req.query.token;
    if (!token) return res.send("Access denied");

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.send("Invalid token");
    }
};