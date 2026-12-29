// Signs Android release builds with the Play upload key, which lives outside the repo.
// The key's details come from a properties file: ENDUREQR_UPLOAD_PROPERTIES, or ~/.endureqr-keys/upload.properties.
// Without that file a release build falls back to the debug key, so it still builds but Play will refuse it.
const { withAppBuildGradle } = require("expo/config-plugins");

const RELEASE = `
        release {
            def keyProps = new Properties()
            def keyFile = file(System.getenv("ENDUREQR_UPLOAD_PROPERTIES") ?: "\${System.getProperty('user.home')}/.endureqr-keys/upload.properties")
            if (keyFile.exists()) {
                keyFile.withInputStream { keyProps.load(it) }
                storeFile file(keyProps["ENDUREQR_UPLOAD_STORE_FILE"])
                storePassword keyProps["ENDUREQR_UPLOAD_STORE_PASSWORD"]
                keyAlias keyProps["ENDUREQR_UPLOAD_KEY_ALIAS"]
                keyPassword keyProps["ENDUREQR_UPLOAD_KEY_PASSWORD"]
            }
        }`;

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (c) => {
    let s = c.modResults.contents;
    if (s.includes("ENDUREQR_UPLOAD_PROPERTIES")) return c;
    const debugCfg = /signingConfigs \{\n(\s*)debug \{[\s\S]*?\n\1\}/;
    if (!debugCfg.test(s)) throw new Error("with-release-signing: signingConfigs block not found");
    s = s.replace(debugCfg, (m) => m + RELEASE);
    const releaseUse = /(buildTypes \{[\s\S]*?release \{[\s\S]*?)signingConfig signingConfigs\.debug/;
    if (!releaseUse.test(s)) throw new Error("with-release-signing: release buildType not found");
    s = s.replace(releaseUse, "$1signingConfig signingConfigs.release.storeFile ? signingConfigs.release : signingConfigs.debug");
    c.modResults.contents = s;
    return c;
  });
};
