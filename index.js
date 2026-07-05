const { ingestProfile } = require("./src/api/ingestionApi");

const profile = {
    person: {
        firstName: "Deepa",
        lastName: "Ashok",
        email: "deepa@example.com"
    }
};

async function main() {
    console.log("=== Adobe Experience Platform Streaming Demo ===\n");

    const response = await ingestProfile(profile);

    console.log("\nResponse:");
    console.log(response);
}

main().catch(error => {
    console.error(error);
});