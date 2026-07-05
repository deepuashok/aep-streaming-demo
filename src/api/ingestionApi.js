const { authenticate } = require("../services/authentication");
const logger = require("../utils/logger");

/**
 * Simulates a profile ingestion request.
 */

async function ingestProfile(profile) {

    const token = await authenticate();

    logger.info("Authenticated successfully.");

    logger.info("Sending profile to Adobe Experience Platform...");

    console.log(profile);

    logger.info("Profile ingestion completed.");

    return {
        status: "SUCCESS",
        accessToken: token.accessToken
    };
}

module.exports = {
    ingestProfile
};