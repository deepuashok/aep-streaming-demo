/**
 * Adobe Experience Platform Configuration
 * Replace these placeholder values with your own
 * Adobe Developer Console credentials.
 */

const config = {
    clientId: "YOUR_CLIENT_ID",
    clientSecret: "YOUR_CLIENT_SECRET",
    technicalAccountId: "YOUR_TECHNICAL_ACCOUNT_ID",
    organizationId: "YOUR_ORG_ID",
    sandboxName: "prod",

    imsEndpoint: "https://ims-na1.adobelogin.com/ims/token",
    platformEndpoint: "https://platform.adobe.io"
};

module.exports = config;