import FingerprintJS from "@fingerprintjs/fingerprintjs";

export const getFingerprint = async () => {
  return await FingerprintJS.load().then((fp) => fp.get());
};

// Usage
// const { visitorId, confidence } = await getFingerprint();

// console.log(visitorId);
// console.log(confidence);
