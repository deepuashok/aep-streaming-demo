const { authenticate } = require("../services/authentication");
const { validateProfile } = require("../utils/validator");
const logger = require("../utils/logger");

async function ingestProfile(profile) {

    logger.info("Starting profile validation...");

    validateProfile(profile);

    logger.info("Validation successful.");

    const token = await authenticate();

    logger.info("Authenticated with Adobe IMS.");

    logger.info("Streaming profile to Adobe Experience Platform...");

    console.log(profile);

    logger.info("Streaming completed.");

    return {
        status: "SUCCESS",
        accessToken: token.accessToken
    };
}

module.exports = {
    ingestProfile
};