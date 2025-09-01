import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['sequelize'],
  output: 'standalone', // Para deploy
  webpack: (config: any) => {
    // Evitar importar módulos desnecessários do Sequelize
    config.externals = config.externals || [];
    config.externals.push({
      'pg': 'pg',
      'pg-hstore': 'pg-hstore',
      'mysql2': 'mysql2',
      'mariadb': 'mariadb',
      'tedious': 'tedious',
    });
    return config;
  },
};

export default nextConfig;
