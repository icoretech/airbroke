import { BlockList, isIP } from "node:net";

// Exclude special-use networks from the IANA address registries, including
// documentation and transition ranges. Only consider IPv6 global unicast.
const excluded = new BlockList();
excluded.addSubnet("0.0.0.0", 8);
excluded.addSubnet("10.0.0.0", 8);
excluded.addSubnet("100.64.0.0", 10);
excluded.addSubnet("127.0.0.0", 8);
excluded.addAddress("168.63.129.16"); // Azure platform virtual IP
excluded.addSubnet("169.254.0.0", 16);
excluded.addSubnet("172.16.0.0", 12);
excluded.addSubnet("192.0.0.0", 24);
excluded.addSubnet("192.0.2.0", 24);
excluded.addSubnet("192.31.196.0", 24);
excluded.addSubnet("192.52.193.0", 24);
excluded.addSubnet("192.88.99.0", 24);
excluded.addSubnet("192.168.0.0", 16);
excluded.addSubnet("192.175.48.0", 24);
excluded.addSubnet("198.18.0.0", 15);
excluded.addSubnet("198.51.100.0", 24);
excluded.addSubnet("203.0.113.0", 24);
excluded.addSubnet("224.0.0.0", 3);
excluded.addSubnet("2001::", 23, "ipv6");
excluded.addSubnet("2001:db8::", 32, "ipv6");
excluded.addSubnet("2002::", 16, "ipv6");
excluded.addSubnet("2620:4f:8000::", 48, "ipv6");
excluded.addSubnet("3fff::", 20, "ipv6");

const globalUnicast = new BlockList();
globalUnicast.addSubnet("2000::", 3, "ipv6");

export function isPublicAddress(address: string) {
  switch (isIP(address)) {
    case 4:
      return !excluded.check(address);
    case 6:
      return (
        !address.includes("%") &&
        globalUnicast.check(address, "ipv6") &&
        !excluded.check(address, "ipv6")
      );
    default:
      return false;
  }
}
