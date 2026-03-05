import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@langchain/core", "@langchain/ollama"],
};

export default nextConfig;
