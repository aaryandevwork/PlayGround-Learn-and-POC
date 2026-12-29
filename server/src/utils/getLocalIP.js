
import os from "node:os";

const getLocalIP = () => {
  const interfaces = os.networkInterfaces();

  for (const interfaceName of Object.keys(interfaces)) {
    const addresses = interfaces[interfaceName] || [];

    for (const address of addresses) {
      if (
        address.family === "IPv4" &&
        !address.internal &&
        address.address.startsWith("192.168.31.")
      ) {
        return address.address;
      }
    }
  }

  return "localhost";
};

export default getLocalIP;
