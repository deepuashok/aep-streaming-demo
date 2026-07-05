/**
 * Validates customer profile before ingestion.
 */

function validateProfile(profile) {

    if (!profile.person) {
        throw new Error("Person object is mandatory.");
    }

    if (!profile.person.firstName) {
        throw new Error("First Name missing.");
    }

    if (!profile.person.lastName) {
        throw new Error("Last Name missing.");
    }

    if (!profile.person.email) {
        throw new Error("Email missing.");
    }

    return true;
}

module.exports = {
    validateProfile
};