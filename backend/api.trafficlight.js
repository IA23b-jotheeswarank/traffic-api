//require trafficlight.js
const lib = require("./trafficlight");

//Export API
module.exports = app => {
    /**
     *  /api/welcome: welcome message
     */
    app.get('/api/welcome', (req, res) => {
        res.status(200).json({
            message: "Welcome to Traffic-Light!",
            status: 'success'
        });
    });

    /**
     * /api/trafficlight
     */
    app.get('/api/trafficlight', (req, res) => {
        res.status(200).json({
            message: lib.trafficLight(undefined),
            status: 'success'
        });
    });

    /**
     * /api/trafficlight/:color  i.e. /api/trafficlight/red
     */
    app.get('/api/trafficlight/:color', (req, res) => {
        let color = req.params.color;
        if (color.length === 0) {
            color = undefined;
        }
        res.status(200).json({
            message: lib.trafficLight(color),
            status: 'success'
        });
    });
}