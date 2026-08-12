import { describe, it, expect } from "vitest";
import { parseX509Certificate } from "../lib/scanner/certificate-parser";
import { parseAssetConfiguration } from "../lib/scanner/config-parser";

describe("Scanner & Certificate Parser", () => {
  const sampleCertPem = `-----BEGIN CERTIFICATE-----
MIIDdzCCAl+gAwIBAgIUYvP4/x8c7BfD+zM3d8jX1qZ3yv0wDQYJKoZIhvcNAQEL
BQAwPzELMAkGA1UEBhMCVVMxETAPBgNVBAoMCFF1YW50dW0xHTAbBgNVBAMMFFJv
b3QgQ0EgKE5vbi1QUUMgUlNBKTAeFw0yNDA4MTIwNjAwMDBaFw0yNjA4MTIwNjAw
MDBaMEUxCzAJBgNVBAYTAlVTMREwDwYDVQQKDAhRdWFudHVtMR0wGwYDVQQDDBR3
d3cucXVhbnR1bS1kZW1vLmNvbTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
ggEBAK2eRzVzR+rC8yA1wY1+4P3f2zL7pM8b9A2qE3wF5hG8jK1nO7vT9uY4xW3a
1b2c4e5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w2x3y4z5a6b7c8d9e0f1g2h3i
4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o
6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u
8v9w0x1y2z3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w6x7y8z==
-----END CERTIFICATE-----`;

  it("should parse X.509 certificate and evaluate quantum risk", () => {
    const cert = parseX509Certificate(sampleCertPem);

    expect(cert.subject).toBeDefined();
    expect(cert.issuer).toBeDefined();
    expect(cert.algorithm).toContain("RSA");
    expect(cert.quantumRiskScore).toBeGreaterThanOrEqual(50);
    expect(cert.quantumReason).toContain("RSA");
    expect(cert.recommendation).toBeDefined();
  });

  it("should throw a clear error on empty or invalid certificate input", () => {
    expect(() => parseX509Certificate("")).toThrow("Certificate data cannot be empty");
    expect(() => parseX509Certificate("INVALID CERTIFICATE STRING")).toThrow(
      "Failed to parse X.509 certificate"
    );
  });

  it("should parse CSV configuration into normalized asset objects", () => {
    const csvContent = `name,type,environment,owner,criticality,algorithm,keySize,protocol,exposure,dataSensitivity
Edge Server,Web Server,Production,SecOps,CRITICAL,RSA-2048,2048,TLS 1.3,PUBLIC,RESTRICTED
DB Cluster,Database,Production,Data,HIGH,AES-256,256,TLS 1.3,INTERNAL,CONFIDENTIAL`;

    const parsed = parseAssetConfiguration(csvContent, "assets.csv");

    expect(parsed.length).toBe(2);
    expect(parsed[0].name).toBe("Edge Server");
    expect(parsed[0].algorithm).toBe("RSA-2048");
    expect(parsed[0].criticality).toBe("CRITICAL");
    expect(parsed[1].name).toBe("DB Cluster");
    expect(parsed[1].algorithm).toBe("AES-256");
  });

  it("should parse JSON configuration manifests", () => {
    const jsonContent = JSON.stringify([
      {
        name: "API Gateway",
        type: "API Gateway",
        algorithm: "ECDSA P-256",
        keySize: 256,
        exposure: "PUBLIC",
        criticality: "HIGH",
        dataSensitivity: "CONFIDENTIAL",
        environment: "Production",
        owner: "API Team",
        protocol: "mTLS",
      },
    ]);

    const parsed = parseAssetConfiguration(jsonContent, "manifest.json");

    expect(parsed.length).toBe(1);
    expect(parsed[0].name).toBe("API Gateway");
    expect(parsed[0].algorithm).toBe("ECDSA P-256");
  });
});
