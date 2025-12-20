const NodeHelper = require("node_helper");
const QRCode = require("qrcode");

module.exports = NodeHelper.create({

  async socketNotificationReceived(notification, payload) {
    if (notification === "GENERATE_QR_CODE") {
      try {
        // Generate QR code as data URL
        const dataUrl = await QRCode.toDataURL(payload.url, {
          width: 200,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF"
          }
        })

        this.sendSocketNotification("QR_CODE_GENERATED", {
          id: payload.id,
          dataUrl: dataUrl
        })
      } catch (error) {
        console.error("Error generating QR code:", error)
      }
    }
  },
})
