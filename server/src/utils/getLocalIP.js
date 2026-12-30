
import os from "node:os";

const getLocalIP = () => {
  const interfaces = os.networkInterfaces();

  // Prefer Wi-Fi / Ethernet interfaces over virtual adapters.
  const preferredInterfaces = Object.entries(interfaces).filter(
    ([name]) => /^(wi-fi|wifi|wlan|ethernet)(\s|$)/i.test(name)
  );

  for (const [, addresses] of preferredInterfaces) {
    const ipv4 = addresses?.find(
      (address) =>
        address.family === "IPv4" &&
        !address.internal
    );

    if (ipv4) return ipv4.address;
  }

  // Fallback: first non-internal IPv4.
  for (const addresses of Object.values(interfaces)) {
    const ipv4 = addresses?.find(
      (address) =>
        address.family === "IPv4" &&
        !address.internal
    );

    if (ipv4) return ipv4.address;
  }

  return "localhost";
};

export default getLocalIP;
